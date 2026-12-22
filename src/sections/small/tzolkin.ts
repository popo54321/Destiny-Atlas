// The Maya day of a date (ROADMAP J44): a number from 1 to 13 with one of twenty day signs, which
// together come round every 260 days. The count is lined up with our calendar by the GMT
// correlation: 13.0.0.0.0 4 Ajaw 8 Kumk'u is Julian day 584283 (11 August 3114 BC), the one most
// scholars use and the one highland daykeepers in Guatemala still keep without a break.
import { dayNumber, fromDayNumber } from '../../core/lunisolar/index.ts'
import type { YMD } from '../../core/time/date.ts'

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
