// The shape of the trip planner's words, as a type only (words.ts, words.th.ts).
import type { YMD } from '../../../core/time/index.ts'
import type { Side } from './bearing.ts'
import type { Length, Level, State } from './plan.ts'

export interface TripWords {
  title: string
  term: string
  /** The link at the top of the reading that goes to the planner. */
  jump: string
  intro: string
  home: string
  homeNote: string
  homeMissing: string
  /** The birth place in the list of towns, when it isn't one of them. */
  birthPlace: (name: string) => string
  thailand: string
  length: string
  lengths: Record<Length, string>
  to: string
  anywhere: string
  directions: string
  counts: Record<Level, string>
  side: Record<Side, string>
  distance: (o: { town: string; home: string; side: Side; km: number }) => string
  towards: (side: Side) => string
  edge: (a: Side, b: Side) => string
  tooNear: (town: string) => string
  range: (from: YMD, to: YMD) => string
  setOff: (days: YMD[]) => string
  moveIn: (days: YMD[]) => string
  keepShort: (why: string[]) => string
  head: Record<Exclude<State, 'care'>, string>
  dayHead: string
  noDay: string
  /** The year is against the direction for as far as the planner looks. */
  yearAgainst: (why: string[]) => string
  clearMonths: string
  noTime: string
  noMove: string
  detour: string
  centre: (until: YMD) => string
  turns: (from: YMD, why: string[], move: boolean) => string
  goodSides: Record<Length, string>
  noSides: string
  soonest: (days: YMD[]) => string
  towns: (names: string[]) => string
  how: string
  howText: string[]
}
