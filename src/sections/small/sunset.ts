// Sunset, for the arts whose day or month turns on it.
import { sunTimes } from '../../astro/ephemeris.ts'
import { localToUtc, meanSolarOffsetMinutes, zoneOffsetMinutes } from '../../chart/engine/time.ts'
import { HOUR_MS, type YMD } from '../../core/time/date.ts'

/** The sunset of a date at a place. With no place, or no sunset within 18 hours of noon, 18:00 by the clock. */
export function sunset(place: { timeZone: string; latitude?: number; longitude?: number }, date: YMD): number {
  if (place.latitude !== undefined && place.longitude !== undefined) {
    const utcNoon = Date.UTC(date.year, date.month - 1, date.day, 12)
    const noon = utcNoon - meanSolarOffsetMinutes(place.longitude, zoneOffsetMinutes(place.timeZone, utcNoon)) * 60_000
    const set = sunTimes(new Date(noon), place.latitude, place.longitude).set?.getTime()
    if (set !== undefined && set - noon <= 18 * HOUR_MS) return set
  }
  return localToUtc({ ...date, hour: 18, minute: 0 }, place.timeZone)
}
