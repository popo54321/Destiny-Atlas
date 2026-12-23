// What the people file holds of everything the app saves (J125). With Android's cloud backup off (Po,
// 23 December 2026), the file is the only way to a new phone, so every storage key has to say here
// whether it goes in, and why not when it doesn't. The type and fileParts.test.ts ask it of a new key.
import { KEYS, isRecord, read, retake, type StorageKey } from '../core/store/index.ts'

/**
 * - `person`: a person's own details, writing or measuring, joined person by person.
 * - `choice`: how someone wants the app, taken only on a device where nobody is filled in yet, so that
 *   opening a friend's file never changes anyone's settings.
 * - Anything else is the reason it stays behind.
 */
export const IN_FILE: Record<keyof typeof KEYS, 'person' | 'choice' | (string & {})> = {
  people: 'person',
  vows: 'person',
  dreamDiary: 'person',
  numerologyNames: 'person',
  numberLists: 'person',
  flyingstarsHomes: 'person',

  lang: 'choice',
  years: 'choice',
  lens: 'choice',
  newArts: 'choice',
  customs: 'choice',
  tradition: 'choice',
  thaiRegion: 'choice',
  homeTown: 'choice',
  reminders: 'choice',
  chantSize: 'choice',
  readingMode: 'choice',
  homeArt: 'choice',
  vedicStyle: 'choice',
  westernHouses: 'choice',

  myChart: 'worked out again from the person',
  unread: 'text that could not be read; it has a file of its own',
  oldChartForm: 'moved into people long ago',
  oldFlyingStarsGender: 'no longer used',
  shared: 'no longer used',
  fortuneArt: 'fortune telling was taken out; nothing can show it',
  plumHistory: 'fortune telling was taken out; nothing can show it',
  liuyaoHistory: 'fortune telling was taken out; nothing can show it',
  birthWeekday: 'only for someone with no birth date yet',
  helpChange: 'a note already read',
  vedicVsThai: 'a note already closed',
  newApkLater: 'about the app on this phone',
  learn: 'the article last open',
  system: 'the page last open',
  group: 'the page last open',
  groupOpen: 'the page last open',
  calendarArt: 'the page last open',
  calendarView: 'the page last open',
  goodDaysArt: 'the page last open',
  today: 'the filters of a page',
  yearAhead: 'the filters of a page',
  match: 'the filters of a page',
  calendarExport: 'the filters of a page',
  vedicCalendarPlace: 'the filters of a page',
  calendarSettings: 'the month last open',
  thaiCalendar: 'the month last open',
  westernCalendar: 'the month last open',
  ninestarCalendar: 'the month last open',
  sukuyoCalendar: 'the month last open',
  burmeseCalendar: 'the month last open',
  tibetanCalendar: 'the month last open',
  javaBaliCalendar: 'the month last open',
  sajuCalendar: 'the month last open',
  numerologyCalendar: 'the month last open',
  flyingstarsCalendar: 'the month last open',
  ziweiCalendar: 'the month last open',
  vedicCalendar: 'the month last open',
}

const CHOICES: StorageKey[] = (Object.keys(KEYS) as (keyof typeof KEYS)[]).filter((k) => IN_FILE[k] === 'choice').map((k) => KEYS[k])
/** No choice is longer than this, so nothing else can come in as one. */
const LONGEST = 5000

/** The choices made on this device, as they are saved. */
export const choicesHere = (): Record<string, string> => Object.fromEntries(CHOICES.flatMap((k) => { const v = read(k); return v === null ? [] : [[k, v]] }))

/** Takes the choices of a file. Each is checked by its own store when it is read, as after any damage. Says whether there were any. */
export function takeChoices(file: unknown): boolean {
  if (!isRecord(file)) return false
  const found = CHOICES.flatMap((k) => { const v = file[k]; return typeof v === 'string' && v.length <= LONGEST ? [[k, v] as const] : [] })
  if (found.length) retake(found)
  return found.length > 0
}
