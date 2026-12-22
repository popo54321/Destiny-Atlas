// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.
import type { ArtId } from '../../arts/ids.ts'

export interface LensWords {
  /** The header button's label for screen readers, and the panel's title. */
  whatToSee: string
  /** What the panel is for. */
  panelHelp: string
  everything: string
  everythingNote: string
  /** What "Everything" is called once the app has a tenth art, for people who chose it before. */
  firstNine: string
  /** A mix of three or more on the header button: the first name and how many more. */
  andMore: (first: string, more: number) => string
  /** The heading over one family's cultures. */
  family: (name: string) => string
  /** The button that picks a whole family. */
  allOfFamily: (name: string) => string
  /** The line under the cultures with more than one art: tick single arts. */
  orOneArt: string
  /** What an art reads, after its name where a culture has several. */
  artNote: Partial<Record<ArtId, string>>
  combine: string
  combineHelp: string
  done: string
  /** The first-launch question. */
  welcomeTitle: string
  welcomeBody: string
  later: string
  /** On a page with several arts and the combined verdict off. */
  eachOnItsOwn: string
  /** The button that turns the combined verdict on from a page. */
  turnOnCombine: string
  /** A page's button that reads every chosen art together. */
  allTogether: string
  /** The fold that holds what traditions outside the choice say. */
  otherTraditions: string
  /** On a page whose list follows the choice: only this tradition's entries show. */
  onlyFrom: (name: string) => string
  /** The button that lifts it. */
  showAll: string
  /** The page has nothing for the choice, so everything shows. */
  noneYet: (name: string) => string
}
