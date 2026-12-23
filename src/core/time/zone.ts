// Dates and clock times in a named time zone.
import { isoOf, weekdayOf, type YMD } from './date.ts'

/** The device's own offset from UTC in hours at a moment, e.g. 7 in Bangkok (daylight saving included). */
export const deviceOffset = (at: Date = new Date()): number => -at.getTimezoneOffset() / 60

/** The calendar date, weekday and minute of the day at a time zone, for a moment in time. */
export function nowIn(timeZone: string, at: Date = new Date()): { date: YMD; iso: string; weekday: number; minute: number } {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(at)
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value)
  const date = { year: get('year'), month: get('month'), day: get('day') }
  return { date, iso: isoOf(date), weekday: weekdayOf(date), minute: get('hour') * 60 + get('minute') }
}

/** One clock per time zone, because making one is slow. */
const clocks = new Map<string, Intl.DateTimeFormat>()
/** What the clock says in a time zone: "07:05". */
export function fmtTime(ms: number, timeZone = 'UTC'): string {
  let clock = clocks.get(timeZone)
  if (!clock) clocks.set(timeZone, (clock = new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })))
  return clock.format(new Date(ms))
}
