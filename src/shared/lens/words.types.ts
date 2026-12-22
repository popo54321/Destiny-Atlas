// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.

export interface LensWords {
  /** The header button's label for screen readers, and the panel's title. */
  whatToSee: string
  /** What the panel is for. */
  panelHelp: string
  everything: string
  everythingNote: string
  /** Beside a mix such as Thai + Chinese. */
  mixNote: string
  /** The heading over one family's cultures. */
  family: (name: string) => string
  /** The button that picks a whole family. */
  allOfFamily: (name: string) => string
  /** The line under a culture with more than one art: pick just one of them. */
  orOneArt: string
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
