// A search another page asks Good days to open with (a festival's "find a good
// day" link, or Compatibility's "find a day for both"): the purpose, the first day, how many days and, for two
// people, the second person.
import type { ArtId } from '../../arts/ids.ts'
import { makeAsk } from '../../shared/makeAsk.ts'

export interface GoodDaysAsk {
  /** A purpose id from src/calendar/purposes.ts. */
  purpose: string
  /** The first day, "2027-01-20". */
  from: string
  /** How many days to search. */
  days: number
  /** The id of a second saved person, to check each day for both people. */
  with?: string
  /** The art to read, for this visit only: the page's saved choice stays as it was (ROADMAP J80). */
  art?: ArtId
}

export const { ask: askGoodDays, peek: peekGoodDaysAsk, clear: clearGoodDaysAsk } = makeAsk<GoodDaysAsk>()
