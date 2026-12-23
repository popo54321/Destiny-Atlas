// Bazi's Good days scorer, Chinese 擇日: the almanac finder (rateDay.ts) plus the Bazi chart, shaped as an ArtDay,
// with the day broken into its twelve double hours (時辰), each rated by its hour god
// (黃道 / 黑道), the almanac's hour lists and, with a chart, clashes and useful elements.
import { CLASH_USE, CLASH_YEAR_GOOD_USE, CLASH_YEAR_USE, CLASH_YOU_USE, LUCKY_WEAK_USE, NOTHING_USE, UNLUCKY_EASED_USE, WARNED_USE, godUse } from '../../calendar/gooddays/hourUse.ts'
import type { Tr } from '../../i18n/lang.ts'
import { Solar } from 'lunar-typescript'
import { almanacFor, type Almanac, type AlmanacHour } from '../../core/almanac/almanac.ts'
import { judgeHour, nextDayClash, rateDay, type Personal, type HourVerdict } from './rateDay.ts'
import type { Purpose } from '../../calendar/purposes.ts'
import { doubleHours } from '../../calendar/gooddays/doubleHours.ts'
import { BRANCH_INFO, type Branch, type Stem } from '../../core/ganzhi/index.ts'
import type { ArtDay, DayCtx, SlotRating, TimeSlot } from '../../calendar/gooddays/types.ts'
import { gdWords } from '../../calendar/gooddays/wordSet.ts'
import type { GoodDaysWords } from '../../calendar/gooddays/words.types.ts'
import type { ChineseDayFacts } from './goodDaysWords.ts'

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
function rateHour(h: AlmanacHour, dayClash: Branch, purpose: Purpose, chart: Personal | undefined, w: GoodDaysWords['chinese'], semi: (xs: string[]) => string): { rating: SlotRating; note: string; use?: Tr } {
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

function chineseSlots(a: Almanac, ctx: DayCtx, chart: Personal | undefined, words: GoodDaysWords): TimeSlot[] {
  return doubleHours(0).map((p) => {
    const late = p.part === 1
    const h = late ? a.lateHour : a.hours.find((x) => x.branch === p.branch)!
    const r = rateHour(h, late ? nextDayClash(a) : a.clashBranch, ctx.purpose, chart, words.chinese, words.semi)
    return { from: p.from, to: p.to, rating: r.rating, label: words.chinese.hourLabel(h.stem, h.branch, p.part), note: r.note, use: r.use }
  })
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
    chart,
    daytimeOnly: ctx.daytimeOnly,
  })
  const why = (h: AlmanacHour) => {
    const el = BRANCH_INFO[h.branch].element
    return w.bestWhy({ lucky: h.lucky, god: h.god, fits: ctx.purpose.terms.filter((t) => h.yi.includes(t)), el: chart?.strength.favourable.includes(el) ? el : undefined })
  }
  const best = r.hours.length ? words.semi(r.hours.map((h) => w.best(h.range, `${h.stem}${h.branch}`, why(h)))) : undefined
  const { facts } = r
  const { reasons, warnings } = w.day(facts)
  // The bans among the warnings (the day is then Avoid): "nothing is suitable", a 破 day, the almanac's
  // 忌 for this purpose, and the person's own 破日. Worded by the same words, from those facts alone.
  const banFacts: ChineseDayFacts = { ...facts, suits: [], onlyListed: null, wedding: null, yellow: true, officerGood: null, mansion: null, person: facts.person ? { ...facts.person, clashYear: facts.person.clashYear === 'animal' ? null : facts.person.clashYear, verdict: 'mixed', harmony: [], helps: [] } : undefined }
  const bans = r.score > -99 ? [] : w.day(banFacts).warnings
  // The finder leaves out days scoring under 1; here only a day it rules out, or a clearly poor one, is Avoid.
  const grade = r.grade === 'Avoid' && r.score > -2 ? 'Fair' : r.grade
  return {
    art: 'bazi',
    score: r.score,
    grade,
    // The plain screen words leave the day pillar out (it shows under the almanac details instead).
    reasons: [w.dayPillar(facts.pillar), ...reasons].filter(Boolean),
    warnings,
    ...(bans.length ? { bans } : {}),
    best,
    slots: chineseSlots(a, ctx, chart, words),
    slotsNote: w.slotsNote(!!chart),
    almanac: a,
  }
}
