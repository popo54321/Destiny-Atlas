// The shape of the words in formWords.ts and formWords.th.ts, as a type only, so the two files
// need not import each other.

export interface FormWords {
  name: string
  optional: string
  nameExample: string
  birthDate: string
  birthTime: string
  asOnTheClock: string
  timeUnknown: string
  /** Under the tick, once it is on. */
  /** Beside the birth time: it can be left out, and what it adds. The privacy note follows. */
  timeCanWait: string
  /** The tick is off and the box still empty. */
  timeMissing: string
  gender: string
  male: string
  female: string
  whyDoWeAsk: string
  aFewArtsCount: string
  tenYearLuckZi: string
  birthPlace: string
  townPlaceholder: string
  typeTwoOrMore: string
  using: string
  timeZoneLower: string
  enterTheTimeZone: string
  backToCitySearch: string
  timeZone: string
  writtenRegionCityE: string
  eastWestLabel: string
  longitudeHint: string
  northSouthLabel: string
  latitudeHint: string
  summerTimeDaylightSaving: string
  // The birth time, adjusted for each art by itself.
  adjustsItself: string
  seeHow: string
  whyItDiffers: string
  artsBySun: string
  bySun: (clock: string, sun: string) => string
  lateNight: string
  /** Added when summer time was in force: how many minutes ahead the clocks were. */
  summerOff: (minutes: number) => string
  clockWithoutSummer: (clock: string, used: string) => string
  /** Two charts for a birth on a border: the person has chosen one (arts/ziwei/Borders.tsx). */
  ziweiArt: string
  ziweiChosen: string
  koreanArt: string
  koreanTime: (clock: string, used: string) => string
  koreanHalfHour: string
  koreanAbroad: string
  koreanDayBefore: (date: string) => string
  koreanLateNight: string
  noLongitude: string
  thaiArt: string
  thaiDay: (day: string) => string
  artsByMoment: string
  byMoment: string
  burmeseArt: string
  byNoon: string
  tibetanArt: string
  tibetanDay: string
  javaBaliArt: string
  javaBaliDay: string
  artsByDate: string
  byDate: string
  everyArt: string
  noTimeToAdjust: string
}
