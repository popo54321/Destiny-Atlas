// When love, money, work and study come up (ROADMAP J88; docs/world-2026/core/korean.md, rule 3): the
// years and months whose signs carry a subject's star (십성). Which star opens which subject is Korean
// practice; the points are the app's own scale. A window is a stretch of time with something to do in
// it, never a promise, and the year's own mark (good, mixed, needs care) stays beside it.
import { BRANCHES, STEMS, type Branch, type Stem, type TenGod } from '../../core/ganzhi/index.ts'
import type { YMD } from '../../core/time/index.ts'
import type { Verdict } from '../bazi/flow.ts'
import { stretchNow } from '../bazi/luckNow.ts'
import { fromDayNumber } from '../../core/lunisolar/index.ts'
import { ipchun, termsAround } from './almanac.ts'
import type { SajuChart } from './chart.types.ts'
import { pillarMeets, seun, type SeunYear } from './daeun.ts'

export const SUBJECTS = ['love', 'money', 'work', 'study', 'output'] as const
export type Subject = (typeof SUBJECTS)[number]

const WEALTH: TenGod[] = ['正财', '偏财']
const RANK: TenGod[] = ['正官', '七杀']
const LEARNING: TenGod[] = ['正印', '偏印']
const OUTPUT: TenGod[] = ['食神', '伤官']

/** The partner's star: 재성 for a man, 관성 for a woman. */
export const loveStars = (gender: SajuChart['gender']): TenGod[] => (gender === 'female' ? RANK : WEALTH)
/** Under this share the chart is thin in money (as the Money part says), so skill doesn't yet turn into it. */
const HAS_WEALTH = 10
export function starsOf(c: SajuChart, s: Subject): TenGod[] {
  switch (s) {
    case 'love':
      return loveStars(c.gender)
    case 'money':
      return (c.groups.find((g) => g.key === 'Wealth')?.percent ?? 0) >= HAS_WEALTH ? [...WEALTH, ...OUTPUT] : WEALTH
    case 'work':
      return RANK
    case 'study':
      return LEARNING
    case 'output':
      return OUTPUT
  }
}

/** Love, money and work are read for people of 18 and over; anyone younger gets study only. */
export function isAdult(c: SajuChart, on: YMD): boolean {
  const b = c.base.input.date
  return on.year - b.year - (on.month < b.month || (on.month === b.month && on.day < b.day) ? 1 : 0) >= 18
}

type Meets = ReturnType<typeof pillarMeets>
/** Points for one year or month. `period` is the ten-year stretch running then, for a year. */
export function starPoints(m: Meets, stars: readonly TenGod[], love: boolean, period?: { stemGod: TenGod; branchGod: TenGod }): number {
  const withDay = (...kinds: string[]) => m.links.some((l) => kinds.includes(l.zh) && l.with.includes('day'))
  return (
    (stars.includes(m.stemGod) ? 2 : 0) +
    (stars.includes(m.branchGod) ? 2 : 0) +
    (period && (stars.includes(period.stemGod) || stars.includes(period.branchGod)) ? 1 : 0) +
    (love && withDay('六合', '半合', '三合') ? 2 : 0) +
    (love && withDay('天干合') ? 1 : 0)
  )
}

/** From this many points a year is a strong one; from OPEN on, it is worth a try. */
export const STRONG = 4
export const OPEN = 2
const YEARS = 10
const SHOWN = 3

export interface YearWindow {
  year: number
  points: number
  verdict: Verdict
}
export interface MonthWindow {
  from: YMD
  /** The last day. */
  to: YMD
}
export interface SubjectWindows {
  subject: Subject
  stars: TenGod[]
  /** The best three at most, best first. */
  best: YearWindow[]
  /** Every one of the ten years with two points or more, in order. */
  all: YearWindow[]
  /** The best stretches of `nearest`, in order: two months, or one stretch when they stand side by side. */
  months: MonthWindow[]
  nearest: number
}

const RANKED: Record<Verdict, number> = { favourable: 0, mixed: 1, challenging: 2 }
const byBest = (a: { points: number; verdict: Verdict }, b: { points: number; verdict: Verdict }) => b.points - a.points || RANKED[a.verdict] - RANKED[b.verdict]

/** The ten-year stretch that runs for most of a Saju year: the one on 5 August, its middle. */
const periodIn = (c: SajuChart, year: number) => stretchNow(c.daeun, new Date(year, 7, 5))

/** The ten years from `from` with their points for some stars, those with fewer than two left out. */
export function openYears(c: SajuChart, stars: readonly TenGod[], love: boolean, from: number, years: SeunYear[] = seun(c, from, YEARS)): YearWindow[] {
  return years.map((y) => ({ year: y.year, points: starPoints(y, stars, love, periodIn(c, y.year)), verdict: y.verdict })).filter((y) => y.points >= OPEN)
}
export const loveYears = (c: SajuChart, from: number): YearWindow[] => openYears(c, loveStars(c.gender), true, from)

/** The twelve months of a Saju year (절기 months from 입춘), with their pillars. */
export function sajuMonths(year: number): { stem: Stem; branch: Branch; from: number; to: number }[] {
  const first = ipchun(year)
  if (!first) return []
  const starts = [...new Map([...termsAround(year), ...termsAround(year + 1)].filter((t) => t.jie && t.day >= first.day).map((t) => [t.day, t])).values()].sort((a, b) => a.day - b.day).slice(0, 13)
  // The first month's stem follows the year's (월두법): 丙寅 in a 甲 or 己 year.
  const stem = ((((year - 4) % 5) + 5) % 5) * 2 + 2
  return starts.slice(0, 12).map((t, i) => ({ stem: STEMS[(stem + i) % 10], branch: BRANCHES[(i + 2) % 12], from: t.day, to: (starts[i + 1]?.day ?? t.day + 30) - 1 }))
}

/** The best two months of a year that aren't over yet, joined when they stand side by side. */
function bestMonths(c: SajuChart, stars: readonly TenGod[], love: boolean, year: number, today: number): MonthWindow[] {
  const best = sajuMonths(year)
    .filter((m) => m.to >= today)
    .map((m) => {
      const meets = pillarMeets(c, m.stem, m.branch)
      return { ...m, points: starPoints(meets, stars, love), verdict: meets.verdict }
    })
    .filter((m) => m.points >= OPEN)
    .sort(byBest)
    .slice(0, 2)
    .sort((a, b) => a.from - b.from)
  if (best.length === 2 && best[0].to + 1 === best[1].from) return [{ from: fromDayNumber(best[0].from), to: fromDayNumber(best[1].to) }]
  return best.map((m) => ({ from: fromDayNumber(m.from), to: fromDayNumber(m.to) }))
}

export interface Windows {
  adult: boolean
  subjects: SubjectWindows[]
  /** Love by both partner stars, for someone who would rather not have it read by sex. Empty under 18. */
  eitherWay: YearWindow[]
  /** The next year that clashes with the day sign: change at home. */
  change: YearWindow | null
}

/** `from` is the first Saju year to look at: this one, or the next when this one is nearly over. */
export function windowsOf(c: SajuChart, from: number, today: Date): Windows {
  const date: YMD = { year: today.getFullYear(), month: today.getMonth() + 1, day: today.getDate() }
  const now = Math.floor(Date.UTC(date.year, date.month - 1, date.day) / 86_400_000)
  const adult = isAdult(c, date)
  const years = seun(c, from, YEARS)
  const subjects = SUBJECTS.filter((s) => adult || s === 'study').flatMap((subject): SubjectWindows[] => {
    const stars = starsOf(c, subject)
    const love = subject === 'love'
    const all = openYears(c, stars, love, from, years)
    if (!all.length) return []
    const best = [...all].sort(byBest).slice(0, SHOWN)
    const nearest = Math.min(...best.map((y) => y.year))
    return [{ subject, stars, best, all, nearest, months: bestMonths(c, stars, love, nearest, now) }]
  })
  const clash = years.find((y) => y.links.some((l) => l.zh === '六冲' && l.with.includes('day')))
  return { adult, subjects, eitherWay: adult ? openYears(c, [...WEALTH, ...RANK], true, from, years) : [], change: clash ? { year: clash.year, points: 0, verdict: clash.verdict } : null }
}
