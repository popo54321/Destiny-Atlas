// The shape of the words in seasonWords.ts and seasonWords.th.ts, as a type only.
import type { SeasonId } from './season.ts'

export interface SeasonWords {
  title: Record<SeasonId, (year: number) => string>
  /** Days until the day itself; 0 is today, less is past. */
  count: (days: number) => string
  newyear: string
  /** Beside the clash animals, with nobody's birth date in. */
  clashList: (year: number, animals: string) => string
  /** What the person's own line rests on. */
  clashBasis: string
  songkran: (dates: string) => string
  toYear: string
  toChong: string
  toChinese: string
  toSongkran: string
  toPray: string
}
