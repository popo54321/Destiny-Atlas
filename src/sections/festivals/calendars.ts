// The calendars of the rest of the world that its festivals need (J101): the day each festival falls on,
// for a Gregorian year. The files in ./world/ call these. A calendar whose days are announced has a table
// of the days announced so far and gives nothing for the other years; its festival then says "about" when.
// calendars.test.ts holds each one against published dates.
import { getSolarTerms } from '../../core/almanac/solarTerms.ts'
import { EPOCH, SOLAR_YEAR, burmeseNewYear, leapWaso } from '../../core/burmese/calendar.ts'
import { dayNumber, fromDayNumber } from '../../core/lunisolar/index.ts'
import { fullMoon, newYear } from '../../core/tibetan/calendar.ts'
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

/** The Burmese years the festivals are given for (since AD 1950, the present rule). The calendar itself is core/burmese. */
const BURMESE_FROM = 1950

/** The Burmese New Year: the day before the old year's guest comes down, the days of water, and New Year's Day last. */
export function thingyan(year: number): { start: YMD; newYear: YMD } | null {
  if (year < BURMESE_FROM) return null
  return { start: fromJdn(Math.round(SOLAR_YEAR * (year - 638) + EPOCH - 2.169918982) - 1), newYear: burmeseNewYear(year - 638) }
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

/** The first day of the Tibetan year (the Phugpa calendar) or of the Mongolian one. The calendar itself is core/tibetan. */
export const lunarNewYear = (calendar: 'phugpa' | 'mongolian', year: number): YMD => newYear(year, calendar)

/** The full moon day of a month of the Phugpa calendar: its 15th. */
export const tibetanFullMoon = (year: number, month: number): YMD => fullMoon(year, month)

// ---------- Africa ----------

/** The first of Meskerem, the Ethiopian New Year: a leap day every four years, without exception. */
export function ethiopianNewYear(year: number): YMD {
  const y = year - 7
  return fromJdn(1724221 + 365 * (y - 1) + Math.floor(y / 4))
}
