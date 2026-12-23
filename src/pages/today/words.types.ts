// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.

export interface TodayPageWords {
  todayOverall: string
  /** On the picture to share, before what the colours are for. */
  cardColours: string
  theDayOverall: string
  rightNow: string
  goodSlot: (stretches: string[]) => string
  noGoodStretch: string
  thisIsAGood: (end: string | number) => string
  nextGoodStretch: (hm: string | number, end: string | number) => string
  noStretchLaterToday: string
  noStretchToday: string
  /** The button that saves the good stretches: how many, and whether they are today's. */
  addStretches: (n: number, today: boolean) => string
  downloadsACalendarFile: string
  allArtsTogetherThrough: string
  stretchHelp: string
  in: (time: string, place: string) => string
  timesAreFor: (place: string) => string
  for: (name: string | number) => string
  aGeneralReading: string
  addBirthDetails: string
  noArtIsChosen: string
  theWholeDayOnly: (arts: string[]) => string
  eachArtThroughDay: string
  barsHelp: (purpose: string) => string
  hoursCaveat: string
  detailsHowEachArt: string
  theTwelveDoubleHours: string
  whatFor: string
  timesFor: string
  bangkok: string
  birthPlace: string
  wakingHoursOnly: string
  luckyToday: string
  luckyForDay: string
  workedOutToday: (name?: string) => string
  workedOutForDay: (name?: string) => string
  noOneChosenToday: string
  noOneChosenDay: string
  yourLifelongLuckyColours: string
  /** The chosen arts give no lucky colours: their names, and whether it is one art. */
  /** The arts chosen have lifelong colours only. */
  noDayColours: (arts: string, one: boolean) => string
  /** The arts chosen need a person for their colours. */
  coloursNeedBirth: string
  noLuckyColours: (arts: string, one: boolean) => string
  good: string
  poor: string
  now: string
  whyThisRatingLead: string
  bestTime: string
  wholeDayOnly: string
  hideTheReasons: string
  whyThisRating: string
  rightNowTitle: string
  forTheWholeDay: string
  today: string
  adjustTitle: string
  /** The line beside Adjust: what the day is read for, and how many arts are switched off. */
  readFor: (purpose: string) => string
  artsHidden: (n: number) => string
  /** The button that opens the detail under the answer, and what it says once open. */
  why: string
  whyMore: string
  hideWhy: string
  /** The answer card's title when several arts each answer on their own. */
  eachArtSaysToday: string
  eachArtSaysDay: string
  /** Home: several arts, each with its own answer. */
  artsDiffer: string
  /** "Each art through the day" when only one art is read. */
  theDayHourByHour: string
  /** Today's and tomorrow's festivals and holy days (J39). */
  festTitle: string
  festToday: string
  festTomorrow: string
  festIn: (days: number) => string
  festMore: (n: number) => string
}
