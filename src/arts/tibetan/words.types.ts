// The shape of the Tibetan art's words (words.ts in English, words.th.ts in Thai).
import type { DayEl, Dir, DirUse, El, Force, Pair, Result, Seat } from './tibetan.ts'

export interface TibetanWords {
  element: Record<El, string>
  /** Keywords the source gives an element. */
  elementIs: Record<El, string>
  /** By animal, 0 the Mouse: the name, traits both sources share, and a kindly growing point. */
  animals: readonly { name: string; is: string; grow: string; aka?: string }[]
  /** "Earth Horse". */
  sign: (element: string, animal: string) => string
  /** "the Earth Horse year". */
  yearName: (sign: string) => string
  force: Record<Force, { name: string; about: string; short: string; term: string; lines: Record<Result, string>; more?: string }>
  result: Record<Result, string>
  /** Why each result: how the two elements meet. */
  why: Record<Result, string>
  pebbles: (white: number, black: number) => string
  colours: readonly string[]
  list: (xs: readonly string[]) => string
  /** `later`: said of a year still to come. */
  opening: { best: (list: string, later?: boolean) => string; gently: (list: string) => string; gentlyRest: string; small: string }
  tendency: string
  careful: { title: string; own: string; opposite: string; also: string; from: (date: string, text: string) => string; clash: string; prayers: string }
  tooYoung: string
  outside: string
  reading: {
    system: string
    title: string
    sign: { title: string; sheep: string; traits: string; element: (el: string, is: string) => string; forces: string; iron: string; number: (n: number, colour: string) => string; sameStar: string }
    year: { title: (from: string, to: string) => string; compare: (force: string, term: string, mine: string, theirs: string, why: string, line: string) => string; next: (date: string, opening: string) => string; everyone: string; flags: string }
    days: { title: string; best: string; good: string; light: string; bestText: string; goodText: string; lightText: string; from: string; plain: (best: string, good: string, light: string) => string }
    others: { title: string; dawn: (sign: string) => string; calendar: (year: number, sign: string, other: string) => string; astrologers: (sign: string, until: string, other: string) => string; also: string }
    how: { title: string; plain: string[]; more: string[] }
  }
  view: {
    pebbleTitle: string
    pebbleIntro: string
    pebbleKey: string
    yours: string
    years: string
    seatTitle: string
    seatIs: (seat: string) => string
    counted: string
    less: (list: string) => string
    noNeed: string
    fengshui: string
    ninestar: string
    mongolian: string
    mongolianLink: string
  }
  seat: Record<Seat, string>
  dir: Record<Dir, string>
  use: Record<DirUse, { name: string; text: string }>
  weekday: readonly string[]
  weekdayShort: readonly string[]
  days: {
    pair: Record<Pair, { cell: string; text: string; mark: string }>
    dayElement: Record<DayEl, string>
    pairTerm: (weekday: string, moon: string) => string
    suits: string
    best: (weekday: string) => string
    good: (weekday: string) => string
    light: (weekday: string) => string
    /** The handbook's lists, by event. */
    event: Record<'move' | 'travel' | 'wedding', string>
    weekdayGood: (weekday: string, event: string) => string
    weekdayBad: (weekday: string, event: string) => string
    dateGood: (day: number, event: string) => string
    dateBad: (day: number, event: string) => string
    animalGood: (animal: string, event: string) => string
    animalBad: (animal: string, event: string) => string
    handbook: string
    toward: Record<'mon' | 'wed' | 'thu' | 'fri' | 'monkey', string>
    wedding: string
    wholeDay: string
    noRule: string
    noRuleWord: string
    quietWord: string
    lessWord: string
  }
  match: { headline: string; tie: string; solo: string; row: Record<Exclude<Force, 'spirit'>, string>; case: Record<'feeds' | 'differs' | 'easy' | 'same', string>; more: string; terms: (a: string, b: string) => string }
  yearCard: { heading: string; intro: (sign: string) => string; title: (sign: string) => string; turns: string; turnsText: (sign: string) => string; notes: string[] }
  calendar: { title: string; help: string; forYou: (name: string) => string; year: string; month: string; range: string; date: string; firstOf: (month: number) => string; you: string; suits: string; art: string }
  together: { best: string; gently: string; weekday: string; year: string; small: string }
  subject: { until: (date: string) => string; money: Record<Result, string>; sameForce: string }
}
