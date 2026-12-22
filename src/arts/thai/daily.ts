// Thai astrology's daily reading of one person (ROADMAP J75; docs/world-2026/core/thai.md, part 6,
// rule 2). ทักษา, which the day's grade rests on, knows only eight kinds of people. These rules use the
// person's own chart and move every day:
//   A. ฤกษ์ล่าง: the Moon's star counted from the star it was in at birth. Nine kinds of day.
//   B. จันทร์จรเข้าภพ: the house the Moon passes through, counted from the rising sign.
//   C. The houses of the Sun, Mercury and Venus, which stay for weeks and only break a tie.
// None of it moves the day's grade.
import type { DayCtx } from '../../calendar/gooddays/types.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { nowIn, type YMD } from '../../core/time/index.ts'
import type { AreaSigns, ArtDaily, DailyArea } from '../daily.types.ts'
import { HOW, MOON_HOUSE, SAY, STAR_DAY, type SlowPlanet } from './dailyTexts.ts'
import { S, thaiChart } from './thai.ts'

/** The Moon is read as people start their day. A move to the next house counts as news until this evening hour. */
const MORNING = 8 * 60
const EVENING = 22 * 60
const MINUTE = 60_000

/** Each planet through houses 1 to 12: + helps, − asks for care, 0 mixed (thai.md, table C). */
const SLOW: Record<SlowPlanet, readonly number[]> = {
  sun: [0, -1, 1, -1, -1, -1, -1, -1, -1, 1, 1, -1],
  mercury: [-1, 1, -1, 1, 1, 0, -1, -1, -1, 1, 1, -1],
  venus: [1, -1, 1, 1, -1, 0, 1, 1, 1, -1, 1, -1],
}
const SLOW_FOR: Record<DailyArea, readonly SlowPlanet[]> = { money: ['venus'], work: ['sun', 'mercury'], love: ['venus'] }

/** Which of the nine kinds of day it is: the Moon's star today counted from the birth star, both 0 to 26. */
export const starDay = (today: number, birth: number): number => ((today - birth + 27) % 27) % 9 + 1
export const houseOf = (sign: number, rising: number): number => ((sign - rising + 12) % 12) + 1

interface Natal {
  star: number
  rising: number | null
  near: boolean
}
const natals = new WeakMap<ChartResult, Natal>()
function natalOf(chart: ChartResult): Natal {
  let n = natals.get(chart)
  if (!n) {
    const c = thaiChart(chart)
    n = { star: c.planets.find((p) => p.key === 'moon')!.nakshatra.index - 1, rising: c.lagna?.sign ?? null, near: !!c.lagnaNear }
    natals.set(chart, n)
  }
  return n
}

/** A clock time on a date at a place, as a moment. */
function momentAt(d: YMD, minute: number, timeZone: string): number {
  const asIf = Date.UTC(d.year, d.month - 1, d.day, 0, minute)
  const there = nowIn(timeZone, new Date(asIf))
  return asIf - (Date.UTC(there.date.year, there.date.month - 1, there.date.day, 0, there.minute) - asIf)
}
const lon = (body: S.Body, ms: number) => S.longitude(body, S.fromDate(new Date(ms)))
const signOf = (arcmin: number) => S.position(arcmin).sign

export function thaiDaily(ctx: DayCtx): ArtDaily | null {
  if (!ctx.person) return null
  const { star: birthStar, rising, near } = natalOf(ctx.person.chart)
  const at = momentAt(ctx.date, MORNING, ctx.place.timeZone)
  /** Counts the days, so that the ways to say a thing take turns. */
  const turn = Math.floor(Date.UTC(ctx.date.year, ctx.date.month - 1, ctx.date.day) / 86_400_000)
  const moon = lon('moon', at)
  const n = starDay(S.nakshatra(moon).index - 1, birthStar)
  const star = STAR_DAY[n - 1]

  const areas: Partial<Record<DailyArea, AreaSigns>> = {}
  const signs = (a: DailyArea) => (areas[a] ??= { day: [], slow: 0, why: [] })

  let lead: ArtDaily['lead']
  let later: ArtDaily['later']
  let house: number | null = null
  if (rising !== null) {
    house = houseOf(signOf(moon), rising)
    const m = MOON_HOUSE[house - 1]
    lead = { text: m.lines[turn % 3], why: SAY.moonAt(house) }
    signs(m.area).day.push(m.lean)
    signs(m.area).why.push(SAY.moonFor(house, m.area, m.lean > 0))
    const moved = moonMove(at, at + (EVENING - MORNING) * MINUTE)
    if (moved !== null) {
      const next = (house % 12) + 1
      later = { from: MORNING + Math.round((moved - at) / MINUTE), text: MOON_HOUSE[next - 1].lines[turn % 3], why: SAY.moonMoves(next) }
    }
  }
  if (star.area && star.lean) {
    signs(star.area).day.push(star.lean)
    signs(star.area).why.push(SAY.starFor(n))
  }
  if (rising !== null)
    for (const a of Object.keys(SLOW_FOR) as DailyArea[])
      for (const p of SLOW_FOR[a]) {
        const h = houseOf(signOf(lon(p, at)), rising)
        const v = SLOW[p][h - 1]
        if (!v) continue
        signs(a).slow += v
        signs(a).why.push(SAY.slow(p, h, a, v > 0))
      }

  const { timeKnown } = ctx.person
  return {
    lead,
    later,
    best: { text: star.lines[turn % 2], small: star.small ?? star.lines[turn % 2], why: SAY.starFor(n), area: star.area },
    areas,
    needsTime: !timeKnown || undefined,
    term: HOW.term(house, n, S.REUK_TH[S.REUK_GROUPS[n - 1]]),
    how: [HOW.rules, ...(timeKnown ? [] : [HOW.noTime]), ...(near ? [HOW.near] : [])],
  }
}

/** The first minute between two moments at which the Moon is in another sign than at the start, or null. */
function moonMove(from: number, to: number): number | null {
  const sign = signOf(lon('moon', from))
  if (signOf(lon('moon', to)) === sign) return null
  let lo = from
  let hi = to
  while (hi - lo > MINUTE) {
    const mid = lo + Math.floor((hi - lo) / MINUTE / 2) * MINUTE
    if (signOf(lon('moon', mid)) === sign) lo = mid
    else hi = mid
  }
  return hi
}
