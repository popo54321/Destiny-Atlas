// The shape of the words in layerWords.ts and layerWords.th.ts, as types only.
import type { PalaceName } from './chart.ts'
import type { AreaFact, AreaMark, Overlap, Rating, YearWord } from './layers.ts'

export interface LayerWords {
  /** One sentence for the year as a whole. */
  word: Record<YearWord, string>
  /** The same in two or three words, for the list of areas. */
  wordShort: Record<YearWord, string>
  /** One thing to do about each area when it holds a snag. */
  careDo: Record<PalaceName, string>
  /** Where layers meet, in plain words. `ten` when it is said of the ten years. */
  meet: (id: Overlap['id'], p: PalaceName, ten?: boolean) => string
  /** The same good thing twice, with something holding it up. */
  luHeld: (p: PalaceName) => string
  /** The year's luck and its snag in one area. */
  both: (p: PalaceName) => string
  lu: (p: PalaceName) => string
  ji: (p: PalaceName) => string
  /** For readers of the art: how the year's word was reached, and each meeting with its terms. */
  how: (o: { birth: Rating; ten: Rating | null; year: Rating; term: string }) => string
  meetTerm: (id: Overlap['id'], label: string) => string
  moving: (gz: string, items: string[]) => string
  movingItem: (star: string, p: PalaceName) => string
  half: { ten: (first: boolean, year: number) => string }
  /** The year's own areas. */
  areasTitle: string
  areasPlainTitle: string
  areaTerm: (p: PalaceName, branch: string, mark: string, stars: string[]) => string
  mark: Record<AreaMark, string>
  lead: Record<AreaMark, string>
  fact: Record<AreaFact, string>
  quiet: string
  join: (a: string, b: string, but: boolean) => string
  /** Love, work or money, this year and next. */
  twoYears: (p: PalaceName, now: { lead: string; facts: string }, next: { lead: string; facts: string }) => string
}
