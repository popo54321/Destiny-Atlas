// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.

export interface GooddaysPageWords {
  whatFor: string
  from: string
  daysToSearch: string
  whichDays: string
  anyDay: string
  weekdaysOnly: string
  weekendsOnly: string
  sortBy: string
  bestScoreFirstThen: string
  date: string
  timesFor: string
  bangkok: string
  birthPlace: string
  anotherTown: string
  hoursAreLocalTime: (placeName: string | number) => string
  findATown: string
  typeATownName: string
  pickTownHint: (placeName: string | number) => string
  wakingHoursOnly: string
  useMyChart: string
  born: (name: string | number, birth: string | number) => string
  addToYourPhone: string
  tickTheDaysYou: string
  eachEventCovers: string
  daysBestTime: string
  theWholeDay: string
  downloadTheBest: (x: string | number) => string
  bangkokPlace: string
  goodDayFinder: string
  goodOrFairDays: (length: string | number, length2: string | number) => string
  showBest10: string
  showEveryDayBest: string
  showEveryDay: string
  marksKey: string
  allArtsTogetherSearches: (MAX_ALL: string | number) => string
  searchesUpToDays: (MAX_ONE: string | number) => string
  needBirthDetails: string
  addBirthDetails: string
  noOneIsMarked: string
  noChartNote: string
  ziweiNeedsTime: string
  tickToAdd: string
  addToTheCalendar: (iso: string | number) => string
  score: string
  hideEachArtS: string
  showEachArtS: string
  allCulturesTogether: string
  all: (length: string | number) => string
  artsIntro: string
  theArtsReadTogether: (nameEn: string | undefined, name: string) => string
  good: string
  fair: string
  poor: string
  now: string
  whyThisRating: string
  /** The folded hours on a card, and how many of them are good. */
  everyHour: string
  /** Leads the good hours of an art that names no single best time. */
  goodTimes: string
  hourCount: (good: number, all: number) => string
  bestTime: string
  hideTheAlmanacDetails: string
  detailsTheFullChinese: string
  forThisZiWei: (x: string | number, thaiList: string | number) => string
  detailsHowEachArt: string
  /** Answer first (ROADMAP J20): the line beside Adjust, the panel, the answer card and the fold. */
  searchLine: (purpose: string, days: number, from: string) => string
  adjustTitle: string
  artsLabel: string
  bestDays: string
  /** Above the purpose, on the picture to share. */
  bestDaysFor: string
  noGoodDay: (days: number) => string
  everyDay: string
  everyDayNote: string
  hideEveryDay: string
}
