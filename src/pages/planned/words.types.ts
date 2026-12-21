// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.

/** The planned sections (ROADMAP step 13, placeholders). Lucky names and numbers (J6) and festivals (J8) became real sections in December 2026. */
export type PlannedId = 'dreams' | 'signs' | 'house'

export interface PlannedWords {
  planned: string
  notStarted: string
  willHold: string
  cowAlt: string
  /** Each planned section: its name, a line for the home tile and what it will hold. */
  sections: Record<PlannedId, { name: string; note: string; about: string }>
}
