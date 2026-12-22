// The shape of the words in specialDaysWords.ts and specialDaysWords.th.ts, as a type only.
import type { SpecialKind } from './specialDays.ts'

export interface SpecialDaysWords {
  /** The art's own name for each. */
  term: Record<SpecialKind, string>
  /** What it is, in everyday words: a short heading. */
  name: Record<SpecialKind, string>
  /** What to do with it, and what to leave, by the weekday. */
  use: (kind: SpecialKind, weekday: number) => string
  /** For a calendar square: only the days for gold and savings are marked there. */
  cell: string
  legend: string
  /** For Good days: why the time counts more, or less. */
  helps: (kind: SpecialKind) => string
  harms: (kind: SpecialKind, treatment: boolean) => string
  monthTitle: string
  monthNone: string
  monthNote: string
  /** A date in the month's list, by weekday. */
  date: (weekday: number, day: number) => string
}
