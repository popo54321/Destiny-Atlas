// The shape of the words in dayHoursWords.ts and dayHoursWords.th.ts.
import type { HORA_ORDER } from './dayHours.ts'

export interface DayHoursWords {
  start: (from: string, to: string) => string
  none: string
  /** A time for others, on a day that is wrong for this person. */
  othersOnly: string
  leave: (from: string, to: string) => string
  rahu: string
  /** What the day panel puts after a time that falls on the next date. */
  next: string
  /** The strip in words, for a screen reader. */
  strip: string
  sunrise: string
  sunset: string
  each: string
  sameAsGoodDays: string
  dawn: string
  dur: string
  varjyam: string
  varjyamNote: string
  hora: string
  horaNote: string
  planets: Record<(typeof HORA_ORDER)[number], string>
}
