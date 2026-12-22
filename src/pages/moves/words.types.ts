// The shape of the words in words.ts and words.th.ts, as a type only.
import type { MoveMark, Mover } from '../../arts/planetMoves.ts'

export interface MovesWords {
  planet: Record<Mover, string>
  /** The twelve signs, เมษ first. */
  signs: readonly string[]
  title: string
  intro: string
  notice: string
  cowAlt: string
  /** "Jupiter moves into Leo", or back into it. */
  moves: (planet: string, sign: string, back: boolean) => string
  next: string
  latest: string
  /** "22 December 2026, 10:25 Thai time" after the date itself. */
  at: (time: string) => string
  /** The clock time alone, in the list of dates. */
  hour: (time: string) => string
  count: (days: number) => string
  backNote: (planet: string) => string
  nowTitle: string
  /** "in Cancer until 9 Feb 2027". */
  nowIn: (sign: string, until: string | null) => string

  ownTitle: (name: string) => string
  ownBasis: (sign: string) => string
  signTitle: (sign: string) => string
  mark: Record<MoveMark, string>
  about: (part: string, until: string | null) => string
  from: (date: string, sign: string) => string
  term: (house: number) => string
  strong: (planet: string, sign: string) => string
  careYear: (planet: string, until: string) => string
  careYearTwelve: (planet: string, until: string) => string
  luckyYearTwelve: string
  near: (minutes: number, when: 'earlier' | 'later', sign: string) => string
  seeSign: (sign: string) => string
  whose: string
  ofPerson: (name: string) => string
  risingPick: string

  noTimeTitle: string
  noTime: string
  noPlace: string
  nobody: string
  addTime: string
  addBirth: string
  pickTitle: string
  pickText: string

  datesTitle: string
  datesIntro: (year: number) => string
  noMove: (planet: string, year: number, sign: string, until: string | null) => string
  noMoveOther: (date: string) => string
  allOf: (planet: string) => string
  done: string

  whyTitle: string
  why: readonly string[]
  bothTitle: string
  bothMove: string
  bothThai: string
  bothOther: string
  none: string

  doTitle: string
  doLines: readonly string[]
  toRahuChant: string
  toRahuTemple: string
  sources: string

  /** On Home, in the season card. */
  homeOwn: (part: string) => string
  homeNoTime: string
  homeButton: string
}
