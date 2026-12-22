// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.

export interface ShelfWords {
  all: string
  fillingTitle: string
  fillingText: string
  noMatch: string
  showAll: string
  back: string
  sources: string
  /** How many entries a list shows. */
  count: (n: number) => string
  /** The spoken label of the cow on an empty list. */
  cowAlt: string
  /** The heading of the Adjust panel that holds a list's filters (ROADMAP J20). */
  filterTitle: string
  /** Search (ROADMAP J31). The results come from a close spelling of what was typed. */
  didYouMean: (words: string) => string
  /** Nothing matches what was typed. */
  notFound: (query: string) => string
  /** What to try next. */
  notFoundTip: string
  /** Over buttons to entries on a close subject, and over the most looked-up ones. */
  closest: string
  common: string
  /** The matches are all outside the filters that are on, so they show anyway. */
  outsideFilter: string
}
