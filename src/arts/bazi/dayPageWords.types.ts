// The shape of the words in dayPageWords.ts and dayPageWords.th.ts, as a type only.
import type { S } from '../thai/thai.ts'
import type { DayStar, DayTone } from './dayPage.ts'

export interface DayPageWords {
  tone: Record<DayTone, string>
  /** Whose birth years the day clashes with. */
  notFor: (animal: string, years: string[]) => string
  strongest: (years: string[]) => string
  earlyBirth: string
  goodFor: string
  avoid: string
  /** The almanac names a few things and rules out the rest. */
  nothingElse: string
  more: string
  allGood: string
  allAvoid: string
  /** For the person, on a day that clashes with their birth year or birth day. */
  clashYear: Record<'animal' | 'strong', string>
  clashDay: string
  meets: string
  hoursHelp: string
  hour: Record<'good' | 'fair' | 'poor', string>
  ways: string
  money: (dir: string) => string
  joy: (dir: string) => string
  help: (dir: string) => string
  carTip: (dir: string) => string
  /** 煞: about building and digging, not about which way to face. */
  dig: (dir: string) => string
  strong: string
  star: Record<DayStar, string>
  next: (name: string, date: string, time: string) => string
  change: { month: string; year: string; middle: string }
  thaiTitle: string
  /** The weekday's name, and what it is all through this Thai year. */
  thai: Record<S.KalaKey, (weekday: string) => string>
  differ: string
  full: string
}
