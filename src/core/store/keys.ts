// Every localStorage key the app uses, in one place.
// NEVER rename one or change what is stored under it: people's saved data lives
// there. All start with `bazi.` except the Bazi calendar's `bazi-calendar-settings`.
// No React here, and no imports: the plain-Node calendar script may load this file.
export const KEYS = {
  // People and charts
  people: 'bazi.people.v1',
  /** The single chart form kept before saved people; read once and moved into people. */
  oldChartForm: 'bazi.chartForm.v1',
  /** Flying Stars' old per-person gender choice; removed on load. */
  oldFlyingStarsGender: 'bazi.flyingstars.gender.v1',
  myChart: 'bazi.myChart.v1',
  shared: 'bazi.shared.v1',
  /**
   * The dream diary: what each person wrote about their dreams (src/people/dreamDiary.ts). It stays on
   * the device and goes only into the file people save themselves. Added 22 December 2026 (J32).
   */
  dreamDiary: 'bazi.dreamDiary.v1',
  /** Saved people, promises, diary, names or numbers that couldn't be read, as they were found (core/store/saved.ts): a list of { key, text, at }. Added 23 December 2026 (J125). */
  unread: 'bazi.unread.v1',
  // How the app looks
  lang: 'bazi.lang.v1',
  /** The years the app is shown in, พ.ศ. or ค.ศ. (src/i18n/years.ts); missing means the language's own. Added 22 December 2026. */
  years: 'bazi.years.v1',
  readingMode: 'bazi.readingMode.v1',
  /** The older single-art choice on the Readings tab; still read by groups.ts. */
  system: 'bazi.system.v1',
  group: 'bazi.group.v1',
  groupOpen: 'bazi.groupOpen.v1',
  // Calendars
  calendarArt: 'bazi.calendarArt',
  /** The Calendar tab's view: 'plain' (your month in plain words, the default) or 'arts' (each art's calendar). Added 17 December 2026 (J15). */
  calendarView: 'bazi.calendarView.v1',
  calendarSettings: 'bazi-calendar-settings',
  thaiCalendar: 'bazi.thaiCalendar',
  westernCalendar: 'bazi.westernCalendar',
  ninestarCalendar: 'bazi.ninestarCalendar',
  /** The month open in Sukuyō's calendar. Added 22 December 2026 (J92). */
  sukuyoCalendar: 'bazi.sukuyoCalendar',
  burmeseCalendar: 'bazi.burmeseCalendar',
  tibetanCalendar: 'bazi.tibetanCalendar',
  /** The month open in the Java and Bali calendar (J61). */
  javaBaliCalendar: 'bazi.javaBaliCalendar',
  sajuCalendar: 'bazi.sajuCalendar',
  numerologyCalendar: 'bazi.numerologyCalendar',
  flyingstarsCalendar: 'bazi.flyingstarsCalendar',
  ziweiCalendar: 'bazi.ziweiCalendar',
  vedicCalendar: 'bazi.vedicCalendar',
  vedicCalendarPlace: 'bazi.vedicCalendarPlace',
  // Per-art choices and data
  vedicStyle: 'bazi.vedicStyle',
  /** Set once the person has closed the box that says how Indian astrology differs from ดวงไทย (arts/vedic/ThaiDiffers.tsx). Added 22 December 2026 (J95). */
  vedicVsThai: 'bazi.vedicVsThai.v1',
  westernHouses: 'bazi.westernHouses',
  flyingstarsHomes: 'bazi.flyingstars.homes.v1',
  numerologyNames: 'bazi.numerologyNames.v1',
  // Pages
  /** Which reminders are on, at what time, and for what kind of good day (src/reminders/settings.ts). Nothing is on until someone turns it on. Added 22 December 2026 (J40). */
  reminders: 'bazi.reminders.v1',
  /** The phone numbers, plates and house numbers a person is comparing on Lucky numbers, per person. Bank accounts are never kept. Added 22 December 2026 (J27). */
  numberLists: 'bazi.numberLists.v1',
  goodDaysArt: 'bazi.goodDaysArt',
  today: 'bazi.today.v1',
  yearAhead: 'bazi.yearahead.v1',
  match: 'bazi.match.v1',
  calendarExport: 'bazi.calendarExport.v1',
  /** The tradition the user follows most, when the arts are combined (core/agree); missing means none. Added 16 December 2026. */
  tradition: 'bazi.tradition.v1',
  /** What to see across the whole app: everything, a family, a culture or one art, and whether to combine the arts (src/shared/lens/lens.ts). Added 21 December 2026 (J16). */
  lens: 'bazi.lens.v1',
  /** What each person said to the arts that came after the first nine: 'added' or 'left' (src/shared/lens/newArts.ts). Added 22 December 2026 (J99). */
  newArts: 'bazi.newArts.v1',
  /** Whose "your helping element has changed" note has been read (src/arts/bazi/HelpChangeNote.tsx): person ids. Added 22 December 2026 (J81). */
  helpChange: 'bazi.helpChange.v1',
  /** The peoples whose customs (festivals, charms, signs, places) a person follows without their fortune arts: a list of ids from systems/regions.ts (src/shared/lens/customs.ts). Added 22 December 2026 (J100). */
  customs: 'bazi.customs.v1',
  /** The region whose customs the Thai day rules follow (src/shared/thaiRegion/): 'chiangmai' (the north) or 'isan'; missing means none. Added 22 December 2026 (J66, J57). */
  thaiRegion: 'bazi.thaiRegion.v1',
  /** "Where I live now": the town whose hours Today, the Indian calendar and Good days use (src/shared/homeTown/). Missing means none. Added 22 December 2026 (J93). */
  homeTown: 'bazi.homeTown.v1',
  /** Which art fills Home's "Your day" card when several are chosen and not combined. Added 22 December 2026 (J30). */
  homeArt: 'bazi.homeArt.v1',
  /** The weekday of birth picked on Home by someone with no birth date saved, for the day's colours: 1 Sunday to 7 Saturday, 8 Wednesday night. Added 22 December 2026 (J76). */
  birthWeekday: 'bazi.birthWeekday.v1',
  /**
   * Fortune telling's last art and its cast histories. Fortune telling was taken
   * out on Po's request (16 December 2026), so nothing reads or writes these now.
   * They stay listed so the names are never used for something else, and what
   * people saved under them is left alone.
   */
  fortuneArt: 'bazi.fortune.art.v1',
  plumHistory: 'bazi.plum.history.v1',
  liuyaoHistory: 'bazi.liuyao.history.v1',
  learn: 'bazi.learn.v1',
  /** The vows people keep (บนไว้ / แก้บน), one list for everyone, each under its person (src/people/vows.ts). Added 22 December 2026 (J35). */
  vows: 'bazi.vows.v1',
  /** The size of the letters in the chants (src/pages/chants/chantSize.ts). Added 22 December 2026 (J35). */
  chantSize: 'bazi.chantSize.v1',
  /** When "Later" was tapped on the card about a new Android app (src/install/NewApkCard.tsx), in milliseconds. Added 23 December 2026 (J122). */
  newApkLater: 'holy-moo.newApkLater',
} as const

export type StorageKey = (typeof KEYS)[keyof typeof KEYS]

/** Every key, for the test that guards the list. */
export const ALL_KEYS: readonly StorageKey[] = Object.values(KEYS)
