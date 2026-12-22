// The shape of the words in quickWords.ts and quickWords.th.ts, as a type only.
import type { BirthDay } from '../../sections/birth/birthday.ts'

export interface QuickWords {
  title: string
  birthDate: string
  see: string
  /** What is asked, and what can wait. */
  later: string
  orWeekday: string
  day: Record<BirthDay, string>
  /** The Thai day starts at 06:00, and Wednesday night at 18:00. */
  dayStarts: string
  coloursFor: (day: string) => string
  avoid: string
  /** What the colours rest on. */
  restsOn: (day: string) => string
  clear: string
  general: string
}
