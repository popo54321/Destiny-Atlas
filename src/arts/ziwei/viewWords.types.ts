// The shape of the words in viewWords.ts and viewWords.th.ts, as a type only, so the two files
// need not import each other.

export interface ZiweiViewWords {
  ziWeiDouShu: string
  needsBirthTime: string
  male: string
  female: string
  and: string
  profileReading: string
  noMainStar: string
  /** The board's year and month, and the year in twelve lines (YearSteps.tsx). */
  yearLabel: (y: number) => string
  yearBack: string
  yearNext: string
  monthLabel: (m: number) => string
  monthBack: string
  monthNext: string
  backToNow: string
  yearList: (y: number) => string
  wholeYear: string
  monthFeel: Record<'good' | 'neutral' | 'caution', string>
  monthText: (start: string, area: string) => string
}
