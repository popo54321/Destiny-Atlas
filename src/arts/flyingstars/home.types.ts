// What a home's reading says, as kinds and places the words can carry (home.ts works them out).
import type { Palace } from './flyingstars.ts'

export type VisitKind =
  | 'fiveOnHeavy' | 'five' | 'twoOnFive' | 'two' | 'period' | 'twoOnThree' | 'threeOnTwo' | 'sevenOnThree' | 'nineOnEarth'
  | 'oneFour' | 'sixEight' | 'one' | 'three' | 'four' | 'six' | 'seven' | 'eight' | 'nine'
  | 'taiSui' | 'breaker' | 'sanSha'

/** How a home's patterns add up now: `split` has a good one and a bad one, `past` had only patterns of an earlier period. */
export type LayoutMood = 'favourable' | 'challenging' | 'split' | 'past' | 'mixed'

/** A home in three answers: the room to sleep in, the room to work in and the part to leave alone this year. */
export interface HomeAdvice {
  sleep: Palace
  /** Another bedroom, when the best one is also the best place to work, or the part to leave alone this year. */
  sleepAlt: Palace | null
  work: Palace
  /** The year's Five Yellow (五黃). */
  leave: Palace
  /** Other parts with no building work this year: 太歲, 歲破 and 三煞. */
  noBuilding: Palace[]
  /** The bedroom or the workroom is the part to leave alone, or has a 5 in the home's own chart. */
  careful: { sleep: boolean; work: boolean }
}
