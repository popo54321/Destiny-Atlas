// Lucky colours and numbers, art by art. Only arts with their own tradition
// of lucky colours or numbers appear: Thai (ทักษา), Chinese (the five
// elements, now in src/arts/bazi/lucky.ts), Hindu (the planets, now in src/arts/vedic/lucky.ts), Western (the ruling planet, now in src/arts/western/lucky.ts), Japanese
// (Nine Star Ki, now in src/arts/ninestar/lucky.ts) and numerology. Each art gives colours and numbers for the
// occasions its own tradition knows; nothing is invented to fill a gap.
import type { Tr } from '../i18n/lang.ts'
import type { Element } from '../core/ganzhi/index.ts'
import { GENERATES } from '../core/ganzhi/index.ts'
import type { ArtId } from '../arts/ids.ts'

export interface Swatch {
  hex: string
  name: Tr
  /** Other colours that count as this one ("gold" beside orange), for a reader who has seen them on another list. */
  shades?: Tr
}

/** One line of the table everyone shares: the day's colour, and the person's own beside it (ROADMAP J79). */
export interface TableRow {
  /** Two or three words: "Work". */
  occasion: Tr
  day: Swatch
  mine?: Swatch
  /** The day's colour is one this person avoids. */
  skipDay?: boolean
  /** The person's colour is one everybody avoids that day. */
  skipMine?: boolean
  /** The line of colours to avoid. */
  avoid?: boolean
}

export interface LuckRow {
  occasion: Tr
  colours: Swatch[]
  numbers?: number[]
  /** The art's own word for the occasion (ศรี, กาลกิณี), shown in small grey type. */
  term?: string
  /** A short why, in the art's own terms. */
  why?: Tr
  /** True for colours and numbers to avoid. */
  avoid?: boolean
}

export interface ArtLuck {
  art: ArtId
  title: Tr
  /** The art's own name for this chart (ทักษา, 五行), shown in small grey type beside the title. */
  term?: string
  /** What the day means for the person and what to do, in everyday words. Shown before the basis. */
  lead?: Tr
  /** What the day suits and what to leave, in everyday words, for an art with one mood for the whole day (numerology). */
  suits?: { yes: Tr; no: Tr }
  /** What the colours rest on, in one sentence. */
  basis: Tr
  rows: LuckRow[]
  /** The day's colours as people pass them round, and the person's beside them. The card shows it when somebody is chosen. */
  table?: { rows: TableRow[]; /** The colour that is lucky for the day but not for this person, or why the two columns are the same. */ says?: Tr }
  note?: Tr
}

export const sw = (hex: string, en: string, th: string): Swatch => ({ hex, name: { en, th } })

/** The element that feeds this one (Water feeds Wood). Bazi and Nine Star Ki use it. */
export const generatedBy = (e: Element) => (Object.keys(GENERATES) as Element[]).find((k) => GENERATES[k] === e)!
