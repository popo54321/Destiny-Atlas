// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.

export interface YearaheadPageWords {
  thisMonth: string
  ofSayGood: (good: string | number, rated: string | number, x: string | number, x2: string | number) => string
  howToReadMarks: string
  eachArtGivesIts: string
  favourMeaning: string
  theArtSeesHelp: string
  warnMeaning: string
  theArtSaysWhat: string
  marksHelp: string
  yearAhead: string
  needsChart: string
  enterBirthDetails: string
  /** A month the chosen arts say nothing about. */
  quietMonth: string
  /** Chosen arts with no months: the card's title, and the true reason for each. */
  notHereYet: string
  why: Record<'needsTime' | 'other', (art: string) => string>
  /** For an art that names the year and has nothing on single months. */
  wholeYear: string
  toReading: string
  starting: string
  artsToShow: string
  show: string
  showAll: string
  clearAll: string
  noArtIsChosen: string
  bestMonths: string
  hardestMonths: string
  /** A text that runs for several months: on the first, how long; on the others, where it was said. */
  sameUntil: (month: string) => string
  sameSince: (month: string) => string
  monthByMonth: string
  datesToNote: string
  howEachArtReads: string
  fengShui: string
  fengShuiParts: string
  ziWei: string
  isLeftOutBecause: string
  notRatedArts: string
  /** Answer first (ROADMAP J18): the button that opens the choices, the panel's title and its close button. */
  adjust: string
  adjustTitle: string
  done: string
  /** The line beside Adjust: whose year and from which month, and how many arts are switched off. */
  yearFor: (name: string, start: string) => string
  artsHidden: (n: number) => string
  /** The year card when several arts each answer on their own. */
  eachArtsYear: string
  goodIn: string
  hardIn: string
  noneStandsOut: string
  notRated: string
  /** The year card's line on the next date in the window. */
  nextDate: string
  /** What an art says its own year is about (the Western year lord): the dates of the first and of a later one. */
  yearUntil: (date: string) => string
  yearFrom: (date: string) => string
  /** Thai astrology names a planet for the same year by another count. */
  yearTwoCounts: string
  /** Western without a birth time or place. */
  yearNeedsTime: string
  /** Under "Month by month". */
  tapMonth: string
}
