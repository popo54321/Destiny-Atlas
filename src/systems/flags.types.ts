// The shapes of the green and red flags on Readings, as types only.
import type { ArtId } from '../arts/ids.ts'
import type { Context } from './context.ts'

/** Which part of a person a flag comes from, in everyday words (flagWords.ts). */
export type FlagFrom = 'day' | 'year' | 'heart' | 'love' | 'work' | 'number' | 'star' | 'strong' | 'weak'

export interface FlagLine {
  text: string
  from: FlagFrom
  /** The art's own name for it, shown small. */
  term?: string
  /** Two arts that read the same thing from the same table (Bazi and Saju) share a key, so it is said once. */
  same?: string
}

/** What one art says is good in a person's nature, and what it says to watch. Its main line comes first. */
export interface ArtFlagLines {
  good: FlagLine[]
  care: FlagLine[]
}

/** Null when the art can't tell, such as without a birth time. */
export type ReadFlags = (x: Context) => ArtFlagLines | null

export interface ArtFlags extends ArtFlagLines {
  art: ArtId
}

export type SaidFlag = FlagLine & { art: ArtId }
export interface Flags {
  good: SaidFlag[]
  care: SaidFlag[]
}
