// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.

export interface TodayPageWords {
  todayOverall: string
  /** On the picture to share, before what the colours are for. */
  cardColours: string
  theDayOverall: string
  ofArtsSayGood: (agree: string | number, length: string | number, x: string | number, x2: string | number) => string
  rightNow: string
  goodSlot: (x: string | number, x2: string | number, thaiList: string | number) => string
  noGoodStretch: string
  thisIsAGood: (end: string | number) => string
  nextGoodStretch: (hm: string | number, end: string | number) => string
  noStretchLaterToday: string
  noStretchToday: string
  downloadsACalendarFile: string
  allArtsTogetherThrough: string
  stretchHelp: string
  in: (hm: string | number, name: string | number, placeName: string | number) => string
  timesAreFor: (name: string | number, placeName: string | number) => string
  for: (name: string | number) => string
  aGeneralReading: string
  addBirthDetails: string
  noArtIsChosen: string
  theWholeDayOnly: (x: string | number, x2: string | number, x3: string | number, thaiList: string | number) => string
  eachArtThroughDay: string
  barsHelp: (en: string | number, th: string | number) => string
  hoursCaveat: string
  detailsHowEachArt: string
  theTwelveDoubleHours: string
  whatFor: string
  timesFor: string
  bangkok: string
  birthPlace: string
  wakingHoursOnly: string
  artsToShow: string
  show: string
  showAll: string
  clearAll: string
  luckyToday: string
  luckyForDay: string
  workedOutToday: (x: string | number, x2: string | number) => string
  workedOutForDay: (x: string | number, x2: string | number) => string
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
  fair: string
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
  /** Answer first (ROADMAP J18): the button that opens the choices, the panel's title and its close button. */
  adjust: string
  adjustTitle: string
  done: string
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
