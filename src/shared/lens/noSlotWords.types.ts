// The shape of the words in noSlotWords.ts, as a type only.
import type { ArtSlot } from '../../arts/base.ts'

/** What each part of the app says of arts that don't do it: `one` when a single art is named. */
export interface NoSlotWords extends Record<ArtSlot, (names: string, one: boolean) => string> {
  addAnother: string
  toReading: string
}
