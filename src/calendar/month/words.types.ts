// The shape of the month grid's words (words.ts and words.th.ts), as a type only, so the two
// files need not import each other. ROADMAP J19.
import type { CultureId } from '../../arts/ids.ts'

export interface MonthGridWords {
  /** The cultures, as the "Dates from" choice names them. */
  culture: Record<CultureId, string>
  /** What the small date under each day is, for the line above the grid. */
  smallDate: Record<CultureId, string>

  // Thai lunar calendar
  thaiShort: (waxing: boolean, day: number) => string
  /** The month's name on its first day. `label` is the Thai lunar month as suriyayatra spells it (เดือนอ้าย, เดือน 3). */
  thaiMonthStart: (month: number, secondEighth: boolean, label: string) => string
  /** `label` is the whole Thai lunar date (ขึ้น 5 ค่ำ เดือนอ้าย). */
  thaiFull: (waxing: boolean, day: number, month: number, secondEighth: boolean, label: string) => string
  holyDay: string
  holyNote: string

  // Chinese lunar calendar
  /** Before a small date in an extra month: "leap 6.5". */
  leapShort: string
  cnFull: (month: number, day: number, leap: boolean) => string
  cnFirst: string
  cnFifteenth: string
  season: (name: string) => string
  koSeason: (name: string) => string

  // Korean lunar calendar
  koFull: (month: number, day: number, leap: boolean) => string
  koHoliday: (name: string, publicHoliday: boolean) => string
  koMove: string

  // Japanese
  rokuyo: (word: string, text: string) => string
  jaOld: (month: number, day: number, leap: boolean) => string
  /** A day officer's line: what the old almanac says the day is for. */
  jaOfficer: (text: string) => string
  /** What the kanji and the small labels on the Japanese grid mean, above the list of them. */
  jaKey: string

  // Burmese calendar
  buMoon: { full: string; new: string }
  buNew: string
  buExpected: string

  // Tibetan calendar
  tiMonth: (month: number) => string

  // Hindu calendar
  inShort: (waxing: boolean, day: number) => string
  inFull: (waxing: boolean, day: number, month: string, extra: boolean) => string
  inMonths: string[]
  inSpecial: Record<'Ekadashi' | 'Purnima' | 'Amavasya', { label: string; note: string }>
  inWhere: string

  // The Moon (Western)
  moonPhase: string[]
  moonFull: (phase: string, lit: number) => string

  /** The day panel's part with the Chinese almanac's words for the person. */
  chineseTitle: string
}
