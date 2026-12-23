// The Burmese calendar (ROADMAP J59): the year, New Year's Day, and the month and day of a date. By Yan
// Naing Aye's algorithm (docs/world-2026/arts/mahabote/calculation.md, sections 2 to 7), checked there
// against a table printed in 1909, the full-moon holidays of 2020 to 2025 and the government's list for
// 2027. Mahabote, the month grid and the Burmese festivals all count from here.
//
// A board in Burma decides the real calendar, so months after CONFIRMED_TO are what the rule expects.
// Each November, compare the new holiday list with calendar.test.ts and add a correction if it differs.
import { dayNumber, fromDayNumber } from '../lunisolar/index.ts'
import type { YMD } from '../time/date.ts'

/** The solar year and the lunar month in days, and the Julian date (Burma's clock) year 0 began. */
export const SOLAR_YEAR = 1577917828 / 4320000
const LUNAR_MONTH = 1577917828 / 53433336
export const EPOCH = 1954168.050623
/** Julian day number of 1 January 1970. */
const JDN_1970 = 2440588
/** The last Western year whose Burmese holidays have been announced. */
export const CONFIRMED_TO = 2027

const mod = (a: number, b: number) => ((a % b) + b) % b
const jdnOf = (d: YMD) => dayNumber(d.year, d.month, d.day) + JDN_1970
const dateOf = (jdn: number): YMD => fromDayNumber(jdn - JDN_1970)

/** When year `my` begins, to the minute: a Julian date on Burma's clock. */
const atat = (my: number) => SOLAR_YEAR * my + EPOCH
/** The same as a moment in UTC milliseconds; Burma is 6 hours 30 minutes ahead. */
export const yearTurns = (my: number): number => Math.round((atat(my) - 6.5 / 24 - 2440587.5) * 86_400_000)
/** The last day of the festival, on which the year turns part of the way through. */
export const festivalLastDay = (my: number): YMD => dateOf(Math.round(atat(my)))
/** New Year's Day: the day after. */
export const burmeseNewYear = (my: number): YMD => dateOf(Math.round(atat(my)) + 1)

/** The Burmese year a date belongs to: it changes at midnight on New Year's Day. */
export function burmeseYear(d: YMD): number {
  const my = d.year - 638
  return jdnOf(d) < Math.round(atat(my)) + 1 ? my - 1 : my
}

/** The Julian day of the full moon of Waso in a leap year (Second Waso), or null for a common one. */
const wasoKept = new Map<number, number | null>()
export function leapWaso(my: number): number | null {
  const kept = wasoKept.get(my)
  if (kept !== undefined) return kept
  const late = my >= 1312
  const months = late ? 8 : 4
  const part = SOLAR_YEAR / 12 - LUNAR_MONTH
  let excess = (SOLAR_YEAR * (my + 3739)) % LUNAR_MONTH
  if (excess < (12 - months) * part) excess += LUNAR_MONTH
  // Years the calendar board set by hand.
  const leap = my === 1263 || my === 1344 || (my !== 1264 && my !== 1345 && excess >= LUNAR_MONTH - months * part)
  const by = my === 1234 || my === 1377 ? 1 : my === 1261 ? -1 : 0
  const at = leap ? Math.round(SOLAR_YEAR * my + EPOCH - excess + 4.5 * LUNAR_MONTH + (late ? -0.5 : -1)) + by : null
  wasoKept.set(my, at)
  return at
}

const leapBefore = (my: number): number => {
  let p = my - 1
  while (leapWaso(p) === null) p--
  return p
}

/** The Julian day of the 1st of Tagu, and the year's kind: an extra month, and one more day in Nayon. */
function yearFrame(my: number): { first: number; leap: boolean; long: boolean } {
  const p = leapBefore(my)
  const full = leapWaso(p)!
  const own = leapWaso(my)
  return { first: full + 354 * (my - p) - 102, leap: own !== null, long: own !== null && mod(own - full, 354) === 31 }
}

/** The months in their order; both Wasos of a leap year are month 4. */
export type BurmeseMonth = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12

export interface BurmeseDate {
  year: number
  month: BurmeseMonth
  /** The first of a leap year's two Wasos. */
  firstWaso: boolean
  /** The day of the whole month, 1 to 30; 15 is the full moon. */
  day: number
  length: number
  /** The day as it is said: waxing 1 to 15, then waning 1 to 14 or 15. */
  waxing: boolean
  half: number
}

/** A date in the Burmese calendar. The method covers Burmese years from 1217 (AD 1855). */
export function burmeseDate(d: YMD): BurmeseDate {
  const year = burmeseYear(d)
  const { first, leap, long } = yearFrame(year)
  let n = jdnOf(d) - first
  const months: [BurmeseMonth, number, boolean?][] = [[1, 29], [2, 30], [3, long ? 30 : 29]]
  if (leap) months.push([4, 30, true])
  for (let m = 4; m <= 12; m++) months.push([m as BurmeseMonth, m % 2 ? 29 : 30])
  // The days left before New Year's Day still belong to the old year: late Tagu, then late Kason.
  months.push([1, 29], [2, 30])
  for (const [month, length, firstWaso = false] of months) {
    if (n < length) return { year, month, firstWaso, day: n + 1, length, waxing: n < 15, half: n < 15 ? n + 1 : n - 14 }
    n -= length
  }
  throw new Error('outside the Burmese calendar')
}

/** Buddhist Lent, the monks' rains retreat: from the day after the full moon of Waso to the full moon of Thadingyut. */
export const inLent = (b: BurmeseDate): boolean =>
  (b.month === 4 && !b.firstWaso && b.day > 15) || b.month === 5 || b.month === 6 || (b.month === 7 && b.day <= 15)

/**
 * The Burmese birth day, 0 Sunday to 7 Saturday with Wednesday in two: 3 until noon and 4 from noon.
 * Both when it was a Wednesday and the time isn't known. Thailand splits Wednesday at 18:00, so its
 * birth days are never read from here, nor these from there.
 */
export function burmeseBirthDays(birth: YMD, time: { hour: number } | null): number[] {
  const d = new Date(Date.UTC(birth.year, birth.month - 1, birth.day)).getUTCDay()
  if (d !== 3) return [d < 3 ? d : d + 1]
  return time ? [time.hour < 12 ? 3 : 4] : [3, 4]
}
