// Shapes of the chants (ROADMAP J35). Types only.
import type { OriginId } from '../../systems/regions.ts'
import type { Both, Entry } from '../content.types.ts'

/** Where a chant sits in the list: said to honour the Buddha, to protect, for others, or to one god. */
export const CHANT_GROUPS = ['everyday', 'protect', 'give', 'gods', 'steps'] as const
/** `world` holds the prayers of other peoples (J106); they stand apart from the Thai groups. */
export type ChantGroup = (typeof CHANT_GROUPS)[number] | 'world'

/** One piece of a chant: a verse, or a whole short prayer. */
export interface ChantPart {
  /** A heading over it: "The short one", "For yourself". */
  title?: Both
  /** The words in Thai letters, one breath to a line. */
  text: string
  /** The sound in English letters, line by line, only where `chantSound` can't work it out (Chinese and Indian words). */
  sound?: string
  /** The words in their own script, where a page we opened prints them so. */
  original?: { text: string; lang: string }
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
  /** Whose prayer it is, when it isn't one said in Thailand (J106). */
  origins?: OriginId[]
  /** What its own people say about others saying it. With `origins`. */
  welcome?: Both
}

/** How a people makes a promise when it asks for something, and how it says thank you (J106). */
export interface VowCustom extends Entry {
  origins: OriginId[]
  /** What people do. */
  says: Both
  /** What they bring or do in thanks. */
  thanks: Both
  /** What its own people say to someone who is late or can't do it. Left out where we found nothing. */
  ifNot?: Both
  /** A place in Places to pray where it is done. */
  place?: string
}

/** A chant we only point to: one with no old source or known author that we could find. */
export interface LinkedChant {
  id: string
  names: Both
  why: Both
  source: { title: string; by: string; url: string }
  places: string[]
}
