// An art's name on the Compatibility page and what it compares. Each art keeps its own in its folder
// (src/arts/<id>/matchNames.ts).
import type { Tr } from '../i18n/lang.ts'
import type { Bond } from './kinds.ts'

interface Compared {
  /** What it compares, in its own terms ("Compared: …" under Details, and in the copied text). */
  method: Tr
  /** The same in everyday words ("Looks at …"). */
  looksAt: Tr
}

export interface MatchNames extends Compared {
  /** The art's name on the page and in "left out". */
  name: Tr
  /** What it compares for people who work together, and for family and friends, when that differs from a couple. */
  work?: Compared
  kin?: Compared
}

/** What the art compares for a bond: a couple, people who work together, or family and friends. */
export const comparedFor = (n: MatchNames, bond: Bond): Compared => (bond === 'love' ? n : (n[bond] ?? n))
