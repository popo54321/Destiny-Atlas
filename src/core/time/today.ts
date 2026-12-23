// "Today", in one place (ROADMAP J74). The rule: today is the date on the reader's own phone or
// computer, on every page, in every art and in the reminders. A place or an art's own clock can
// still say what its hours and sky are, but it never decides which day is called today. In
// Thailand this is Thailand's date.
import { isoOf, weekdayOf, type YMD, type YearMonth } from './date.ts'
import { nowIn } from './zone.ts'

/** Today's date for the reader. */
export const todayYmd = (at: Date = new Date()): YMD => ({ year: at.getFullYear(), month: at.getMonth() + 1, day: at.getDate() })

/** The same, as "2026-12-22". */
export const todayIso = (at: Date = new Date()): string => isoOf(todayYmd(at))

/** The month today is in. */
export function thisMonth(): YearMonth {
  const { year, month } = todayYmd()
  return { year, month }
}

/** The date where it is latest in the world (UTC+14), as "2026-12-24": nobody is born after it. */
export const latestIso = (): string => nowIn('Pacific/Kiritimati').iso

/**
 * Today with the clock of the place its hours are for. `minute` is null while that place is on
 * another date than the reader (Bangkok, from noon on in New York): none of today's hours there is
 * "right now". `placeIso` is the date at the place.
 */
export function todayAt(timeZone: string, at: Date = new Date()): { date: YMD; iso: string; weekday: number; minute: number | null; placeIso: string } {
  const date = todayYmd(at)
  const iso = isoOf(date)
  const there = nowIn(timeZone, at)
  return { date, iso, weekday: weekdayOf(date), minute: there.iso === iso ? there.minute : null, placeIso: there.iso }
}
