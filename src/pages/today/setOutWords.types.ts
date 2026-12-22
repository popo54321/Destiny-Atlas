// The words of "When to set out" (SetOut.tsx) and of its row on Home, as a type only.
import type { Mark } from '../../arts/thaiRules.ts'

export interface SetOutWords {
  /** Home's row. */
  row: string
  nowUntil: (end: string) => string
  stretch: (from: string, to: string, tomorrow: boolean) => string
  nextGood: string
  see: string
  /** The card on Today, and on another day's reading. */
  title: string
  titleThatDay: string
  now: string
  /** What the running time means. `then` is when the next ordinary or better time starts. */
  says: Record<Mark, (then: string) => string>
  until: (end: string) => string
  /** A clock time, on the next day when it is. */
  at: (time: string, tomorrow: boolean) => string
  next: string
  short: Record<Mark, string>
  justGo: string
  sleepy: string
  drive: string
  phoneClock: string
  beforeSix: (weekday: string) => string
  both: (times: string[]) => string
  bothNote: string
  /** The fold's title, by what is in it. */
  fold: Record<'tonight' | 'tomorrow' | 'daytime' | 'thatNight', string>
  signs: string
  /** The box the old table leaves empty. */
  blank: string
  about: string
  twoTables: string
}
