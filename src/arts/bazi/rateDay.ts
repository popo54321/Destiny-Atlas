// The Chinese almanac's day (擇日) against the Bazi chart: rates a day for a purpose by the almanac, then
// by the person's own chart (useful elements and clashes), and picks its best hours. Good days (goodDays.ts)
// and the calendar's day page (dayPage.ts) read it.
import { BRANCHES, BRANCH_INFO, STEM_INFO, clashes, type Branch, type Stem } from '../../core/ganzhi/index.ts'
import type { SimplePillar } from './pillars.ts'
import { STRUCTURE_OF, type StrengthResult } from './strength.ts'
import { meetPillar } from './flow.ts'
import type { Almanac, AlmanacHour } from '../../core/almanac/almanac.ts'
import type { Purpose } from '../../calendar/purposes.ts'
import type { SlotRating } from '../../core/tone/index.ts'
import { dayRules } from './dayTaboos.ts'
import type { ChineseDayFacts } from './goodDaysWords.ts'
import { yearClash } from './yearClash.ts'

interface DayRating {
  /** -99 on a day that is ruled out. */
  score: number
  grade: 'Excellent' | 'Good' | 'Fair' | 'Avoid'
  facts: ChineseDayFacts
  /** The best three hours, the best first. */
  hours: AlmanacHour[]
}

/** The person a day is read for. */
export type Personal = { pillars: SimplePillar[]; strength: StrengthResult }

interface RateOptions {
  purpose: Purpose
  chart?: Personal
  /** Only suggest hours from 07:00 to 21:00 (default true). */
  daytimeOnly?: boolean
}

const DAYTIME: Branch[] = ['辰', '巳', '午', '未', '申', '酉', '戌']
/** Points a wedding day loses for each custom against it; any of them also keeps it from Excellent. */
const WEDDING_COST = { yearBreak: 3, eve: 2, sanNiang: 1, home: 1, mansion: 2 }

/** What speaks for and against the day, as facts: rateDay scores them and each word set (goodDaysWords) says them. */
function dayFacts(a: Almanac, stem: Stem, branch: Branch, purpose: Purpose, chart?: Personal): ChineseDayFacts {
  const rules = dayRules(a, purpose)
  const f: ChineseDayFacts = {
    pillar: stem + branch,
    nothing: rules.nothing,
    onlyListed: rules.onlyListed,
    monthBreak: rules.monthBreak,
    wedding: rules.wedding,
    suits: purpose.terms.filter((t) => a.yi.includes(t)),
    avoid: purpose.terms.filter((t) => a.ji.includes(t)),
    yellow: a.yellowPath,
    god: a.god,
    officer: a.officer,
    officerEn: a.officerEn,
    officerGood: a.officerGood,
    mansion: rules.mansionGood ? a.mansion : null,
    star: a.mansion,
  }
  if (chart) {
    const day = chart.pillars.find((p) => p.key === 'day')!
    const year = chart.pillars.find((p) => p.key === 'year')!
    const pf = meetPillar(stem, branch, chart.pillars, chart.strength)
    const notes: NonNullable<ChineseDayFacts['person']>['notes'] = []
    for (const [what, el] of [['stem', pf.stemElement], ['branch', pf.branchElement]] as const) {
      if (chart.strength.favourable.includes(el)) notes.push({ kind: 'el', what, el, good: true })
      else if (chart.strength.unfavourable.includes(el)) notes.push({ kind: 'el', what, el, good: false })
    }
    for (const r of pf.relations) if (r.type === 'clash') notes.push({ kind: 'clash', with: r.with, zh: r.zh, detail: r.detail })
    const helpers = [pf.stemTenGod, pf.branchTenGod].map((t) => STRUCTURE_OF[t]).filter((s) => purpose.helps?.includes(s))
    f.person = {
      day: day.branch,
      year: year.branch,
      clashDay: clashes(branch, day.branch),
      clashYear: yearClash({ stem, branch }, year),
      yearPillar: `${year.stem}${year.branch}`,
      verdict: pf.verdict,
      notes,
      harmony: pf.relations.filter((r) => r.tone === 'harmony' && r.with.includes('day')).map((r) => ({ zh: r.zh, detail: r.detail })),
      helps: [...new Set(helpers)],
      points: pf.score + helpers.length * 0.5,
    }
  }
  return f
}

export function rateDay(a: Almanac, stem: Stem, branch: Branch, { purpose, chart, daytimeOnly = true }: RateOptions): DayRating {
  const f = dayFacts(a, stem, branch, purpose, chart)
  const p = f.person
  // The birth year counts first (協紀辨方書 卷33): a clash of the stems too rules the day out, one of the animals alone holds it at Fair.
  const held = p?.clashYear === 'animal'
  const blocked = f.nothing || f.monthBreak === 'ban' || f.avoid.length > 0 || !!p?.clashDay || (!!p?.clashYear && !held)

  let score = 0
  if (f.wedding) for (const k of Object.keys(WEDDING_COST) as (keyof typeof WEDDING_COST)[]) if (f.wedding[k]) score -= WEDDING_COST[k]
  if (purpose.terms.length) score += !f.suits.length ? -1 : f.suits[0] === purpose.terms[0] ? 4 : 3
  score += f.yellow ? 2 : -1
  if (f.officerGood) score += 1
  else if (f.officerGood === false && !f.monthBreak) score -= 2
  if (f.mansion) score += 1
  if (held) score -= 3
  if (p) score += p.points

  const hours = bestHours(a, purpose, chart, daytimeOnly)
  return { score: blocked ? -99 : Math.round(score * 10) / 10, grade: blocked ? 'Avoid' : cap(gradeOf(score), f, held), facts: f, hours }
}

const gradeOf = (score: number): DayRating['grade'] => (score >= 7 ? 'Excellent' : score >= 4 ? 'Good' : score >= 1 ? 'Fair' : 'Avoid')

/** "Nothing else" and a clash with the person's birth animal keep a day at Fair, a wedding custom against it at Good, whatever its points. */
function cap(g: DayRating['grade'], f: ChineseDayFacts, held: boolean): DayRating['grade'] {
  if ((held || f.onlyListed) && (g === 'Excellent' || g === 'Good')) return 'Fair'
  return f.wedding && g === 'Excellent' ? 'Good' : g
}

/** One hour judged: its points, its rating, and what went into them, for the day's table and its best time alike. */
export interface HourVerdict {
  score: number
  rating: SlotRating
  clashDay: boolean
  fits: string[]
  against: string[]
  /** The almanac marks the hour bad for everything. */
  nothing: boolean
  clashMyDay: boolean
  clashMyYear: boolean
  /** The hour branch's element is good (true) or bad (false) for the chart. */
  element: boolean | null
}

/** `dayClash` is the branch that clashes the day the hour belongs to. */
export function judgeHour(h: AlmanacHour, dayClash: Branch, purpose: Purpose, chart?: Personal): HourVerdict {
  const fits = purpose.terms.filter((t) => h.yi.includes(t))
  const against = purpose.terms.filter((t) => h.ji.includes(t))
  const clashDay = h.branch === dayClash
  const nothing = h.ji.includes('诸事不宜') && !fits.length
  const el = BRANCH_INFO[h.branch].element
  const element = chart?.strength.favourable.includes(el) ? true : chart?.strength.unfavourable.includes(el) ? false : null
  const mine = (key: string) => !!chart && clashes(h.branch, chart.pillars.find((p) => p.key === key)!.branch)
  const clashMyDay = mine('day')
  const clashMyYear = mine('year')
  let score = h.lucky ? 2 : -1
  if (clashDay) score -= 2
  if (fits.length) score += 1
  if (against.length) score -= 2
  if (element !== null) score += element ? 1 : -0.5
  if (chart?.strength.favourable.includes(STEM_INFO[h.stem].element)) score += 0.5
  // A clash or a warning against this very matter outweighs a lucky hour god.
  const poor = clashDay || clashMyDay || against.length > 0 || score < 0 || (nothing && score < 2)
  // An hour against the birth year is fair at best (J82).
  return { score, rating: poor ? 'poor' : score >= 2 && !nothing && !clashMyYear ? 'good' : 'fair', clashDay, fits, against, nothing, clashMyDay, clashMyYear, element }
}

function bestHours(a: Almanac, purpose: Purpose, chart: Personal | undefined, daytimeOnly: boolean): AlmanacHour[] {
  return (daytimeOnly ? a.hours.filter((h) => DAYTIME.includes(h.branch)) : [...a.hours, a.lateHour])
    .map((hour) => ({ hour, v: judgeHour(hour, hour === a.lateHour ? nextDayClash(a) : a.clashBranch, purpose, chart) }))
    .filter((x) => x.v.rating === 'good')
    .sort((x, y) => y.v.score - x.v.score)
    .slice(0, 3)
    .map((x) => x.hour)
}

/** The branch that clashes the next day: the late 子 hour is that day's first. */
export const nextDayClash = (a: Almanac): Branch => BRANCHES[(BRANCHES.indexOf(a.clashBranch) + 1) % 12]
