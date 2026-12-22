// The shape of the words in viewWords.ts and viewWords.th.ts, as a type only, so the two files
// need not import each other.

export interface LuckViewWords {
  number: string
  numbers: string
  /** The table of the day's colours (J79): its three heads, the mark on a colour to leave, and the fold under it. */
  forWhat: string
  everyone: string
  mine: string
  skip: string
  whyFold: string
  /** On the picture and its button. */
  tableTitle: (weekday: string) => string
  share: string
  skipRow: string
}
