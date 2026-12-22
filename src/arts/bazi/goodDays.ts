// Bazi's Good days scorer, Chinese 擇日: the almanac finder (rateDay.ts) plus the Bazi chart, shaped as an ArtDay,
// with the day broken into its twelve double hours (時辰), each rated by its hour god
// (黃道 / 黑道), the almanac's hour lists and, with a chart, clashes and useful elements.
import { CLASH_USE, CLASH_YEAR_GOOD_USE, CLASH_YEAR_USE, CLASH_YOU_USE, LUCKY_WEAK_USE, NOTHING_USE, UNLUCKY_EASED_USE, WARNED_USE, godUse } from '../../calendar/gooddays/hourUse.ts'
import type { Tr } from '../../i18n/lang.ts'
import { Solar } from 'lunar-typescript'
import { almanacFor, type Almanac, type AlmanacHour } from '../../core/almanac/almanac.ts'
import { judgeHour, nextDayClash, rateDay, type FindOptions, type HourVerdict } from './rateDay.ts'
import type { Purpose, Role } from '../../calendar/purposes.ts'
import { doubleHours } from '../../calendar/gooddays/doubleHours.ts'
import { SIX_CLASH, pairKey, BRANCH_INFO, type Branch, type Stem } from '../../core/ganzhi/index.ts'
import { meetPillar } from './flow.ts'
import type { ArtDay, DayCtx, SlotRating, TimeSlot } from '../../calendar/gooddays/types.ts'
import { gdWords } from '../../calendar/gooddays/wordSet.ts'
import type { GoodDaysWords } from '../../calendar/gooddays/words.types.ts'
import type { ChineseDayFacts } from './goodDaysWords.ts'
import type { DayRules } from './dayTaboos.ts'
import { yearClash } from './yearClash.ts'

const clashes = (a: Branch, b: Branch) => SIX_CLASH.has(pairKey(a, b))

/** What the hour is good for, agreeing with its rating: a lucky hour god never speaks for an hour the day or the chart rules out. */
export function hourUse(h: AlmanacHour, v: HourVerdict): Tr | undefined {
  if (v.clashDay) return CLASH_USE
  if (v.clashMyDay) return CLASH_YOU_USE
  if (v.clashMyYear && v.rating === 'poor') return CLASH_YEAR_USE
  if (v.clashMyYear && h.lucky && !v.nothing) return CLASH_YEAR_GOOD_USE
  if (v.rating === 'poor' && h.lucky) return v.against.length ? WARNED_USE : NOTHING_USE
  if (v.rating === 'fair' && v.nothing) return NOTHING_USE
  if (v.rating === 'fair') return h.lucky ? LUCKY_WEAK_USE : UNLUCKY_EASED_USE
  return godUse(h.god)
}

/** One hour rated by judgeHour (rateDay.ts), the same rating the day's best time is picked from. */
function rateHour(h: AlmanacHour, dayClash: Branch, purpose: Purpose, chart: FindOptions['chart'], w: GoodDaysWords['chinese'], semi: (xs: string[]) => string): { rating: SlotRating; note: string; use?: Tr } {
  const v = judgeHour(h, dayClash, purpose, chart)
  const el = BRANCH_INFO[h.branch].element
  const mine = (key: string) => chart!.pillars.find((p) => p.key === key)!.branch
  const notes: string[] = [w.pathHour(h.lucky, h.god)]
  if (v.clashDay) notes.push(w.clashDay)
  if (v.fits.length) notes.push(w.suits(v.fits))
  if (v.against.length) notes.push(w.avoid(v.against))
  else if (v.nothing) notes.push(w.nothing)
  if (v.clashMyDay) notes.push(w.clashMyDay(mine('day')))
  else {
    if (v.element !== null) notes.push(v.element ? w.elHelps(el) : w.elWeak(el))
    if (v.clashMyYear) notes.push(w.clashMyYear(mine('year')))
  }
  return { rating: v.rating, note: semi(notes), use: hourUse(h, v) }
}

function chineseSlots(a: Almanac, ctx: DayCtx, chart: FindOptions['chart'], words: GoodDaysWords): TimeSlot[] {
  return doubleHours(0).map((p) => {
    const late = p.part === 1
    const h = late ? a.lateHour : a.hours.find((x) => x.branch === p.branch)!
    const r = rateHour(h, late ? nextDayClash(a) : a.clashBranch, ctx.purpose, chart, words.chinese, words.semi)
    return { from: p.from, to: p.to, rating: r.rating, label: words.chinese.hourLabel(h.stem, h.branch, p.part), note: r.note, use: r.use }
  })
}

/** The almanac's verdict on the day as facts (the same checks rateDay in rateDay.ts makes), for languages that word it themselves. */
function dayFacts(a: Almanac, stem: Stem, branch: Branch, purpose: Purpose, chart: FindOptions['chart'], rules: DayRules): ChineseDayFacts {
  const f: ChineseDayFacts = {
    nothing: rules.nothing,
    onlyListed: rules.onlyListed,
    monthBreak: rules.monthBreak,
    wedding: rules.wedding,
    suits: purpose.terms.length ? purpose.terms.filter((t) => a.yi.includes(t)) : [],
    avoid: purpose.terms.length ? purpose.terms.filter((t) => a.ji.includes(t)) : [],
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
    for (const r of pf.relations) if (r.type === 'clash') notes.push({ kind: 'clash', with: r.with, zh: r.zh })
    const role = (t: string): Role => (/[正偏]财/.test(t) ? 'Wealth' : /[食伤]/.test(t) ? 'Output' : /[官杀]/.test(t) ? 'Influence' : /印/.test(t) ? 'Resource' : 'Companion')
    const helpers = purpose.helps?.length ? [pf.stemTenGod, pf.branchTenGod].filter((t) => purpose.helps!.includes(role(t))) : []
    f.person = {
      day: day.branch,
      year: year.branch,
      clashDay: clashes(branch, day.branch),
      clashYear: yearClash({ stem, branch }, year),
      yearPillar: `${year.stem}${year.branch}`,
      verdict: pf.verdict,
      notes,
      harmony: pf.relations.filter((r) => r.tone === 'harmony' && r.with.includes('day')).map((r) => ({ zh: r.zh, detail: r.detail })),
      helps: [...new Set(helpers.map(role))],
    }
  }
  return f
}

export function chineseDay(ctx: DayCtx): ArtDay {
  const words = gdWords(ctx.lang, ctx.plain)
  const w = words.chinese
  const { year, month, day } = ctx.date
  const l = Solar.fromYmd(year, month, day).getLunar()
  const a = almanacFor(year, month, day)
  const chart = ctx.person ? { pillars: ctx.person.pillars, strength: ctx.person.strength } : undefined
  const stem = l.getDayGan() as Stem
  const branch = l.getDayZhi() as Branch
  const r = rateDay(a, stem, branch, {
    purpose: ctx.purpose,
    from: ctx.date,
    days: 1,
    chart,
    daytimeOnly: ctx.daytimeOnly,
  })
  // The reasons bestHours (rateDay.ts) gives each hour, as facts.
  const why = (h: AlmanacHour) => {
    const el = BRANCH_INFO[h.branch].element
    return w.bestWhy({ lucky: h.lucky, god: h.god, fits: ctx.purpose.terms.filter((t) => h.yi.includes(t)), el: chart?.strength.favourable.includes(el) ? el : undefined })
  }
  const best = r.hours.length ? words.semi(r.hours.map((h) => w.best(h.hour.range, `${h.hour.stem}${h.hour.branch}`, why(h.hour)))) : undefined
  const facts = dayFacts(a, stem, branch, ctx.purpose, chart, r.rules)
  const own = w.day(facts)
  // The bans among the warnings (the day is then Avoid): "nothing is suitable", a 破 day, the almanac's
  // 忌 for this purpose, and the person's own 破日. Worded by the same words, from those facts alone.
  const banFacts: ChineseDayFacts = { ...facts, suits: [], onlyListed: null, wedding: null, yellow: true, officerGood: null, mansion: null, person: facts.person ? { ...facts.person, clashYear: facts.person.clashYear === 'animal' ? null : facts.person.clashYear, verdict: 'mixed', harmony: [], helps: [] } : undefined }
  const bans = r.score > -99 ? [] : (w.day(banFacts)?.warnings ?? r.warnings.filter((x) => /nothing is suitable|Month-breaking day|Almanac says avoid|your own 破日|clashes your birth year/.test(x)))
  // The finder leaves out days scoring under 1; here only a day it rules out, or a clearly poor one, is Avoid.
  const grade = r.grade === 'Avoid' && r.score > -2 ? 'Fair' : r.grade
  return {
    art: 'bazi',
    score: r.score,
    grade,
    // The plain screen words leave the day pillar out (it shows under the almanac details instead).
    reasons: [w.dayPillar(`${r.stem}${r.branch}`), ...(own ? own.reasons : r.reasons)].filter(Boolean),
    warnings: own ? own.warnings : r.warnings,
    ...(bans.length ? { bans } : {}),
    best,
    slots: chineseSlots(a, ctx, chart, words),
    slotsNote: w.slotsNote(!!chart),
    almanac: a,
  }
}
