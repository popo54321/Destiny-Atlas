// The facts on the Chinese day page (J82, docs/world-2026/core/bazi.md, job 8), no words: the day's grade
// for everyone and for the person, whose years it clashes with, the stars that make it strong, the next
// season marker and the Thai calendar's own weekday of the year. Grade and hours come from the Good days
// rules for "any important matter", so the calendar and Good days never disagree.
import { getSolarTerms, type SolarTermMoment } from '../../core/almanac/solarTerms.ts'
import type { Almanac } from '../../core/almanac/almanac.ts'
import { SIX_CLASH, pairKey, type Branch, type Pillar } from '../../core/ganzhi/index.ts'
import { purposeById } from '../../calendar/purposes.ts'
import { S } from '../thai/thai.ts'
import { kalaClash } from '../thai/thaiDays.ts'
import { meetPillar, type FlowAssessment } from './flow.ts'
import type { SimplePillar } from './pillars.ts'
import { judgeHour, nextDayClash, rateDay } from './rateDay.ts'
import type { StrengthResult } from './strength.ts'
import { yearClash, type YearClash } from './yearClash.ts'

export type Personal = { pillars: SimplePillar[]; strength: StrengthResult }

const ANY = purposeById('any')!

/** Good for most, fair on the lucky or the plain side, or hard: Good days' own grade for any important matter. */
export type DayTone = 'good' | 'lucky' | 'plain' | 'hard'
export function dayTone(a: Almanac, day: Pillar): DayTone {
  const r = rateDay(a, day.stem, day.branch, { purpose: ANY, from: { year: 0, month: 0, day: 0 }, days: 1 })
  // Good days calls a day Avoid from -2 down (goodDays.ts).
  if (r.score <= -2) return 'hard'
  return r.grade === 'Good' || r.grade === 'Excellent' ? 'good' : a.yellowPath ? 'lucky' : 'plain'
}

export interface PersonDay {
  flow: FlowAssessment
  /** The day against the person's birth year, and against their birth day. */
  byYear: YearClash | null
  byDay: boolean
  /** How the day goes for them: never good on a day that clashes with either. */
  verdict: FlowAssessment['verdict']
}

export function personDay(day: Pillar, p: Personal): PersonDay {
  const flow = meetPillar(day.stem, day.branch, p.pillars, p.strength)
  const of = (k: SimplePillar['key']) => p.pillars.find((x) => x.key === k)
  const [year, own] = [of('year'), of('day')]
  const byYear = year ? yearClash(day, year) : null
  const byDay = !!own && SIX_CLASH.has(pairKey(day.branch, own.branch))
  return { flow, byYear, byDay, verdict: byYear || byDay ? 'challenging' : flow.verdict }
}

/** The twelve hours and the late 子 hour, rated as Good days rates them. */
export function dayHours(a: Almanac, p?: Personal) {
  return [...a.hours, a.lateHour].map((h) => {
    const late = h === a.lateHour
    return { hour: h, late, verdict: judgeHour(h, late ? nextDayClash(a) : (a.clashBranch as Branch), ANY, p) }
  })
}

/** 天德 and 月德 (a kind day), 天赦 (pardon) and 驛馬 (travel), as the almanac lists them. Nothing on a 破 day, which wins over all of them (協紀辨方書 卷10). */
export type DayStar = 'kind' | 'pardon' | 'travel'
export const STAR_TERM: Record<DayStar, string> = { kind: '天德 月德', pardon: '天赦', travel: '驛馬' }
export function dayStars(a: Almanac): DayStar[] {
  if (a.officer === '破') return []
  const has = (s: string) => a.goodSpirits.includes(s)
  return [...(has('天德') || has('月德') ? (['kind'] as const) : []), ...(has('天赦') ? (['pardon'] as const) : []), ...(has('驿马') ? (['travel'] as const) : [])]
}

/** The first season marker after the day. */
export function nextTerm(iso: string, utcOffset: number): SolarTermMoment {
  const year = Number(iso.slice(0, 4))
  const isoAt = (t: SolarTermMoment) => `${t.at.year}-${String(t.at.month).padStart(2, '0')}-${String(t.at.day).padStart(2, '0')}`
  return [...getSolarTerms(year, utcOffset), ...getSolarTerms(year + 1, utcOffset)].find((t) => isoAt(t) > iso)!
}

/** The Thai calendar's own word on the weekday this year (กาลโยค), which Thai-Chinese calendars print beside the Chinese signs. */
export function thaiSide(iso: string): { keys: { key: S.KalaKey; term: string }[]; good: boolean } | null {
  const [year, month, day] = iso.split('-').map(Number)
  try {
    const { kala } = S.thaiDayRules({ year, month, day })
    if (!kala.length) return null
    const bad = kalaClash(kala) || kala.some((k) => k === 'ubat' || k === 'lokawinat')
    return { keys: kala.map((key) => ({ key, term: S.KALA_TH[key] })), good: !bad }
  } catch {
    return null // outside the Thai calendar's range
  }
}
