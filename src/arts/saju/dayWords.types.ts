// The shape of the words for the birth day and the marker stars (dayWords.ts, dayWords.th.ts), as
// types only, so the two files need not import each other.
import type { Branch, Element, Stem, TenGod } from '../../core/ganzhi/index.ts'
import type { Portrait } from './portraits.types.ts'

/** One marker star (신살) told both ways: what it gives, what to look out for, and what to use it for. */
export interface StarWords {
  name: string
  gift: string
  watch: string
  use: string
}
/** How strongly a star is felt, by where it sits. */
export type StarPlace = 'strong' | 'work' | 'light'

export interface DayWords {
  /** The day's Korean name, spelt in this language's letters. */
  name: (stem: Stem, branch: Branch) => string
  title: string
  plainTitle: (o: { name: string; element: Element; branch: Branch }) => string
  portraits: Record<string, Portrait>
  /** A portrait as the three plain paragraphs of the reading. */
  portrait: (p: Portrait) => string[]
  /** Under the portrait: what the name is. */
  note: (o: { name: string; hangul: string }) => string
  /** The Korean count puts the birth on another date than the clock did. */
  moved: (o: { hour: number; minute: number; month: number; day: number }) => string
  noTime: string
  detail: {
    p1: (o: { gz: string; number: number }) => string
    seat: (o: { branch: string; stem: string; god: TenGod; text: string }) => string
    stage: (o: { stage: string; text: string }) => string
    stars: (names: string[]) => string
    source: string
  }
  stars: Record<string, StarWords>
  star: (s: StarWords, at: StarPlace) => string
  /** The stars there is no room to tell in full; with more than two, their names only. */
  moreStars: (s: StarWords[]) => string
}
