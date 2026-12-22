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
    rows: { day: string; month: string; year: string }
    /** The nine rows (J79): the short name of each, for the table and the picture. */
    nine: readonly string[]
    columnsNote: string
    placesTitle: string
    sumsTitle: string
    sumsNote: string
    late: { eight: string; nine: string }
    share: string
    pictureOver: string
    /** Before the parts of life that help each other, on the picture. */
    shareGood: string
    gridNote: string
    born: (weekday: string, month: string, animal: string) => string
    weekdays: readonly string[]
    month: (month: number, second: boolean) => string
    animals: readonly string[]
    dayBefore: string
    noTime: string
    ending: string
  }
  /** What the list of small arts needs of the three Maya cards. Everything else is in mayaWords.ts, fetched with them. */
  maya: Record<'title' | 'note' | 'todayTitle' | 'todayNote' | 'yearTitle' | 'yearNote', string>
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
