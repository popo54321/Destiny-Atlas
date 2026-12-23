// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.
import type { ArtId, CultureId } from '../../arts/ids.ts'

export interface LensWords {
  /** The header button's label for screen readers, and the panel's title. */
  whatToSee: string
  /** What the panel is for. */
  panelHelp: string
  everything: string
  everythingNote: string
  /** Under "Everything" when newer arts are still off. */
  someOn: (on: number, total: number) => string
  /** A mix of three or more on the header button: the first name and how many more. */
  andMore: (first: string, more: number) => string
  /** What "Everything" holds once the app has a tenth art. */
  everythingLater: string
  /** The line at the top of the panel: the choice, and how many arts it holds. */
  chosenNow: (name: string, arts: number) => string
  /** Over the chosen cultures, each with a button that takes it off. */
  yourChoice: string
  takeOff: (name: string) => string
  /** With many chosen: the quick way back to one. */
  keepOnly: (name: string) => string
  /** Beside a region: how many of its cultures are chosen. */
  onOf: (on: number, total: number) => string
  /** The row that picks a whole region. */
  allOfRegion: (name: string) => string
  /** What each culture tells you, under its name. */
  cultureTells: Record<CultureId, string>
  /** The arrow that opens a culture's arts, for screen readers. */
  showArts: (name: string) => string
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
  /** Under the first-launch question: opens the panel. */
  moreChoices: string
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
  /** On a page that only has the Thai way, for someone who didn't choose Thai. */
  thaiWay: string
}
