// The old European moon arts (ROADMAP J62, docs/world-2026/arts/moonbook/): the day of the moon a date
// falls on, the moon day of a birth, the moon's phase at birth, Hesiod's days and the 24 unlucky dates.
//
// The day of the moon comes from Europe's printed moon table in its form of 1582, which is the medieval
// way of counting put right for today's calendar. The sum follows H. Fukś (2026, arXiv 2601.00474). It
// can be a day or two from the Moon in the sky and is usually behind the Thai and Chinese dates, so
// no other page may use it.
import { moonPhase, sunTimes } from '../../astro/ephemeris.ts'
import { localToUtc } from '../../chart/engine/time.ts'
import { addDays, HOUR_MS, type YMD } from '../../core/time/date.ts'

const BEFORE = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334]
const mod = (a: number, n: number) => ((a % n) + n) % n
const golden = (year: number) => mod(year, 19) + 1

/** How old the moon is on 1 January, less one. */
function epact(year: number): number {
  const c = Math.floor(year / 100) + 1
  return mod(11 * golden(year) - Math.floor((3 * c) / 4) + Math.floor((8 * c + 5) / 25) + 27, 30)
}
const count = (x: number) => ((x + Math.floor(x / 59)) % 30) + 1

/** The day of the moon, 1 to 30, for the daytime of a date from 1583 on. A month has 29 or 30 of them. */
export function moonDay({ year, month, day }: YMD): number {
  const e = epact(year)
  // 29 February keeps the number of the 28th.
  const n = month === 2 && day === 29 ? 58 : BEFORE[month - 1] + day - 1
  let age = e < 25 || (e === 25 && golden(year) >= 12) ? count(e + n) : count(e + n + 29) + (n + e < 30 ? 1 : 0)
  // The year's end: where the table jumps, January still belongs to the old year's moon. A year whose
  // epact is 0 takes no such correction (docs/.../sources.md, part 7: 1710 to 1881).
  const jump = mod(e - epact(year - 1), 30) - 11
  if (jump !== 0 && !(e === 0 && jump === 1) && month === 1 && day <= 30 - e) {
    age -= jump
    if (age <= 0) age += 30
  }
  return age
}

/** What the sums need to know about a birth; `chart.input` has it. */
export interface MoonBirth {
  date: YMD
  time: { hour: number; minute: number } | null
  timeZone: string
  latitude?: number
  longitude?: number
}

/** The sunset of a date at the birth place. With no place, or no sunset within 18 hours of noon, 18:00 by the clock. */
function sunset(b: MoonBirth, date: YMD): number {
  if (b.latitude !== undefined && b.longitude !== undefined) {
    const noon = Date.UTC(date.year, date.month - 1, date.day, 12) - (b.longitude / 15) * HOUR_MS
    const set = sunTimes(new Date(noon), b.latitude, b.longitude).set?.getTime()
    if (set !== undefined && set - noon <= 18 * HOUR_MS) return set
  }
  return localToUtc({ ...date, hour: 18, minute: 0 }, b.timeZone)
}

const NEAR_SUNSET = HOUR_MS / 4

/**
 * The day of the moon someone was born on. The number changes at sunset, not at midnight. `other` is
 * the number next to it when the birth time is unknown, or within 15 minutes of sunset; `otherIsLater`
 * says on which side of the sunset it lies.
 */
export function birthMoonDay(b: MoonBirth): { day: number; other: number | null; otherIsLater: boolean; afterSunset: boolean } {
  const on = (n: number) => moonDay(addDays(b.date, n))
  if (!b.time) return { day: on(0), other: on(1), otherIsLater: true, afterSunset: false }
  const at = localToUtc({ ...b.date, ...b.time }, b.timeZone)
  const [last, own] = [sunset(b, addDays(b.date, -1)), sunset(b, b.date)]
  // Far north the sun can set after midnight, so a birth just after midnight may belong to the day before.
  const n = at < last ? -1 : at < own ? 0 : 1
  const edge = Math.abs(at - last) < Math.abs(at - own) ? last : own
  const otherIsLater = at < edge
  return { day: on(n), other: Math.abs(at - edge) <= NEAR_SUNSET ? on(otherIsLater ? n + 1 : n - 1) : null, otherIsLater, afterSunset: n === 1 }
}

export type BirthPhase = 'growing' | 'full' | 'shrinking'

/** Full is about two days, as people see it. The sky's own new moon parts shrinking from growing. */
export const phaseOf = (angle: number): BirthPhase => {
  const a = mod(angle, 360)
  return a < 168 ? 'growing' : a < 192 ? 'full' : 'shrinking'
}

/** The Moon turns about 3 degrees in six hours. */
const NEAR_CHANGE = 3

/** The moon's phase at a birth: two of them when it changed within six hours, or on that day if the time is unknown. The likelier one is first. */
export function birthPhases(b: MoonBirth): BirthPhase[] {
  const angle = (ms: number) => moonPhase(new Date(ms)).angle
  if (b.time) {
    const a = angle(localToUtc({ ...b.date, ...b.time }, b.timeZone))
    return [...new Set([phaseOf(a), phaseOf(a - NEAR_CHANGE), phaseOf(a + NEAR_CHANGE)])]
  }
  const midnight = (d: YMD) => localToUtc({ ...d, hour: 0, minute: 0 }, b.timeZone)
  return [...new Set([phaseOf(angle(midnight(b.date))), phaseOf(angle(midnight(addDays(b.date, 1))))])]
}

/** Hesiod's name for a day: the last day of the month is his "thirtieth", even in a month of 29. */
export function hesiodDay(date: YMD): number {
  const d = moonDay(date)
  return d === 29 && moonDay(addDays(date, 1)) === 1 ? 30 : d
}

/**
 * The 24 dates of the medieval lists, two a month, January first (L. S. Chardonnens). December's 12
 * and 15 are the commoner pair; some lists have 7 and 22. They stay on the same day and month in
 * today's calendar, and 26 February stands in leap years too.
 */
export const UNLUCKY_DATES: readonly (readonly [number, number])[] = [
  [1, 25],
  [4, 26],
  [1, 28],
  [10, 20],
  [3, 25],
  [10, 16],
  [13, 22],
  [1, 30],
  [3, 21],
  [3, 22],
  [5, 28],
  [12, 15],
]
export const isUnluckyDate = (d: YMD): boolean => UNLUCKY_DATES[d.month - 1].includes(d.day)
