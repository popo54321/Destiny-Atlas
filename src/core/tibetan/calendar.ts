// The Tibetan calendar (ROADMAP J60): New Year, and the month, date and Moon place of every day, by
// Svante Janson's published formulas ("Tibetan calendar mathematics") with Edward Henning's daily moon
// step. The steps and their tests are in docs/world-2026/arts/tibetan/calculation.md, sections 2 and 16:
// they gave Henning's own lists for every day from 1899 to 2049. The Tibetan art, the Mongolian seat,
// the month grid and the festivals all count from here.
//
// Phugpa is the most widely used Tibetan calendar. Tsurphu, the Karma Kagyu school's, is only asked for a
// birth that falls between the two New Years.
import { dayNumber, fromDayNumber } from '../lunisolar/index.ts'
import { addDays, type YMD } from '../time/date.ts'

const M1 = 167025 / 5656
const S1 = 65 / 804
const A_DAY = 3781 / 105840
/** Each calendar's starting values. */
const START = {
  phugpa: { y0: 806, m0: 2015501 + 4783 / 5656, s0: 743 / 804, a0: 475 / 3528, beta: 123 },
  tsurphu: { y0: 1852, m0: 2397598 + 1197103 / 7635600, s0: 23 / 27135, a0: 1 / 49, beta: 187 },
  mongolian: { y0: 1747, m0: 2359237 + 2603 / 2828, s0: 397 / 402, a0: 1523 / 1764, beta: 172 },
} as const
export type TibetanCalendar = keyof typeof START

/** Checked against published calendars from the first of these years to the last. */
export const TIBETAN_RANGE = { from: 1900, to: 2049 } as const
export const inTibetanRange = (year: number): boolean => year >= TIBETAN_RANGE.from && year <= TIBETAN_RANGE.to

/** Julian day number of 1 January 1970. */
const JDN_1970 = 2440588
const mod = (a: number, b: number) => ((a % b) + b) % b
const jdnOf = (d: YMD) => dayNumber(d.year, d.month, d.day) + JDN_1970
const dateOf = (jdn: number): YMD => fromDayNumber(jdn - JDN_1970)

/** A value from a table that rises for `quarter` steps, falls again, then does the same below nought. */
function swing(table: readonly number[], v: number): number {
  const quarter = table.length - 1
  let x = mod(v, 4 * quarter)
  const sign = x >= 2 * quarter ? -1 : 1
  if (sign < 0) x -= 2 * quarter
  if (x > quarter) x = 2 * quarter - x
  const at = Math.floor(x)
  return sign * (table[at] + (x - at) * ((table[at + 1] ?? table[at]) - table[at]))
}

const sunSwing = (sun: number) => swing([0, 6, 10, 11], 12 * (sun - 1 / 4))
/** When a lunar day ends, as a Julian date. Lunar days are counted from the calendar's own start. */
function endOf(c: TibetanCalendar, t: number): number {
  const { m0, s0, a0 } = START[c]
  return t * (M1 / 30) + m0 + swing([0, 5, 10, 15, 19, 22, 24, 25], 28 * (t * A_DAY + a0)) / 60 - sunSwing((t * S1) / 30 + s0) / 60
}
const trueSun = (c: TibetanCalendar, t: number): number => {
  const sun = (t * S1) / 30 + START[c].s0
  return sun - sunSwing(sun) / 1620
}

/** The month's place in the count: the first of the two when the month is doubled. */
const monthNumber = (c: TibetanCalendar, year: number, month: number) => Math.floor((67 * (12 * (year - START[c].y0) + month - 1) - START[c].beta) / 65) + 1

/** The first day of a month, and so, for month 1, of the year. */
export const monthStart = (year: number, month: number, c: TibetanCalendar = 'phugpa'): YMD => dateOf(Math.floor(endOf(c, 30 * monthNumber(c, year, month))) + 1)
/** The Tibetan New Year, Losar; the Mongolian one, Tsagaan Sar, with 'mongolian'. */
export const newYear = (year: number, c: TibetanCalendar = 'phugpa'): YMD => monthStart(year, 1, c)
/** The full moon day of a month: its 15th. */
export const fullMoon = (year: number, month: number, c: TibetanCalendar = 'phugpa'): YMD => dateOf(Math.floor(endOf(c, 30 * monthNumber(c, year, month) + 15)))

/** The year a day belongs to, by New Year. Named by the Western year it begins in. */
export const yearOn = (d: YMD, c: TibetanCalendar = 'phugpa'): number => (jdnOf(d) >= jdnOf(newYear(d.year, c)) ? d.year : d.year - 1)

/** The year by the astrologers' earlier start, the 1st of the 11th month before. */
export function yearFromMonth11(d: YMD): number {
  const day = jdnOf(d)
  for (const y of [d.year + 1, d.year]) if (day >= jdnOf(monthStart(y - 1, 11))) return y
  return d.year - 1
}

/** The day a clock time belongs to: a Tibetan day begins at 5 in the morning all year. No time: the date as given. */
export const tibetanDate = (date: YMD, time: { hour: number } | null): YMD => (time && time.hour < 5 ? addDays(date, -1) : date)

export interface TibetanDay {
  year: number
  month: number
  /** The first of a doubled month. */
  leapMonth: boolean
  /** The date, 1 to 30. */
  day: number
  /** This number stands twice: 1 for the first of the two days, 2 for the second. */
  twice: 1 | 2 | null
  /** The number after this one is left out this month. */
  skipsNext: boolean
  /** The Moon's place in the calendar, 0 (Tha-kar, Aśvinī) to 26 (Nam-dru, Revatī). A calendar value, not where the Moon stands in the sky. */
  place: number
  /** The day's animal, 0 the Mouse. */
  animal: number
}

const kept = new Map<number, TibetanDay>()
/** A date of our calendar in the Tibetan one. */
export function tibetanDay(d: YMD): TibetanDay {
  const J = jdnOf(d)
  const hit = kept.get(J)
  if (hit) return hit
  const { y0, m0, beta } = START.phugpa
  let t = Math.floor(((J - m0) * 30) / M1) - 3
  while (Math.floor(endOf('phugpa', t)) < J) t++
  const end = endOf('phugpa', t)
  const n = Math.floor((t - 1) / 30)
  const day = t - 30 * n
  const q = 65 * n + beta
  const x = Math.ceil(q / 67)
  const month = mod(x - 1, 12) + 1
  const first = Math.floor(end) > J
  const second = !first && Math.floor(endOf('phugpa', t - 1)) === J - 2
  const back = first ? 1 / 27 : (end - J) / 27
  const out: TibetanDay = {
    year: (x - month) / 12 + y0,
    month,
    leapMonth: mod(q, 67) === 1 || mod(q, 67) === 2,
    day,
    twice: first ? 1 : second ? 2 : null,
    skipsNext: !first && Math.floor(endOf('phugpa', t + 1)) === J,
    // The tiny number keeps a value that sits on a boundary on its right side (8 October 2027).
    place: mod(Math.floor(27 * mod(trueSun('phugpa', t) + day / 30 - back, 1) + 1e-9), 27),
    animal: mod(J + 1, 12),
  }
  if (kept.size > 4000) kept.clear()
  kept.set(J, out)
  return out
}
