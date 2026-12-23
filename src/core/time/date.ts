// Calendar dates and fixed-offset clock sums shared across the app.
// No imports, so the plain-Node calendar script (scripts/calendar.ts) can load it.

/** A calendar date: month 1 to 12, day 1 to 31. */
export type YMD = { year: number; month: number; day: number }

export const HOUR_MS = 3_600_000

export const pad2 = (n: number) => String(n).padStart(2, '0')

/** A month of a year: month 1 to 12. */
export type YearMonth = Omit<YMD, 'day'>

/** The month `by` months after `ym` (before it when `by` is negative). */
export const shiftMonth = (ym: YearMonth, by: number): YearMonth => {
  const k = ym.year * 12 + ym.month - 1 + by
  return { year: Math.floor(k / 12), month: (k % 12) + 1 }
}

/** A date as one number that sorts by time: 20261205. */
export const ymdNumber = (d: YMD): number => d.year * 10000 + d.month * 100 + d.day

/** The date in "2026-12-05"; not numbers when the text is no date. */
export const ymdOf = (iso: string): YMD => {
  const [year, month, day] = iso.split('-').map(Number)
  return { year, month, day }
}

/** "2026-12-05". The year is not padded. */
export const isoOf = (d: YMD) => `${d.year}-${pad2(d.month)}-${pad2(d.day)}`

/** Midnight UTC of a date plus some days. setUTCFullYear keeps years 0 to 99 as they are, where Date.UTC would add 1900. */
const utcDate = (year: number, monthIndex: number, day: number): Date => {
  const t = new Date(0)
  t.setUTCFullYear(year, monthIndex, day)
  return t
}

/** The weekday of a date: 0 Sunday to 6 Saturday, as Date.getDay() counts. */
export const weekdayOf = (d: YMD): number => utcDate(d.year, d.month - 1, d.day).getUTCDay()

/** Days in a month (month 1 to 12). */
export const daysInMonth = (year: number, month: number): number => utcDate(year, month, 0).getUTCDate()

/** The date some days later (or earlier, for a negative count). */
export const addDays = (d: YMD, n: number): YMD => {
  const t = utcDate(d.year, d.month - 1, d.day + n)
  return { year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate() }
}

/**
 * A moment moved to a fixed UTC offset, to read with the getUTC… methods: +7 for Thai dates,
 * +8 for Chinese almanac dates, +9 for Japanese ones.
 */
export const dateAtOffset = (ms: number, hours: number): Date => new Date(ms + hours * HOUR_MS)

/** The remainder that is never below nought, for counts that go round: mod(-1, 12) is 11. */
export const mod = (a: number, b: number): number => ((a % b) + b) % b

/** "07:05" from minutes after midnight. No wrap past 24 hours and no rounding. */
export const hhmm = (minutes: number) => `${pad2(Math.floor(minutes / 60))}:${pad2(minutes % 60)}`
