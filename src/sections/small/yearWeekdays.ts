// The Thai year's four weekdays, วันธงชัย, อธิบดี, อุบาทว์ and โลกาวินาศ (ROADMAP J79), with the dates they
// hold for. The rule is the library's, checked against the royal New Year announcements
// (docs/world-2026/core/thai.md, part 2).
import { S } from '../../arts/thai/thai.ts'
import { eraStart } from '../../arts/thai/thaiDays.ts'
import { addDays, type YMD } from '../../core/time/date.ts'

export const YEAR_DAYS = ['thongchai', 'athibodi', 'ubat', 'lokawinat'] as const
export type YearDay = (typeof YEAR_DAYS)[number]
export const isGood = (k: YearDay) => k === 'thongchai' || k === 'athibodi'

export interface YearWeekdays {
  /** The Western year it starts in: 2026 for พ.ศ. 2569. */
  year: number
  /** 0 Sunday to 6 Saturday. */
  days: Record<YearDay, number>
  from: YMD
  /** The last day. */
  to: YMD
  /** Weekdays that are good and bad at once. */
  clash: number[]
}

export function yearWeekdays(year: number): YearWeekdays {
  const cs = year - 638
  const days = S.kalayok(cs)
  const bad: number[] = [days.ubat, days.lokawinat]
  return { year, days, from: eraStart(cs), to: addDays(eraStart(cs + 1), -1), clash: [...new Set([days.thongchai, days.athibodi].filter((x) => bad.includes(x)))] }
}

/** The year whose weekdays hold on a date. */
export const yearOn = (d: YMD): YearWeekdays => yearWeekdays(S.csOfDay(d) + 638)
