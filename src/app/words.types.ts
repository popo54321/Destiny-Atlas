// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.

export interface AppWords {
  backHome: string
  /** The round button that scrolls back to the top on a phone. */
  toTop: string
  tagline: string
  /** The badge in the header of the test version only (HANDOVER "Test version (next)"). */
  testVersion: string
  loading: string
  entertainmentOnly: string
  allInBrowser: string
  home: string
  homeNote: string
  aboutTheArts: string
  whereEachArtComes: string
  birthDetails: string
  birthDetailsNote: string
}
