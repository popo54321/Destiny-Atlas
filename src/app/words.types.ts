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
  /** The bottom bar (ROADMAP J17): its five places, and its name for screen readers. */
  mainSections: string
  placeToday: string
  placeMe: string
  placeCalendar: string
  placeTogether: string
  placeMore: string
  /** The tabs at the top of the Calendar place: the month, and Good days. */
  subCalendar: string
  subGoodDays: string
  subMonthDays: string
  /** The More page: its title and its line on the home page. */
  reminders: string
  remindersNote: string
  wallpaper: string
  wallpaperNote: string
  more: string
  moreNote: string
  /** The Settings page and its parts. */
  settings: string
  settingsNote: string
  languageHelp: string
  years: string
  yearsHelp: string
  /** The avatar in the header: its label for screen readers, and its panel. */
  switchPerson: (name: string) => string
  whoseReading: string
  close: string
  /** The computer layout (ROADMAP J21): the link past the sidebar for keyboard users, and the line above the person's name. */
  skipToPage: string
  readingFor: string
}
