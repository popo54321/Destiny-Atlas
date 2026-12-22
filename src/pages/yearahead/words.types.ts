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
  why: { needsTime: (art: string) => string; fengshui: string; saju: string; other: (art: string) => string }
  toLuckyHome: string
  toReading: string
  starting: string
  artsToShow: string
  show: string
  showAll: string
  clearAll: string
  noArtIsChosen: string
  bestMonths: string
  hardestMonths: string
  monthByMonth: string
  datesToNote: string
  howEachArtReads: string
  fengShui: string
  isLeftOutIts: string
  ziWei: string
  isLeftOutBecause: string
  numerologyAndThaiSay: string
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
  /** Under "Month by month". */
  tapMonth: string
}
