// The shape of Mahabote's words (words.ts in English, words.th.ts in Thai).
import type { House, PairAnswer, PairList } from './mahabote.ts'

export interface HouseWords {
  /** The plain title: the only name for the house on a card, a picture or a chart. Ours, not a translation. */
  title: string
  /** One or two words for its box on the chart. */
  box: string
  /** What its people are like, from lines at least two teachers share; then one thing to do, which is ours. */
  is: string
  todo: string
  /** Two lines that only Nyein Aye Lu gives: money, then people. As many for every house. */
  adds: [money: string, people: string]
  /** The old name and what the word means, for Details. The same second sentence follows for all seven. */
  name: string
  /** Readings by subject, work: the shared line, then the app's own advice. */
  work: string
  workTodo: string
  /** A year in this house: a short title and, where there is one, what to do. */
  year: string
  yearTodo?: string
}

export interface MahaboteWords {
  house: Record<House, HouseWords>
  /** After every house name, the same words for all seven. */
  nameNote: string
  /** By weekday, 0 Sunday to 6 Saturday. */
  weekday: readonly string[]
  weekdayShort: readonly string[]
  /** By Burmese birth day, 0 to 7 with Wednesday in two. */
  birthDay: readonly { on: string; corner: string; animal: string }[]
  reading: {
    system: string
    house: { title: string }
    year: { title: string; until: (title: string, date: string) => string; next: (title: string) => string; shared: (weekday: string) => string }
    corner: { title: string; about: string; yours: (corner: string, animal: string) => string; either: (a: string, b: string) => string }
    adds: string
    other: { title: string; festival: (title: string) => string; sunrise: (title: string) => string }
    how: { title: string; plain: string; steps: (year: number, remainder: number, weekday: string) => string; teachers: string; unread: string; lifePeriods: string }
    outside: string
  }
  view: { title: string; chart: string; intro: string; you: string; yours: (box: string, weekday: string) => string; bornOn: (weekday: string) => string; besideThai: string }
  days: {
    good: string
    slow: string
    morning: string
    afternoon: string
    /** The same marks with no "today", for the calendar and Export. */
    mark: Record<'good' | 'slow' | 'untilNoon' | 'afterNoon' | 'none', string>
    cell: Record<'good' | 'slow' | 'untilNoon' | 'afterNoon', string>
    ownDay: string
    none: string
    noneWord: string
    noRule: string
    noRuleWord: string
    wholeDay: string
    split: string
    before: string
    after: string
    monthGood: (month: string) => string
    lent: string
    monthNone: string
    naga: Record<'east' | 'south' | 'west' | 'north', string>
    north: string
    expected: string
  }
  match: {
    label: Record<PairAnswer | 'depends', string>
    answer: Record<PairAnswer, string>
    noPartner: string
    otherBond: string
    depends: string
    ifBorn: (name: string, half: 'before' | 'after') => string
    talk: string
    born: (a: string, da: string, b: string, db: string) => string
    list: Record<PairList, string>
    lists: (names: string[]) => string
    thai: string
  }
  yearCard: { heading: string; intro: (weekday: string) => string; notes: string[]; turns: string; turnsText: (title: string) => string }
  calendar: {
    title: string
    help: string
    year: string
    month: string
    range: string
    date: string
    full: string
    newMoon: string
    art: string
  }
  together: { year: string; corner: string; either: string }
}
