import type { ReadingTone } from '../core/tone/index.ts'

export interface ReadingSection {
  id: string
  title: string
  /** Native-language title shown beside the English one. */
  native?: string
  paragraphs: string[]
  bullets?: string[]
  /** Optional tone for colouring the card. */
  tone?: ReadingTone
  /**
   * Plain-English mode: the section's title in everyday words, for someone who
   * knows nothing about the art (no jargon, no foreign script).
   */
  plainTitle?: string
  /**
   * Plain-English mode: one to three short everyday sentences on what this
   * part means for the person and, where it helps, what to do about it.
   * No jargon, no foreign script, no percentages. The full paragraphs stay
   * available under "Show the detail".
   */
  plain?: string[]
  /** Plain mode: a short list under the text, each line with a heading of its own. The same rules as `plain`. */
  rows?: { head: string; text: string }[]
  /** Plain mode: one small line under the text, for a fact about the reading itself (a name, a birth time). It may hold the art's own script. */
  note?: string
  /** Plain mode: the card starts closed, with its title to open it, for what another part of the page tells better. */
  fold?: boolean
}

export interface Reading {
  system: string
  headline: string
  /** The headline in everyday words, for plain-English mode. */
  plainHeadline?: string
  sections: ReadingSection[]
}
