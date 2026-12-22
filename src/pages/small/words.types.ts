// The shape of the words in words.ts and words.th.ts, as a type only.
import type { VerseTone } from '../../sections/small/tojeong.ts'

export interface SmallWords {
  sources: string
  seven: {
    title: string
    note: string
    intro: string
    goodTitle: string
    careTitle: string
    goodNote: string
    careNote: string
    /** "Yourself, your partner and people who help you". */
    join: (areas: string[]) => string
    /** Before the advice where two or more places ask for care. */
    slowly: string
    noGood: string
    gridTitle: string
    rows: { day: string; month: string; year: string; sums: string }
    gridNote: string
    born: (weekday: string, month: string, animal: string) => string
    weekdays: readonly string[]
    month: (month: number, second: boolean) => string
    animals: readonly string[]
    dayBefore: string
    noTime: string
    ending: string
  }
  maya: {
    title: string
    note: string
    head: (number: number, name: string) => string
    means: (sign: string) => string
    names: (kiche: string, yucatec: string) => string
    day: string
    born: string
    next: (date: string) => string
    today: (number: number, name: string) => string
    newRound: (date: string) => string
    respectTitle: string
    respect: readonly string[]
    count: string
  }
  book: {
    title: string
    note: string
    intro: string
    /** The group of year buttons. */
    pickYear: string
    yearHead: (year: number) => string
    from: (date: string) => string
    doTitle: string
    tone: Record<VerseTone, string>
    howTitle: string
    verse: string
    how: (r: { month: number; day: number; age: number; upper: number; middle: number; lower: number; code: number }) => string
    ages: string
    shortMonth: string
    leapMonth: string
    aboutTitle: string
    about: readonly string[]
    belief: string
  }
}
