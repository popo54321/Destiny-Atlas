// The shape of the words in words.ts and words.th.ts, as a type only.
import type { Kala, MonthPurpose } from './monthList.ts'

export interface MonthdaysWords {
  title: string
  forEveryone: string
  pickPurpose: string
  /** On the buttons. */
  purpose: Record<MonthPurpose, string>
  /** Over the list: the purpose and the month. */
  listTitle: (purpose: MonthPurpose, month: string) => string
  time: string
  few: string
  /** No good day at all, and mixed ones to offer. */
  noGood: string
  none: string
  restOfMonth: string
  mine: string
  mineNote: string
  yearDays: (month: string) => string
  yearDaysNote: string
  kala: Record<Kala, { name: string; what: string }>
  clash: string
  /** The way to the card with the whole year (J79). */
  wholeYear: string
  noDates: string
}
