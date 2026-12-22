// "Not sure of your birth time?" (J82, docs/world-2026/core/bazi.md, job 4). Facts only, no words.
// - No birth time: the twelve hours of the date worked out one by one, and what they agree on.
// - A time near a border: the chart on the other side of the hour, of 23:00 or of a solar term (節).
// The nine of twelve, the hour near a 節 and the fifteen minutes (border.ts) are the app's own settings.
import { computeChart, lifeStage, type ChartResult } from '../../chart/engine/chart.ts'
import { BIRTH_TIME } from '../../chart/engine/artTime.ts'
import { hourBorder, isLateNight, slotHours, slotOf, type HourBorder } from '../../chart/engine/border.ts'
import type { Branch, Element, Stem, TenGod } from '../../core/ganzhi/index.ts'
import { analyseChart } from './analysis.ts'
import { meetPillar, type Verdict } from './flow.ts'
import { stretchNow } from './luckNow.ts'
import type { SimplePillar } from './pillars.ts'

/** From how many of the twelve hours the first helping element counts as settled. */
export const SETTLED = 9
/** How near a 節 a birth has to be, in minutes, for the other month to be shown. */
export const NEAR_TERM = 60

const simple = (c: ChartResult): SimplePillar[] => c.pillars.map((p) => ({ key: p.key, stem: p.stem, branch: p.branch }))
const gz = (ps: SimplePillar[], k: SimplePillar['key']) => ps.filter((p) => p.key === k).map((p) => p.stem + p.branch).join('')

// ---------- No birth time ----------

export interface HourGroup {
  element: Element
  /** The second helping element, when every hour of the group has the same. */
  second: Element | null
  /** The hours by their start on the clock: 0 (midnight to 01:00), 1, 3, 5 … 21, joined where they run on. */
  spans: { from: number; to: number }[]
  count: number
}

/** The date holds the start of a Chinese month (and perhaps a year): before `at`, one; from then on, the other. */
export interface PillarChange {
  /** hh:mm on the clock of the birth place. */
  at: string
  month: [string, string]
  /** The two birth animals, when the year changes too. */
  year: [Branch, Branch] | null
}

export interface HourUnknown {
  /** Most hours first. */
  groups: HourGroup[]
  /** At least nine of the twelve hours give the same first helping element. */
  settled: boolean
  change: PillarChange | null
}

/** The clock hours of the twelve slots, the first from midnight: a birth from 23:00 already belongs to the next day. */
export const HOUR_SPANS = Array.from({ length: 12 }, (_, i) => ({ time: { hour: i * 2, minute: 0 }, from: i ? i * 2 - 1 : 0, to: i * 2 + 1 }))

const atTime = (c: ChartResult, hour: number, minute: number) => computeChart({ ...c.input, ...BIRTH_TIME, time: { hour, minute } })

function pillarChange(c: ChartResult): PillarChange | null {
  const [first, last] = [atTime(c, 0, 0), atTime(c, 23, 59)].map(simple)
  if (gz(first, 'month') === gz(last, 'month')) return null
  let [lo, hi] = [0, 1439]
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1
    if (gz(simple(atTime(c, Math.floor(mid / 60), mid % 60)), 'month') === gz(first, 'month')) lo = mid
    else hi = mid
  }
  const animal = (ps: SimplePillar[]) => ps.find((p) => p.key === 'year')!.branch
  return {
    // The minute the 節 falls in.
    at: `${String(Math.floor(lo / 60)).padStart(2, '0')}:${String(lo % 60).padStart(2, '0')}`,
    month: [gz(first, 'month'), gz(last, 'month')],
    year: animal(first) === animal(last) ? null : [animal(first), animal(last)],
  }
}

const cache = new WeakMap<ChartResult, HourUnknown>()

/** What the twelve hours of the date say. Null when the birth time is known. */
export function hourUnknown(c: ChartResult): HourUnknown | null {
  if (c.input.time) return null
  const hit = cache.get(c)
  if (hit) return hit
  const groups: (HourGroup & { seconds: Set<Element> })[] = []
  for (const h of HOUR_SPANS) {
    const [element, second] = atTime(c, h.time.hour, h.time.minute).analysis.help.favourable
    let g = groups.find((x) => x.element === element)
    if (!g) groups.push((g = { element, second: null, spans: [], count: 0, seconds: new Set() }))
    g.count++
    g.seconds.add(second)
    const last = g.spans[g.spans.length - 1]
    if (last?.to === h.from) last.to = h.to
    else g.spans.push({ from: h.from, to: h.to })
  }
  groups.sort((a, b) => b.count - a.count)
  const out: HourUnknown = {
    groups: groups.map(({ seconds, ...g }) => ({ ...g, second: seconds.size === 1 ? [...seconds][0] : null })),
    settled: groups[0].count >= SETTLED,
    change: pillarChange(c),
  }
  cache.set(c, out)
  return out
}

// ---------- A time near a border ----------

/** One of two charts, as far as a person can tell them apart. */
export interface Side {
  shown: boolean
  pillars: SimplePillar[]
  day: Stem
  helps: Element[]
  ease: Element | null
  /** The ten years running now: what they bring and how they go. */
  now: { god: TenGod; verdict: Verdict } | null
}

export interface BaziBorder {
  kind: 'hour' | 'night' | 'term'
  /** The earlier one first. */
  sides: [Side, Side]
  /** 'hour': why, and the two slots by their clock hours. */
  hour?: HourBorder & { slots: [[number, number], [number, number]] }
  /** 'term': minutes from the 節, and whether the birth is after it. */
  term?: { minutes: number; after: boolean; animals: [Branch, Branch] | null }
}

function sideOf(pillars: SimplePillar[], c: ChartResult, luck: ChartResult['luck'], shown: boolean, today: Date): Side {
  const help = analyseChart(pillars, { gender: c.input.gender, birthYear: c.input.date.year, lifeStage }).help
  const l = stretchNow(luck, today)
  const f = l && meetPillar(l.stem, l.branch, pillars, help)
  return { shown, pillars, day: pillars.find((p) => p.key === 'day')!.stem, helps: help.favourable.slice(0, 2), ease: help.unfavourable[0] ?? null, now: f ? { god: f.stemTenGod, verdict: f.verdict } : null }
}

/** Nothing a person could tell apart. */
const alike = (a: Side, b: Side) => a.day === b.day && a.helps.join() === b.helps.join() && a.ease === b.ease && a.now?.god === b.now?.god && a.now?.verdict === b.now?.verdict

/** The same birth, `by` minutes later on the clock. */
function moved(c: ChartResult, by: number): ChartResult {
  const { date, time } = c.input
  const t = new Date(Date.UTC(date.year, date.month - 1, date.day, time!.hour, time!.minute + by))
  return computeChart({ ...c.input, date: { year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate() }, time: { hour: t.getUTCHours(), minute: t.getUTCMinutes() } })
}

/** Every border a birth with a known time is near, with the two charts. Empty for most people, and where both charts say the same. */
export function baziBorders(c: ChartResult, today: Date): BaziBorder[] {
  if (!c.input.time) return []
  const out: BaziBorder[] = []
  const mine = simple(c)
  const add = (kind: BaziBorder['kind'], pillars: SimplePillar[], luck: ChartResult['luck'], otherFirst: boolean, more: Partial<BaziBorder> = {}) => {
    const own = sideOf(mine, c, c.luck, true, today)
    const other = sideOf(pillars, c, luck, false, today)
    if (!alike(own, other)) out.push({ kind, sides: otherFirst ? [other, own] : [own, other], ...more })
  }

  const h = hourBorder(c)
  if (h) {
    const other = h.why === 'sun' ? computeChart({ ...c.input, useTrueSolarTime: false }) : moved(c, h.earlier ? -h.minutes - 1 : h.minutes)
    const slots = [slotHours(slotOf(h.counted)), slotHours(slotOf(h.other))]
    if (h.earlier) slots.reverse()
    add('hour', simple(other), other.luck, h.earlier, { hour: { ...h, slots: slots as [[number, number], [number, number]] } })
  }

  if (isLateNight(c.usedLocalTime)) {
    const other = computeChart({ ...c.input, ziHourRule: 'same-day' })
    add('night', simple(other), other.luck, true)
  }

  for (const step of [-1, 1]) {
    const far = moved(c, step * NEAR_TERM)
    if (gz(simple(far), 'month') === gz(mine, 'month')) continue
    let [near, over] = [0, NEAR_TERM]
    while (over - near > 1) {
      const mid = (near + over) >> 1
      if (gz(simple(moved(c, step * mid)), 'month') === gz(mine, 'month')) near = mid
      else over = mid
    }
    // The other month and year with this birth's own day and hour: only the 節 is in question here.
    const there = simple(far)
    const pillars = mine.map((p) => (p.key === 'month' || p.key === 'year' ? there.find((x) => x.key === p.key)! : p))
    const animal = (ps: SimplePillar[]) => ps.find((p) => p.key === 'year')!.branch
    const animals: [Branch, Branch] | null = animal(there) === animal(mine) ? null : step < 0 ? [animal(there), animal(mine)] : [animal(mine), animal(there)]
    add('term', pillars, far.luck, step < 0, { term: { minutes: near, after: step < 0, animals } })
  }
  return out
}
