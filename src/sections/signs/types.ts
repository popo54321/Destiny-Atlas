// The shape of the Signs and everyday beliefs section's data (data.ts). Types only.
import type { Both, Entry } from '../content.types.ts'
import type { OriginId } from '../../systems/regions.ts'

/**
 * The topics, in the order of the topic buttons: signs from your own body, signs
 * from animals, signs at home and from things (numbers too), and the everyday
 * dos and don'ts.
 */
export const SIGN_TOPICS = ['body', 'animals', 'home', 'taboos'] as const
export type SignTopic = (typeof SIGN_TOPICS)[number]

/**
 * How a tradition takes the sign: a good sign, a warning (or, for a don't, bad luck
 * if you do it), it depends (on the side, the time or who you are), or neither.
 */
export type SignTone = 'good' | 'bad' | 'mixed' | 'neutral'

/** What one tradition says a sign means. */
export interface SignReading {
  /** Whose reading it is. `western` covers Europe and the Americas, where `where` can name the country. */
  tradition: OriginId
  /** A country or people within the tradition, when the belief is not the whole tradition's ("Britain"), or what the reading goes by ("by direction"). Needed when a tradition has several readings, so their tags don't seem to disagree. */
  where?: Both
  tone: SignTone
  meaning: Both
}

/** A way a tradition undoes a bad sign. */
export interface SignUndo {
  tradition: OriginId
  text: Both
}

/** A table that reads a sign by time or day, such as an eye twitching by the two-hour period. */
export interface SignTable {
  tradition: OriginId
  title: Both
  /** What the rows are: "Time", "Day". */
  rowLabel: Both
  /** The column headings: "Left eye", "Right eye". */
  columns: Both[]
  rows: { label: Both; cells: Both[] }[]
}

/** One sign, or one everyday don't. `names` says what happens, in everyday words. */
export interface Sign extends Entry {
  topic: SignTopic
  /** Other words people search it by: an entry in a world file says them here (the rest are in searchWords.ts). */
  search?: string[]
  /** What each tradition says, Thai first. */
  readings: SignReading[]
  /** What people do to undo it, when it is a bad sign. */
  undo?: SignUndo[]
  /** What is known about it: the body's or the animal's own reason, or where the belief comes from. */
  known?: Both
  /** Tables by time or day, where a tradition has one. */
  tables?: SignTable[]
}

/** A general way to undo bad luck in one tradition, not tied to a single sign. */
export interface UndoWay extends Entry {
  tradition: OriginId
  /** What it is and what it is for. */
  what: Both
  /** How it is done, one step each. */
  how: Both[]
}
