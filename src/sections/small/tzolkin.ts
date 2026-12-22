// The Maya day of a date (ROADMAP J44): a number from 1 to 13 with one of twenty day signs, which
// together come round every 260 days. The count is lined up with our calendar by the GMT
// correlation: 13.0.0.0.0 4 Ajaw 8 Kumk'u is Julian day 584283 (11 August 3114 BC), the one most
// scholars use and the one highland daykeepers in Guatemala still keep without a break.
import { dayNumber, fromDayNumber } from '../../core/lunisolar/index.ts'
import type { YMD } from '../../core/time/date.ts'
import { localToUtc } from '../../chart/engine/time.ts'
import type { ChartInput } from '../../chart/engine/chart.ts'
import { sunTimes } from '../../astro/ephemeris.ts'

/** The Julian day of 4 Ajaw, the first day of the present count. */
export const GMT = 584283
/** The Julian day of 1 January 1970, day 0 of `dayNumber`. */
const JD_1970 = 2440588
const mod = (n: number, m: number) => ((n % m) + m) % m

export interface MayaDay {
  /** 1 to 13. */
  number: number
  /** 0 Imox (Imix) to 19 Ajpu (Ajaw), as in DAY_SIGNS. */
  sign: number
}
export function mayaDay(d: YMD): MayaDay {
  const since = dayNumber(d.year, d.month, d.day) + JD_1970 - GMT
  return { number: mod(since + 3, 13) + 1, sign: mod(since + 19, 20) }
}

/** The same number and sign: the day itself has come round, which `nextMayaDay` never says. */
export const sameMayaDay = (a: MayaDay, b: MayaDay): boolean => a.number === b.number && a.sign === b.sign

/** The first day after `from` that has a given number and sign. */
export function nextMayaDay(day: MayaDay, from: YMD): YMD {
  const start = dayNumber(from.year, from.month, from.day)
  for (let k = 1; k <= 260; k++) {
    const d = fromDayNumber(start + k)
    if (sameMayaDay(mayaDay(d), day)) return d
  }
  throw new Error('every pair of number and sign comes round within 260 days')
}

/** Wajxaqib' B'atz', 8 B'atz': the start of a new round of the 260 days in the K'iche' highlands. */
export const EIGHT_BATZ: MayaDay = { number: 8, sign: 10 }

/** The first day from `from` on, that day included, which passes a test. */
export function firstDay(from: YMD, ok: (m: MayaDay, d: YMD) => boolean): YMD {
  const start = dayNumber(from.year, from.month, from.day)
  for (let k = 0; k <= 400; k++) {
    const d = fromDayNumber(start + k)
    if (ok(mayaDay(d), d)) return d
  }
  throw new Error('no such day within a year')
}

/** So many days later. */
export const daysOn = (d: YMD, n: number): YMD => fromDayNumber(dayNumber(d.year, d.month, d.day) + n)

export interface MayaYear {
  start: YMD
  /** The last day, 364 days after the first. */
  end: YMD
  /** The number and name of the first day, which the year is called after: only Kej, E, No'j or Iq'. */
  first: MayaDay
  /** 0 on the first day; 360 to 364 are the five quiet days. */
  day: number
}
/**
 * The 365-day year of the K'iche' and several other highland peoples. It has no leap day, so its start
 * slips back a day about every four years. Published starts: 2 March 1977 (4 Iq'), 21 February 2015 (3 E).
 */
export function mayaYear(d: YMD): MayaYear {
  const n = dayNumber(d.year, d.month, d.day)
  const day = mod(n + JD_1970 - GMT + 23, 365)
  const start = fromDayNumber(n - day)
  return { start, end: fromDayNumber(n - day + 364), first: mayaDay(start), day }
}

/**
 * Born between sunset and midnight, when communities that begin the day at nightfall already count the
 * next one. With no coordinates, or a sun that doesn't set that day, 18:00 stands for sunset.
 */
export function bornAfterDark({ date, time, timeZone, latitude, longitude }: Pick<ChartInput, 'date' | 'time' | 'timeZone' | 'latitude' | 'longitude'>): boolean {
  if (!time || time.hour < 12) return false
  const noon = new Date(localToUtc({ ...date, hour: 12, minute: 0 }, timeZone))
  const set = latitude === undefined || longitude === undefined ? null : sunTimes(noon, latitude, longitude).set
  return set ? localToUtc({ ...date, ...time }, timeZone) >= set.getTime() : time.hour >= 18
}
