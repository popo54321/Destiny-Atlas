// The shape of a festival (ROADMAP J8). Types only, so any file may import this.
import type { Both, Entry } from '../content.types.ts'
import type { FestivalDate } from './dates.ts'
import type { Owned } from '../../systems/regions.ts'

/**
 * What sort of day it is (ROADMAP J39): a festival a whole people keeps, the day
 * of one god at a shrine, or a holy day that comes round every month.
 */
export const KINDS = ['festival', 'shrine', 'monthly'] as const
export type Kind = (typeof KINDS)[number]

/**
 * A link to Good days: the purpose to search for, and where the search starts
 * and how many days it covers, counted from the festival's first day
 * (a negative start looks before the festival: cleaning the house before New Year).
 */
export interface GoodDaysLink {
  /** A purpose id from src/calendar/purposes.ts. */
  purpose: string
  /** Days from the festival's first day to the first day searched. */
  from: number
  /** How many days to search. */
  days: number
  /** What the search is for, in everyday words: "a good day to clean the house before New Year". */
  why: Both
}

/** When a festival with no exact day falls, for a year whose day is not announced or that has no single day (J101). */
export interface AboutThen {
  /** The first and last day it could be, as [month, day], in one year. They only put it in its place in the list. */
  from: readonly [number, number]
  to: readonly [number, number]
  /** What the reader sees in place of a date: "About the start of October". */
  says: Both
}

export interface Festival extends Entry, Owned {
  /** A festival when left out. */
  kind?: Kind
  /** When it falls, as a rule in everyday words: "the full moon of the third lunar month". */
  when: Both
  /** What the festival is for, in two or three sentences. */
  whatFor: Both
  /** What people offer, and to whom. */
  offerings: Both[]
  /** What people do on the day, in order where there is an order. */
  whatToDo: Both[]
  /** What to avoid or be careful about, where the custom says. */
  avoid?: Both[]
  /** The easy way in for someone new to it. An entry in a world file says it here; the rest are in firstTime.ts. */
  firstTime?: Both
  /**
   * Its exact days in a Gregorian year, for an entry in a world file; the rest have a rule in dates.ts. An
   * empty list for a year whose date is not known: such a day never reaches Today, a reminder or a calendar file.
   */
  dates?: (year: number) => FestivalDate[]
  /** "About this time of year", shown in the list and on its page for a year that `dates` has no day for. Never in a notice, the Calendar or a calendar file. */
  about?: AboutThen
  /** Its reminder (src/reminders/plan.ts): `plain` leaves out “time to get things ready”, for a quiet day; `none` sends nothing, for a day that is not kept at home. */
  notice?: 'plain' | 'none'
  /** Good days searches that fit the festival. */
  goodDays?: GoodDaysLink[]
}
