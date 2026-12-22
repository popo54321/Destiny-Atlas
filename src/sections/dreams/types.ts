// The shape of the Dream meanings section's data (data.ts). Types only.
import type { Both, Entry, Source } from '../content.types.ts'
import type { OriginId } from '../../systems/regions.ts'

/** The groups a dream sits in, in the order of the filter. */
export const DREAM_THEMES = ['animals', 'people', 'danger', 'body', 'travel', 'spirit', 'home', 'nature', 'money'] as const
export type DreamTheme = (typeof DREAM_THEMES)[number]

/** The lucky numbers one Thai page gives for a dream, with where they come from. */
export interface LuckyNumbers {
  /** As the page gives them: single digits and two- or three-digit numbers. */
  digits: string[]
  /** The page or book they come from, as shown beside them: "ไทยรัฐ", "Thairath". */
  from: Both
}

/** What the Thai dream books say. */
export interface ThaiReading {
  says: Both
  /** The lucky numbers, one set per page: pages often disagree, so each keeps its own. */
  numbers: LuckyNumbers[]
}

/** What the Chinese Duke of Zhou's dream book (周公解夢) says. */
export interface ChineseReading {
  says: Both
  /** The book's own lines, word for word, as on Wikisource. */
  lines: string[]
}

/** What Miller's Ten Thousand Dreams Interpreted (1901) says. */
export interface WesternReading {
  says: Both
}

/** One dream: what you saw, and what each tradition says it means. */
export interface Dream extends Entry {
  theme: DreamTheme
  icon: string
  /** More words people might type for it, in either language: "serpent", "อสรพิษ". */
  keywords: string[]
  thai?: ThaiReading
  chinese?: ChineseReading
  western?: WesternReading
  /** A calm, everyday word to finish on: what to take from it, with no fear. */
  calm: Both
}

/** The Thai belief about the time of night a dream comes, with its source. */
export interface DreamTiming {
  /** One line per watch of the night. */
  watches: { when: Both; says: Both }[]
  source: Source
}

/** What one tradition says about one thing that happened in the dream. */
export interface ChoiceReading {
  says: Both
  /** The Duke of Zhou's own lines, for a Chinese reading. */
  lines?: string[]
}

/** One answer to "What happened in it?": the snake bit you, the water was muddy. */
export interface DreamChoice {
  /** Unique within its dream. */
  id: string
  label: Both
  /** Only the traditions whose source says something about this. */
  says: Partial<Record<OriginId, ChoiceReading>>
}

/** The choices of one dream, with the pages they add to the dream's own sources. */
export interface DreamChoices {
  choices: DreamChoice[]
  sources?: Source[]
}

/** What another country's book or custom says of a dream, with its sources. */
export interface CountryReading {
  tradition: OriginId
  /** The book, the place and the time it comes from: "2nd century AD". An old book must not read as what a people says today. */
  where?: Both
  says: Both
  sources: Source[]
}

/** A dream only the rest of the world reads (bread, a kite). It stands in the fold and in the search. */
export interface WorldDream extends Dream {
  readings: CountryReading[]
}

/** One line on what many peoples agree or disagree about in a dream the app has. */
export interface SharedDream {
  dream: string
  /** The peoples beyond the first six it names. */
  origins: OriginId[]
  says: Both
  sources: Source[]
}

/** A short note on how a people reads dreams, in the folded notes at the end of the page. */
export interface DreamNote {
  id: string
  tradition: OriginId
  /** `timing`: a line under "Does the time of night matter?". `own`: a fold with this title. */
  place: 'timing' | 'own'
  title: Both
  says: Both
  sources: Source[]
}

/** One thing people do after a bad dream. */
export interface BadDreamCustom {
  id: string
  tradition: OriginId
  names: Both
  /** What to do, a step a line. */
  how: Both[]
  /** What it is for, or where it comes from. */
  why: Both
  /** Words to say or a line quoted from an old book, in its own script. */
  quote?: { text: string; lang: string; means: Both }
  source: Source
}
