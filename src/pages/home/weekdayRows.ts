// The Thai colours of a day for a weekday of birth, as facts (ROADMAP J76). No React.
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import { dayLuck } from '../../lucky/forPerson.ts'
import type { BirthDay } from '../../sections/birth/birthday.ts'

/** The day's colours to wear, by matter, and the ones to skip. The Thai rule asks nothing of the person but the birth day. */
export function weekdayColours(date: { year: number; month: number; day: number }, weekday: number, day: BirthDay) {
  const luck = dayLuck(date, weekday, { thaiPlanet: day } as GdPerson, ['thai'])[0]
  return { lead: luck.lead!, wear: luck.rows.filter((r) => !r.avoid), skip: luck.rows.filter((r) => r.avoid).at(-1)!.colours }
}
