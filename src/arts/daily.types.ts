// What an art can say about one person's day (ROADMAP J75): the frame that Home, Today and the week
// share (src/pages/today/daily.ts). Thai fills it first; another art fills the same places from its
// own `daily` in the registry, and the pages need no change. Types only.
import type { Tr } from '../i18n/lang.ts'

/** The three parts of life everyone asks about; each is also one of the day's topics (core/agree). */
export type DailyArea = 'money' | 'work' | 'love'
export const DAILY_AREAS: readonly DailyArea[] = ['money', 'work', 'love']

/** What the person's own chart says about one area on this day. */
export interface AreaSigns {
  /** The signs that change with the day, one number each: above 0 easier, below 0 needs care. */
  day: number[]
  /** The slow signs, the same for weeks. They only settle a day whose own signs cancel out. */
  slow: number
  /** Each sign in everyday words, the day's own first. Only what the art says, never advice. */
  why: Tr[]
}

export interface ArtDaily {
  /** The day in a sentence, and why it is this person's. Missing when the chart can't tell (no birth time). */
  lead?: { text: Tr; why: Tr }
  /** From an hour of the same day the sentence changes: when, in minutes after midnight at the page's place. */
  later?: { from: number; text: Tr; why: Tr }
  /** What the day is best used for. `small` is the same for a day to leave big things alone. */
  best?: { text: Tr; small: Tr; why: Tr; area?: DailyArea }
  areas: Partial<Record<DailyArea, AreaSigns>>
  /** The birth time would make the reading fuller. */
  needsTime?: boolean
  /** For Details: the day in the art's own words. */
  term: Tr
  /** For Details: how the sentence and the three rows were worked out. */
  how: Tr[]
}
