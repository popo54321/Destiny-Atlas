// Local midnight, sunrise and sunset of a calendar day at a place, its clock, and its planetary hours.
import { A } from '../../astro/ephemeris.ts'
import { localToUtc, zoneOffsetMinutes } from '../../chart/engine/time.ts'
import { addDays } from '../../core/time/date.ts'
import type { Place, YMD } from './types.ts'

const H = 3_600_000
export interface SunDay {
  midnight: number
  sunrise: number
  sunset: number
  nextSunrise: number
  /** False near the poles when the Sun didn't rise or set: 06:00 and 18:00 stand in. */
  seen: boolean
}

const cache = new Map<string, SunDay>()
export function sunDay(d: YMD, place: Place): SunDay {
  const key = `${place.latitude},${place.longitude},${place.timeZone},${d.year}-${d.month}-${d.day}`
  const hit = cache.get(key)
  if (hit) return hit
  const obs = new A.Observer(place.latitude, place.longitude, 0)
  const midnight = localToUtc({ ...d, hour: 0, minute: 0 }, place.timeZone)
  let seen = true
  const ev = (dir: 1 | -1, from: number, fallback: number) => {
    const at = A.SearchRiseSet(A.Body.Sun, obs, dir, new Date(from), 1.5)
    seen &&= !!at
    return at?.date.getTime() ?? fallback
  }
  const sunrise = ev(1, midnight, midnight + 6 * H)
  const sunset = ev(-1, sunrise, midnight + 18 * H)
  const nextSunrise = ev(1, sunset, midnight + 30 * H)
  const r = { midnight, sunrise, sunset, nextSunrise, seen }
  cache.set(key, r)
  return r
}

const MIN = 60_000
/** The clock of a calendar day at a place, in minutes after midnight, right on the days the clocks change too. */
export function dayClock(d: YMD, { timeZone }: Place) {
  const midnight = localToUtc({ ...d, hour: 0, minute: 0 }, timeZone)
  const next = localToUtc({ ...addDays(d, 1), hour: 0, minute: 0 }, timeZone)
  const steady = zoneOffsetMinutes(timeZone, midnight) === zoneOffsetMinutes(timeZone, next - MIN)
  const base = Date.UTC(d.year, d.month - 1, d.day)
  return {
    midnight,
    /** Midnight at the end of the day. */
    next,
    /** What the clock says at a moment: 0 before the day, 1440 after it. */
    minuteOf: (ms: number) => (ms <= midnight ? 0 : ms >= next ? 1440 : Math.floor(steady ? (ms - midnight) / MIN : (ms - base) / MIN + zoneOffsetMinutes(timeZone, ms))),
    /** The moment the clock says a minute of the day. */
    at: (minute: number) => (steady ? midnight + minute * MIN : localToUtc({ ...d, hour: 0, minute }, timeZone)),
  }
}

/** The planets in the order their hours follow each other. */
const HOUR_PLANETS = ['Sun', 'Venus', 'Mercury', 'Moon', 'Saturn', 'Jupiter', 'Mars'] as const
export type HourPlanet = (typeof HOUR_PLANETS)[number]
export interface PlanetHour {
  /** 1 to 12, of the daylight or of the night. */
  index: number
  night: boolean
  from: number
  to: number
  ruler: HourPlanet
}
/** The 24 planetary hours, the same in India and the West: twelve equal parts of the daylight, then twelve of the night. The first belongs to the weekday's own planet. */
export function planetHours({ sunrise, sunset, nextSunrise }: Pick<SunDay, 'sunrise' | 'sunset' | 'nextSunrise'>, weekday: number): PlanetHour[] {
  return Array.from({ length: 24 }, (_, i) => {
    const night = i >= 12
    const [a, b] = night ? [sunset, nextSunrise] : [sunrise, sunset]
    const len = (b - a) / 12
    const k = i % 12
    return { index: k + 1, night, from: a + k * len, to: a + (k + 1) * len, ruler: HOUR_PLANETS[(weekday * 24 + i) % 7] }
  })
}
