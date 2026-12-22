// Shapes of the chants (ROADMAP J35). Types only.
import type { Both, Entry } from '../content.types.ts'

/** Where a chant sits in the list: said to honour the Buddha, to protect, for others, or to one god. */
export const CHANT_GROUPS = ['everyday', 'protect', 'give', 'gods', 'steps'] as const
export type ChantGroup = (typeof CHANT_GROUPS)[number]

/** One piece of a chant: a verse, or a whole short prayer. */
export interface ChantPart {
  /** A heading over it: "The short one", "For yourself". */
  title?: Both
  /** The words in Thai letters, one breath to a line. */
  text: string
  /** The sound in English letters, line by line, only where `chantSound` can't work it out (Chinese and Indian words). */
  sound?: string
  /** What it means, in our own words. */
  means: Both
  /** How many times, when it differs from the rest of the chant. */
  times?: Both
}

export interface Chant extends Entry {
  icon: string
  group: ChantGroup
  /** One line for the card: what it is for. */
  about: Both
  /** Say the Namo three times first. */
  namo: boolean
  /** How many times. */
  rounds: Both
  when: Both
  /** What to have ready. Left out when nothing is needed. */
  prepare?: Both[]
  /** What to do, step by step, when there is more to it than saying the words. */
  how?: Both[]
  parts: ChantPart[]
  /** Spellings that are read another way, and where versions differ. */
  notes?: Both[]
  /** Ids of the places (src/sections/pray) where it is said. */
  places: string[]
}

/** A chant we only point to: a modern text, or one whose author or meaning we couldn't find. */
export interface LinkedChant {
  id: string
  names: Both
  why: Both
  source: { title: string; by: string; url: string }
  places: string[]
}
