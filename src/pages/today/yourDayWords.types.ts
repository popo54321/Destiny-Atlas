// The words of Home's "Your day" card (YourDay.tsx) and of the next good day, as a type only.
import type { DayTopic } from '../../core/agree/index.ts'

/** The day in a line: the combined verdicts, plus one art's plain grades. */
export type DayMood = 'Excellent' | 'Good' | 'Fair' | 'Avoid' | 'split'

export interface YourDayWords {
  working: string
  /** The chosen arts cannot read the day: no birth details yet, or the birth time is missing. */
  needsBirth: string
  needsTime: string
  /** The day in a sentence and what to do, with no purpose chosen. */
  mood: Record<DayMood, string>
  /** Row labels. */
  bestHours: string
  saferHours: string
  /** Over the graph of the day's hours, and its mark for the present moment. */
  hoursGraph: string
  hoursNow: string
  doIt: string
  stillFine: string
  leave: string
  wear: string
  /** The button that opens and closes the whole table of colours. */
  allColours: string
  fewerColours: string
  skip: string
  direction: string
  number: string
  numbers: string
  todayIs: string
  /** Hours. */
  /** `end` is empty when the stretch runs to midnight. */
  nowUntil: (end: string) => string
  stretch: (from: string, to: string) => string
  thenJoin: string
  noHours: string
  /** No good hour is left: today's have gone by, or it had none. */
  hoursOver: string
  hoursNone: string
  hoursLooking: string
  /** `day` is null for tomorrow. */
  hoursNext: (day: string | null, hours: string) => string
  /** One small thing to do for each topic, two of each so the card is not the same every day. */
  act: Record<DayTopic, readonly [string, string]>
  /** What to leave for another day, topic by topic. */
  wait: Record<DayTopic, string>
  actAny: string
  actEveryday: string
  actPurpose: (purpose: string) => string
  waitAny: string
  waitNothing: string
  suits: (what: string) => string
  notFor: (what: string) => string
  /** The next good day. */
  nextDay: (date: string) => string
  /** In place of the next good day, when no birth date is in. */
  ownGoodDays: string
  noNextDay: (days: number) => string
  looking: string
  otherDays: string
  /** On a day to be careful, for those who want to do something about it. */
  ease: string
  pray: string
  undo: string
  /** Several arts, not combined: whose answer the card shows. */
  readBy: string
  everyArt: string
  /** A holy day. */
  wanPhra: string
}

