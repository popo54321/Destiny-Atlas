// The Chinese almanac's day finder (擇日) with the Bazi chart: ranks days for a purpose using the
// almanac, then the person's own chart (useful elements and clashes), and picks the best hours.
// Good days reads it through goodDays.ts.
import { Solar } from 'lunar-typescript'
import { BRANCHES, BRANCH_INFO, STEM_INFO, type Branch, type Stem, SIX_CLASH, pairKey } from '../../core/ganzhi/index.ts'
import type { SimplePillar } from './pillars.ts'
import type { StrengthResult } from './strength.ts'
import { meetPillar, type Verdict } from './flow.ts'
import { almanacFor, enActivity, type Almanac, type AlmanacHour } from '../../core/almanac/almanac.ts'
import type { Purpose } from '../../calendar/purposes.ts'
import type { SlotRating } from '../../core/tone/index.ts'
import { dayRules, type DayRules } from './dayTaboos.ts'
import { yearClash } from './yearClash.ts'

interface HourPick {
  hour: AlmanacHour
  score: number
  reasons: string[]
}

export interface GoodDay {
  date: string
  weekday: string
  stem: Stem
  branch: Branch
  score: number
  grade: 'Excellent' | 'Good' | 'Fair' | 'Avoid'
  reasons: string[]
  warnings: string[]
  personal?: Verdict
  hours: HourPick[]
  almanac: Almanac
  rules: DayRules
}

export interface FindOptions {
  purpose: Purpose
  from: { year: number; month: number; day: number }
  days: number
  chart?: { pillars: SimplePillar[]; strength: StrengthResult }
  weekdaysOnly?: boolean
  weekendsOnly?: boolean
  /** Only suggest hours from 07:00 to 21:00 (default true). */
  daytimeOnly?: boolean
}

const DAYTIME: Branch[] = ['辰', '巳', '午', '未', '申', '酉', '戌']
/** Points a wedding day loses for each custom against it; any of them also keeps it from Excellent. */
const WEDDING_COST = { yearBreak: 3, eve: 2, sanNiang: 1, home: 1, mansion: 2 }

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function clashes(a: Branch, b: Branch) {
  return SIX_CLASH.has(pairKey(a, b))
}

export function rateDay(a: Almanac, stem: Stem, branch: Branch, opts: FindOptions): Omit<GoodDay, 'date' | 'weekday' | 'almanac'> {
  const { purpose, chart } = opts
  let score = 0
  const reasons: string[] = []
  const warnings: string[] = []
  let blocked = false
  let held = false

  const rules = dayRules(a, purpose)
  if (rules.nothing) {
    blocked = true
    warnings.push('The almanac marks this day "nothing is suitable".')
  }
  if (rules.monthBreak === 'ban') {
    blocked = true
    warnings.push('Month-breaking day (月破, officer 破): the almanac rules it out for all but clearing, demolition, medical treatment and a few rites.')
  }
  if (rules.onlyListed) warnings.push(rules.onlyListed.length ? `The almanac allows only ${rules.onlyListed.map(enActivity).join(', ')} today and nothing else (餘事勿取).` : 'The almanac allows nothing beyond everyday business today (餘事勿取).')
  if (rules.wedding) {
    const { yearBreak, eve, sanNiang, home, mansion } = rules.wedding
    if (yearBreak) {
      score -= WEDDING_COST.yearBreak
      warnings.push('The day clashes with the year (歲破), which many families avoid for a wedding.')
    }
    if (eve) {
      score -= WEDDING_COST.eve
      warnings.push(eve === '四離' ? 'The day before an equinox or solstice (四離), avoided for weddings by custom.' : 'The day before a new season (四絕), avoided for weddings by custom.')
    }
    if (sanNiang) {
      score -= WEDDING_COST.sanNiang
      warnings.push(`Lunar day ${sanNiang}, a San Niang day (三娘煞): some families avoid it for weddings.`)
    }
    if (home) {
      score -= WEDDING_COST.home
      warnings.push(`A day old books keep free of weddings and long trips home (${home}).`)
    }
    if (mansion) {
      score -= WEDDING_COST.mansion
      warnings.push(`The old almanac's star of the day (${a.mansion}) isn't one for weddings.`)
    }
  }
  const hit = purpose.terms.filter((t) => a.yi.includes(t))
  const bad = purpose.terms.filter((t) => a.ji.includes(t))
  if (purpose.terms.length) {
    if (hit.length) {
      score += hit[0] === purpose.terms[0] ? 4 : 3
      reasons.push(`Almanac says suitable for ${hit.map(enActivity).join(', ')}.`)
    } else score -= 1
    if (bad.length) {
      blocked = true
      warnings.push(`Almanac says avoid ${bad.map(enActivity).join(', ')}.`)
    }
  }
  if (a.yellowPath) {
    score += 2
    reasons.push(`Yellow Path day (${a.god}).`)
  } else {
    score -= 1
    warnings.push(`Black Path day (${a.god}).`)
  }
  if (a.officerGood === true) {
    score += 1
    reasons.push(`Officer ${a.officer} ${a.officerEn} is a good officer.`)
  } else if (rules.monthBreak === 'allowed') {
    reasons.push('Month-breaking day (月破, officer 破): this is one of the few things the almanac still allows on it.')
  } else if (a.officerGood === false && !rules.monthBreak) {
    score -= 2
    warnings.push(`Officer ${a.officer} ${a.officerEn} is unfavourable for new starts.`)
  }
  if (rules.mansionGood) {
    score += 1
    reasons.push(`Lucky mansion ${a.mansion}.`)
  }

  let personal: Verdict | undefined
  if (chart) {
    const day = chart.pillars.find((p) => p.key === 'day')!
    const year = chart.pillars.find((p) => p.key === 'year')!
    if (clashes(branch, day.branch)) {
      blocked = true
      warnings.push(`The day branch ${branch} clashes your day branch ${day.branch} (your own 破日).`)
    }
    // The birth year counts first (協紀辨方書 卷33): a clash of the stems too rules the day out, one of the animals alone holds it at Fair.
    const byYear = yearClash({ stem, branch }, year)
    if (byYear === 'animal') {
      held = true
      score -= 3
      warnings.unshift(`The day branch ${branch} clashes your year branch ${year.branch} (your animal).`)
    } else if (byYear) {
      blocked = true
      warnings.unshift(`The day ${stem}${branch} clashes your birth year ${year.stem}${year.branch}, stem and branch (${byYear === 'same' ? '天比地沖' : '天剋地沖'}).`)
    }
    const f = meetPillar(stem, branch, chart.pillars, chart.strength)
    personal = f.verdict
    score += f.score
    if (f.verdict === 'favourable') reasons.push(`Good for you: ${f.notes.filter((n) => n.includes('favourable') && !n.includes('unfavourable')).join(', ')}.`)
    if (f.verdict === 'challenging') warnings.push(`Weak for your chart: ${f.notes.join(', ')}.`)
    for (const r of f.relations)
      if (r.tone === 'harmony' && r.with.includes('day')) reasons.push(`${r.zh} with your day pillar (${r.detail}).`)
    if (purpose.helps?.length) {
      const g = [f.stemTenGod, f.branchTenGod]
      const role = (t: string) => (/[正偏]财/.test(t) ? 'Wealth' : /[食伤]/.test(t) ? 'Output' : /[官杀]/.test(t) ? 'Influence' : /印/.test(t) ? 'Resource' : 'Companion')
      const helpers = g.filter((t) => purpose.helps!.includes(role(t)))
      if (helpers.length) {
        score += helpers.length * 0.5
        reasons.push(`The day's Ten Gods bring ${[...new Set(helpers.map(role))].join(' and ')}, which helps this purpose.`)
      }
    }
  }

  const hours = bestHours(a, purpose, chart, opts.daytimeOnly ?? true)
  return { stem, branch, score: blocked ? -99 : Math.round(score * 10) / 10, grade: blocked ? 'Avoid' : cap(gradeOf(score), rules, held), reasons, warnings, personal, hours, rules }
}

const gradeOf = (score: number): GoodDay['grade'] => (score >= 7 ? 'Excellent' : score >= 4 ? 'Good' : score >= 1 ? 'Fair' : 'Avoid')

/** "Nothing else" and a clash with the person's birth animal keep a day at Fair, a wedding custom against it at Good, whatever its points. */
function cap(g: GoodDay['grade'], rules: DayRules, held: boolean): GoodDay['grade'] {
  if ((held || rules.onlyListed) && (g === 'Excellent' || g === 'Good')) return 'Fair'
  return rules.wedding && g === 'Excellent' ? 'Good' : g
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
export function judgeHour(h: AlmanacHour, dayClash: Branch, purpose: Purpose, chart?: FindOptions['chart']): HourVerdict {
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

function bestHours(a: Almanac, purpose: Purpose, chart?: FindOptions['chart'], daytimeOnly = true): HourPick[] {
  const picks: HourPick[] = []
  for (const h of daytimeOnly ? a.hours : [...a.hours, a.lateHour]) {
    if (daytimeOnly && !DAYTIME.includes(h.branch)) continue
    const v = judgeHour(h, h === a.lateHour ? nextDayClash(a) : a.clashBranch, purpose, chart)
    if (v.rating !== 'good') continue
    const reasons: string[] = []
    if (h.lucky) reasons.push(`Yellow Path hour (${h.god})`)
    if (v.fits.length) reasons.push(`suits ${v.fits.map(enActivity).join(', ')}`)
    if (v.element) reasons.push(`${BRANCH_INFO[h.branch].element} hour helps you`)
    picks.push({ hour: h, score: v.score, reasons })
  }
  return picks.sort((x, y) => y.score - x.score).slice(0, 3)
}

/** The branch that clashes the next day: the late 子 hour is that day's first. */
export const nextDayClash = (a: Almanac): Branch => BRANCHES[(BRANCHES.indexOf(a.clashBranch) + 1) % 12]

export function findGoodDays(opts: FindOptions): GoodDay[] {
  const out: GoodDay[] = []
  let s = Solar.fromYmd(opts.from.year, opts.from.month, opts.from.day)
  for (let i = 0; i < opts.days; i++, s = s.next(1)) {
    const wd = WEEKDAYS[s.getWeek()]
    const weekend = wd === 'Sat' || wd === 'Sun'
    if ((opts.weekdaysOnly && weekend) || (opts.weekendsOnly && !weekend)) continue
    const l = s.getLunar()
    const stem = l.getDayGan() as Stem
    const branch = l.getDayZhi() as Branch
    const a = almanacFor(s.getYear(), s.getMonth(), s.getDay())
    out.push({ date: a.date, weekday: wd, almanac: a, ...rateDay(a, stem, branch, opts) })
  }
  return out
}
