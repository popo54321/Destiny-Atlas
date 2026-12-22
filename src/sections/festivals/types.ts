// The shape of a festival (ROADMAP J8). Types only, so any file may import this.
import type { Both, Entry } from '../content.types.ts'

/** The six traditions, in the order the page lists them. */
export const CULTURES = ['thai', 'chinese', 'indian', 'japanese', 'korean', 'western'] as const
export type Culture = (typeof CULTURES)[number]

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

export interface Festival extends Entry {
  culture: Culture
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
  /** Good days searches that fit the festival. */
  goodDays?: GoodDaysLink[]
}
