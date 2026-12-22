// When love, money, work, study and a move come up (ROADMAP J83; docs/world-2026/core/bazi.md, job 6):
// the next twelve years, each with the signs that speak for a subject. The signs are from the books
// (三命通會, 淵海子平, 子平真詮); counting them one by one is the app's own setting. The year's own mark
// (flow.ts) stands beside them, so a year that needs care is never called a strong one. Facts only.
import { CONTROLS, GENERATES, SIX_CLASH, SIX_COMBINE, findFrames, pairKey, type Branch, type Element, type Stem, type TenGod } from '../../core/ganzhi/index.ts'
import { solarYearMonth } from '../../core/luoshu/index.ts'
import type { YMD } from '../../core/time/index.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { meetYear, stretchOfYear, type FlowAssessment, type Verdict } from './flow.ts'
import type { SimplePillar } from './pillars.ts'
import { starBranches } from './stars.ts'
import { STRUCTURE_OF, controllerOf, generatorOf, type Structure } from './strength.ts'

export const WHEN_SUBJECTS = ['love', 'money', 'work', 'study', 'move'] as const
export type WhenSubject = (typeof WHEN_SUBJECTS)[number]

/** Why a year speaks for a subject. The words for each are in whenWords.ts. */
export type Sign =
  /** Love: the partner's star comes, the year joins the partner's place, 紅鸞 or 天喜, the year and its ten years form the partner's element. */
  | 'partner' | 'home' | 'joy' | 'ten'
  /** Money: the money star comes and helps, skill feeds it, the branch is the person's 祿. */
  | 'wealth' | 'skill' | 'income'
  /** Work: rank comes and helps, support comes to a chart strong in rank, 將星. */
  | 'rank' | 'backing' | 'lead'
  /** Study: support comes and helps, 文昌. */
  | 'learning' | 'exam'
  /** A move: 驛馬, or the year clashes with the month or day. */
  | 'travel' | 'shift'

export interface WhenYear {
  year: number
  stem: Stem
  branch: Branch
  verdict: Verdict
  signs: Sign[]
  /** Two signs or more in a year that isn't hard; one such sign; or any in a hard year. */
  level: 'strong' | 'open' | 'slow'
}

const YEARS = 12
/** From this share of the chart on, rank is strong enough to want support beside it (as in the reading's work part). */
const RANK_STRONG = 20
/** With this many days or fewer left, the running year is too short to plan by. */
const NEARLY_OVER = 90
const DAY = 86_400_000

const pillarsOf = (c: ChartResult): SimplePillar[] => c.pillars.map((p) => ({ key: p.key, stem: p.stem, branch: p.branch }))
const isFemale = (c: ChartResult) => c.input.gender === 'female'

/** Someone's age on a date. */
export const ageOn = (born: YMD, on: YMD): number => on.year - born.year - (on.month < born.month || (on.month === born.month && on.day < born.day) ? 1 : 0)
/** Love, money, work and moving house are read for people of 18 and over only. */
export const isAdult = (c: ChartResult, today: Date): boolean => ageOn(c.input.date, { year: today.getFullYear(), month: today.getMonth() + 1, day: today.getDate() }) >= 18

/** The first year to plan by: the running Chinese year, or the next when this one is nearly over. */
export function firstYear(today: Date): number {
  const year = solarYearMonth(today.getTime()).year
  return solarYearMonth(today.getTime() + NEARLY_OVER * DAY).year > year ? year + 1 : year
}

/** The signs a year carries for one subject. */
function signsOf(c: ChartResult, pillars: SimplePillar[], f: FlowAssessment, year: number, s: WhenSubject): Sign[] {
  const a = c.analysis
  const dm = c.dayMaster.element
  const day = pillars.find((p) => p.key === 'day')!
  const month = pillars.find((p) => p.key === 'month')!
  const gods: TenGod[] = [f.stemTenGod, f.branchTenGod]
  const comes = (k: Structure) => gods.some((g) => STRUCTURE_OF[g] === k)
  const share = (k: Structure) => a.structures.find((x) => x.key === k)?.percent ?? 0
  const costs = (el: Element) => a.help.unfavourable.includes(el)
  const helps = (el: Element) => a.help.favourable.includes(el)
  const has = (...zh: Parameters<typeof starBranches>[0][]) => zh.some((z) => starBranches(z, pillars).includes(f.branch))
  const [wealth, output, rank, support] = [CONTROLS[dm], GENERATES[dm], controllerOf(dm), generatorOf(dm)]
  const out: Sign[] = []
  const say = (sign: Sign, on: boolean) => on && out.push(sign)
  switch (s) {
    case 'love': {
      const partner = isFemale(c) ? 'Influence' : 'Wealth'
      say('partner', comes(partner))
      say('home', SIX_COMBINE.has(pairKey(f.branch, day.branch)) || (f.branch !== day.branch && findFrames((b) => (b === day.branch ? [b] : []), f.branch).length > 0) || fullWithDay(pillars, f.branch))
      say('joy', has('紅鸞', '天喜'))
      const ten = stretchOfYear(c.luck.pillars, year)
      say('ten', !!ten && ten.branch !== f.branch && findFrames((b) => (b === ten.branch ? [b] : []), f.branch).some((x) => x.element === (isFemale(c) ? rank : wealth)))
      break
    }
    case 'money':
      say('wealth', comes('Wealth') && helps(wealth))
      say('skill', comes('Output') && share('Wealth') > 0 && !costs(output) && !costs(wealth))
      say('income', has('祿神'))
      break
    case 'work':
      say('rank', comes('Influence') && helps(rank))
      say('backing', comes('Resource') && share('Influence') >= RANK_STRONG && !costs(support))
      say('lead', has('將星'))
      break
    case 'study':
      say('learning', comes('Resource') && helps(support))
      say('exam', has('文昌'))
      break
    case 'move':
      say('travel', has('驛馬'))
      say('shift', f.verdict !== 'challenging' && [month, day].some((p) => SIX_CLASH.has(pairKey(p.branch, f.branch))))
  }
  return out
}

/** A full frame of three made by the year with the day branch and another branch of the chart. */
const fullWithDay = (pillars: SimplePillar[], b: Branch) =>
  findFrames((x) => pillars.filter((p) => p.branch === x), b).some((f) => f.kind !== 'half-three-harmony' && f.at.flat().some((p) => p.key === 'day'))

const LEVEL = { strong: 0, open: 1, slow: 2 } as const
const MARK: Record<Verdict, number> = { favourable: 0, mixed: 1, challenging: 2 }
const best = (a: WhenYear, b: WhenYear) => LEVEL[a.level] - LEVEL[b.level] || MARK[a.verdict] - MARK[b.verdict] || b.signs.length - a.signs.length || a.year - b.year

export interface When {
  subject: WhenSubject
  /** At most three to show, the best first. Years that need care are among them only when there is nothing better. */
  show: WhenYear[]
  /** Every one of the twelve years with a sign, in order. */
  all: WhenYear[]
}

/** The twelve years from `from`, each inside its ten-year stretch. */
export const yearsAhead = (c: ChartResult, from: number): { year: number; f: FlowAssessment }[] => {
  const pillars = pillarsOf(c)
  return Array.from({ length: YEARS }, (_, i) => ({ year: from + i, f: meetYear(from + i, pillars, c.analysis.help, c.luck.pillars) }))
}

export function whenOf(c: ChartResult, s: WhenSubject, years: ReturnType<typeof yearsAhead>): When {
  const pillars = pillarsOf(c)
  const all: WhenYear[] = []
  for (const { year, f } of years) {
    const signs = signsOf(c, pillars, f, year, s)
    if (signs.length) all.push({ year, stem: f.stem, branch: f.branch, verdict: f.verdict, signs, level: f.verdict === 'challenging' ? 'slow' : signs.length > 1 ? 'strong' : 'open' })
  }
  const ranked = [...all].sort(best)
  const well = ranked.filter((y) => y.level !== 'slow')
  return { subject: s, show: (well.length ? well : ranked.slice(0, 1)).slice(0, 3), all }
}

/** Every subject the person is old enough for. */
export function whenAll(c: ChartResult, today: Date): When[] {
  const years = yearsAhead(c, firstYear(today))
  return WHEN_SUBJECTS.filter((s) => s === 'study' || isAdult(c, today)).map((s) => whenOf(c, s, years)).filter((w) => w.show.length)
}

