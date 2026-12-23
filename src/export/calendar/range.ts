// Date ranges for the calendar export: presets, a custom from/to, and the days in between.
import { SHORT_DAYS_EN } from '../../i18n/dates.ts'
import { dayNumber, fromDayNumber } from '../../core/lunisolar/index.ts'
import { addDays, daysInMonth, isoOf, shiftMonth, weekdayOf, type YMD, type YearMonth } from '../../core/time/index.ts'

export interface DayRef extends YMD {
  iso: string
  /** 0 Sunday … 6 Saturday. */
  weekday: number
}

/** Longest range the export allows, in years. */
export const MAX_YEARS = 10

export const WEEKDAY = SHORT_DAYS_EN
/** A day as the export writes it: "2026-12-23 Wed". */
export const dayLabel = (d: DayRef) => `${d.iso} ${WEEKDAY[d.weekday]}`
const dayNum = (d: YMD) => dayNumber(d.year, d.month, d.day)

export function parseIso(s: string): YMD | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s.trim())
  if (!m) return null
  const d = { year: Number(m[1]), month: Number(m[2]), day: Number(m[3]) }
  return isoOf(fromDayNumber(dayNum(d))) === s.trim() ? d : null
}

/** True when the range runs past MAX_YEARS years from its start (10 years from 14 Dec 2026 ends on 13 Dec 2036). */
export const tooLong = (from: YMD, to: YMD) => dayNum(to) > dayNum(addDays(addMonths(from, MAX_YEARS * 12), -1))

/** Days from `from` to `to`, both included (0 or less when `to` is before `from`). */
export const spanDays = (from: YMD, to: YMD) => dayNum(to) - dayNum(from) + 1

export function daysBetween(from: YMD, to: YMD): DayRef[] {
  const out: DayRef[] = []
  for (let n = dayNum(from); n <= dayNum(to); n++) {
    const d = fromDayNumber(n)
    out.push({ ...d, iso: isoOf(d), weekday: weekdayOf(d) })
  }
  return out
}

/** The calendar months (year, month) that a range touches, in order. */
export function monthsOf(from: YMD, to: YMD): YearMonth[] {
  const count = (to.year - from.year) * 12 + to.month - from.month + 1
  return Array.from({ length: Math.max(count, 0) }, (_, k) => shiftMonth(from, k))
}

export type PresetId = 'today' | 'week' | 'month' | 'next30' | 'next3m' | 'year' | 'next12m'

export const PRESETS: { id: PresetId; label: string }[] = [
  { id: 'today', label: 'Today' },
  { id: 'week', label: 'This week' },
  { id: 'month', label: 'This month' },
  { id: 'next30', label: 'Next 30 days' },
  { id: 'next3m', label: 'Next 3 months' },
  { id: 'year', label: 'This year' },
  { id: 'next12m', label: 'Next 12 months' },
]

/** The range of a preset, counted from `today`. Weeks run Sunday to Saturday, as on the calendars. */
export function presetRange(id: PresetId, today: YMD): { from: YMD; to: YMD } {
  switch (id) {
    case 'today':
      return { from: today, to: today }
    case 'week': {
      const from = addDays(today, -weekdayOf(today))
      return { from, to: addDays(from, 6) }
    }
    case 'month':
      return { from: { ...today, day: 1 }, to: { ...today, day: daysInMonth(today.year, today.month) } }
    case 'next30':
      return { from: today, to: addDays(today, 29) }
    case 'next3m':
      return { from: today, to: addDays(addMonths(today, 3), -1) }
    case 'year':
      return { from: { year: today.year, month: 1, day: 1 }, to: { year: today.year, month: 12, day: 31 } }
    case 'next12m':
      return { from: today, to: addDays(addMonths(today, 12), -1) }
  }
}

/** The same day some months later (the last day of the month when it has fewer days). */
function addMonths(d: YMD, n: number): YMD {
  const { year, month } = shiftMonth(d, n)
  return { year, month, day: Math.min(d.day, daysInMonth(year, month)) }
}
