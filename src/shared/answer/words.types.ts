// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.

export interface AnswerWords {
  /** The button that opens a page's choices in the bottom panel. */
  adjust: string
  /** The button at the bottom of the panel that closes it. */
  done: string
  /** Under the closed fold that holds the rest of a page. */
  hide: string
  /** Beside the filters line when some filter is on. */
  showingSome: (shown: number, total: number) => string
  /** The filters line when nothing is filtered. */
  showingAll: (total: number) => string
  /** The button in the panel that clears every filter. */
  clearFilters: string
  /** The row of arts to show or hide, as a screen reader names it. */
  artsToShow: string
  /** Before the arts. */
  show: string
  showAllArts: string
  clearAllArts: string
}
