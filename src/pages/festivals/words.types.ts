// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.
import type { Kind } from '../../sections/festivals/types.ts'
import type { OriginId } from '../../systems/regions.ts'

export interface FestivalWords {
  title: string
  intro: string
  notice: string
  cowAlt: string
  culture: string
  cultures: Record<OriginId, string>
  /** The kinds of day (J39): festivals, the gods' days, monthly holy days. */
  kind: string
  kinds: Record<Kind, string>
  /** The heading over the monthly days, and the line under it. */
  monthlyTitle: string
  monthlyNote: string
  /** The fold that holds the days already past this year. */
  passedTitle: (n: number) => string
  /** The year switch: "Year", "Previous year", "Next year". */
  year: string
  prevYear: string
  nextYear: string
  /** "Next up: Loy Krathong, in 5 days". */
  nextUp: (name: string, days: number) => string
  /** A tag on a card whose days are over this year. */
  passed: string
  /** A year as the reader writes it: 2027, or 2570 in Thai. */
  yearName: (year: number) => string
  /** Short weekday names, Sunday first, and month names. */
  weekdays: readonly string[]
  months: readonly string[]
  /** "every year" note under a date that has no day in the chosen year. */
  noDate: string
  /** Under "About the start of October", for a festival with no exact day that year (J101). */
  aboutNote: string
  when: string
  thisYear: string
  laterYears: string
  whatFor: string
  offerings: string
  /** "New to it? Start here": one easy way to join in. */
  firstTime: string
  /** Every date of a day that comes many times a year. */
  allDates: (n: number, year: string) => string
  /** Calendar files (J39). */
  addOne: string
  addAll: string
  addNote: string
  addNoteMonthly: string
  fileName: string
  fileStarts: (name: string) => string
  fileEnds: (name: string) => string
  fileDay: (name: string, n: number) => string
  whatToDo: string
  avoid: string
  goodDays: string
  goodDaysIntro: string
  /** The button that opens Good days: "Find a good day". */
  findDay: string
  alsoCalled: string
  beliefNote: string
  /** Answer first (ROADMAP J20): the heading of the Adjust panel, and the line beside Adjust. */
  adjustTitle: string
  shownShort: (n: number, year: string) => string
  /** The same for this year, which starts from today. */
  shownAhead: (n: number) => string
}
