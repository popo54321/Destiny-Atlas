// The shape of the words in viewWords.ts and viewWords.th.ts, as a type only, so the two files
// need not import each other.

export interface ReadingViewWords {
  howToShow: string
  plainEnglish: string
  fullDetail: string
  /** The name of the list of parts, for a screen reader. */
  parts: string
  yourReading: string
  everydayWordsFirstTap: string
  /** The heading over the chart and its tables, after the reading; what they are; the link down to them. */
  chartTitle: string
  chartNote: string
  toChart: string
  showTheDetail: string
  thisReadingIsGenerated: string
}
