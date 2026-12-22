// The calendars of the rest of the world that its festivals need (J101): the day each festival falls on,
// for a Gregorian year. The files in ./world/ call these. A calendar whose days are announced has a table
// of the days announced so far and gives nothing for the other years; its festival then says "about" when.
// calendars.test.ts holds each one against published dates.
import { getSolarTerms } from '../../core/almanac/solarTerms.ts'
import { dayNumber, fromDayNumber } from '../../core/lunisolar/index.ts'
import { addDays, type YMD } from '../../core/time/date.ts'
import type { Both } from '../content.types.ts'
import type { FestivalDate } from './dates.ts'

export type Rule = (year: number) => FestivalDate[]

const num = (d: YMD) => dayNumber(d.year, d.month, d.day)
/** A Julian day number as a day of our calendar. */
const fromJdn = (jdn: number): YMD => fromDayNumber(jdn - 2440588)
const mod = (a: number, b: number) => ((a % b) + b) % b

/** The same day, or run of days, every year. */
export const everyYear = (month: number, day: number, days = 1): Rule => (year) => {
  const start = { year, month, day }
  return [days > 1 ? { start, end: addDays(start, days - 1) } : { start }]
}

/** Days that each have a name of their own; `main` is the place of the one that counts. */
export const namedDays = (start: YMD, days: readonly Both[], main: number): FestivalDate => ({ start, end: addDays(start, days.length - 1), main: addDays(start, main), days })

/** The first of these weekdays (0 Sunday) on or after a day. */
export function weekdayFrom(d: YMD, weekday: number): YMD {
  return addDays(d, mod(weekday - new Date(Date.UTC(d.year, d.month - 1, d.day)).getUTCDay(), 7))
}

/** Every day in a year that is a whole number of `every` days from a known one. */
export const cycle = (known: YMD, every: number) => (year: number): YMD[] => {
  const from = num({ year, month: 1, day: 1 })
  const out: YMD[] = []
  for (let n = from + mod(num(known) - from, every); fromDayNumber(n).year === year; n += every) out.push(fromDayNumber(n))
  return out
}

/** The day a solstice or equinox falls on, by the clock so many hours east of London. */
export const sunDay = (year: number, which: '春分' | '夏至', offset: number): YMD => {
  const { at } = getSolarTerms(year, offset).find((t) => t.zh === which)!
  return { year: at.year, month: at.month, day: at.day }
}

/**
 * Nowruz in Iran: the day of the spring equinox by Iran's clock, or the day after when the Sun crosses
 * after noon. The other days of the Iranian year are counted from it: its first six months have 31 days.
 */
export function nowruz(year: number): YMD {
  const { at } = getSolarTerms(year, 3.5).find((t) => t.zh === '春分')!
  const day = { year: at.year, month: at.month, day: at.day }
  return at.hour >= 12 ? addDays(day, 1) : day
}

// ---------- Burma ----------

/** The Burmese solar year in days, and the Julian date its count begins (Yan Naing Aye's algorithm). */
const SOLAR_YEAR = 1577917828 / 4320000
const LUNAR_MONTH = 1577917828 / 53433336
const EPOCH = 1954168.050623
/** The Burmese years this covers, all of the present rule (since 1312, AD 1950). */
const BURMESE_FROM = 1950

/** The Burmese New Year: the day before the old year's guest comes down, the days of water, and New Year's Day last. */
export function thingyan(year: number): { start: YMD; newYear: YMD } | null {
  if (year < BURMESE_FROM) return null
  const leaves = SOLAR_YEAR * (year - 638) + EPOCH
  return { start: fromJdn(Math.round(leaves - 2.169918982) - 1), newYear: fromJdn(Math.round(leaves) + 1) }
}

/** The Julian day of the full moon of Waso in a Burmese leap year, or null for a common one. */
function leapWaso(my: number): number | null {
  const part = SOLAR_YEAR / 12 - LUNAR_MONTH
  let excess = (SOLAR_YEAR * (my + 3739)) % LUNAR_MONTH
  if (excess < part * 4) excess += LUNAR_MONTH
  // Two years the calendar board set by hand.
  const leap = my === 1344 || (my !== 1345 && excess >= LUNAR_MONTH - part * 8)
  return leap ? Math.round(SOLAR_YEAR * my + EPOCH - excess + 4.5 * LUNAR_MONTH - 0.5) + (my === 1377 ? 1 : 0) : null
}

/** The full moon of Thadingyut, 89 days after the full moon of Waso. */
export function thadingyut(year: number): YMD | null {
  if (year < BURMESE_FROM + 4) return null
  for (let back = 0; back < 4; back++) {
    const waso = leapWaso(year - 638 - back)
    if (waso !== null) return fromJdn(waso + 354 * back + 89)
  }
  return null
}

// ---------- Tibet and Mongolia ----------

const M1 = 167025 / 5656
const S1 = 65 / 804
const A1 = 253 / 3528
/** Janson, "Tibetan calendar mathematics": the starting values of each calendar. */
const TIBETAN = {
  phugpa: { y0: 806, m0: 2015501 + 4783 / 5656, s0: 743 / 804, a0: 475 / 3528, beta: 123 },
  mongolian: { y0: 1747, m0: 2359237 + 2603 / 2828, s0: 397 / 402, a0: 1523 / 1764, beta: 172 },
} as const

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

/** The day a lunar day of a month ends on, counted from day 0, the last day of the month before. The first month of that number, when there are two. */
function tibetanDay(calendar: keyof typeof TIBETAN, year: number, month: number, day: number): number {
  const { y0, m0, s0, a0, beta } = TIBETAN[calendar]
  const n = Math.floor((67 * (12 * (year - y0) + month - 1) - beta) / 65) + 1
  const [k, d] = day === 0 ? [n - 1, 30] : [n, day]
  const moon = swing([0, 5, 10, 15, 19, 22, 24, 25], 28 * (k * A1 + d / 28 + a0))
  const sun = swing([0, 6, 10, 11], 12 * ((k + d / 30) * S1 + s0 - 1 / 4))
  return Math.floor((k + d / 30) * M1 + m0 + moon / 60 - sun / 60)
}

/** The first day of the Tibetan year (the Phugpa calendar) or of the Mongolian one. */
export const lunarNewYear = (calendar: keyof typeof TIBETAN, year: number): YMD => fromJdn(tibetanDay(calendar, year, 1, 0) + 1)

/** The full moon day of a month of the Phugpa calendar: its 15th. */
export const tibetanFullMoon = (year: number, month: number): YMD => fromJdn(tibetanDay('phugpa', year, month, 15))

// ---------- Africa ----------

/** The first of Meskerem, the Ethiopian New Year: a leap day every four years, without exception. */
export function ethiopianNewYear(year: number): YMD {
  const y = year - 7
  return fromJdn(1724221 + 365 * (y - 1) + Math.floor(y / 4))
}
