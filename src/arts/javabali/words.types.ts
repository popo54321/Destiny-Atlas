// The shape of the Java and Bali words (words.ts in English, words.th.ts in Thai).
import type { Island } from './birth.ts'

/** A pair of weekday and market day: 0 Sunday to 6 Saturday, then L Legi, P Pahing, N Pon, W Wage, K Kliwon. */
export type PairKey = `${0 | 1 | 2 | 3 | 4 | 5 | 6}${'L' | 'P' | 'N' | 'W' | 'K'}`
/** What a list says of people born on a day: the side that stands out, and what may need care ('' where it names nothing). */
export type Sides = readonly [good: string, care: string]
export type LineSubject = 'work' | 'money' | 'family'
/** The eight results of the couple sum: what is left after dividing by 9, with 1 read as 0. */
export type CoupleResult = 0 | 2 | 3 | 4 | 5 | 6 | 7 | 8
export type Step = 'act' | 'ahead' | 'slow' | 'quiet'

export interface JavaBaliWords {
  /** The two lists. A line belongs to its own island and is looked up by that island's birth day. */
  lists: Record<Island, Record<PairKey, Sides>>
  /** Work, money and family, only for the days that have a line. */
  lines: Record<LineSubject, Partial<Record<PairKey, Partial<Record<Island, string>>>>>
  subject: Record<LineSubject, string>
  /** Java: by weekday from Sunday, and by market day from Pahing. */
  weekday: readonly string[]
  market: readonly string[]
  /** Java: the market day's colour and side of the sky, from Pahing. */
  colour: readonly string[]
  side: readonly string[]
  island: Record<Island, string>
  reading: {
    title: string
    two: string
    intro: string
    same: string
    why: { head: string; java: string; bali: string; both: string; right: string }
    dateOnly: string
    noTime: Record<Island, (day: string) => string>
    near: (a: string, b: string) => string
    byClock: string
    range: string
    list: Record<Island, { title: string; from: (day: string) => string; credit: string }>
    good: string
    care: string
    noCare: string
    disagree: string
    old: string
    differ: string
    other: { title: (day: string) => string; line: string }
    more: { title: string; colour: (colour: string, side: string) => string }
    count: { title: string; today: (step: string) => string; next: (date: string) => string; usual: string; from: string; names: string }
    again: { title: string; java: (date: string) => string; bali: (date: string) => string; range: Record<Island, string> }
    how: { title: string; names: Record<Island, (day: string, local: string) => string>; number: (n: number) => string; week: (week: string) => string; when: Record<Island, string>; family: string; lists: string; couples: string; left: string }
  }
  grid: { title: string; note: string; you: string }
  step: Record<Step, { head: string; say: string }>
  days: {
    names: (java: string, bali: string) => string
    sameName: (day: string) => string
    sunset: string
    clothing: string
    food: string
    luck: string
    another: string
    expert: string
    whole: string
    anotherWord: string
    noRuleWord: string
    noMarkWord: string
    noRule: string
    noMark: string
    daily: { why: string; best: string; bestSmall: string; bestWhy: string; how: string }
  }
  match: {
    result: Record<CoupleResult, { head: string; says: string; ask: string }>
    asks: (question: string) => string
    days: (a: string, da: string, b: string, db: string) => string
    fixed: readonly [string, string]
    rival: string
    depends: string
    dependsSay: (heads: string[]) => string
    others: string
    othersWord: string
    outside: string
  }
  calendar: {
    title: string
    year: string
    month: string
    range: string
    top: Record<Island, string>
    opening: { good: string; best: string; another: string; label: string; cell: string }
    colour: string
    week: string
    number: string
    moon: string
    moonRange: string
    count: string
    noPerson: string
    yourDay: string
    yourDayCell: string
  }
  together: Record<Island | 'next', string>
  whole: string
}
