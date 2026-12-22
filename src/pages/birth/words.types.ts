// The shape of the words in words.ts and words.th.ts, as a type only.
import type { ThaiClash } from '../../sections/birth/chong.ts'

export interface BirthWords {
  /** A year as people write it: 2027, or 2570 in Thai. */
  year: (y: number) => string
  weekdays: readonly string[]
  months: readonly string[]
  /** "Saturday 6 February 2027". */
  date: (weekday: string, day: number, month: string, year: string) => string
  /** "Year of the Dog", "ปีจอ". */
  animalYear: (animal: string) => string
  adjust: string
  animalPick: string
  /** The choice that goes back to the person's own animal or day. */
  mine: (name: string) => string
  addBirth: string
  sources: string
  /** The clash-year page. */
  chong: {
    title: string
    intro: string
    notice: string
    cowAlt: string
    prev: string
    next: string
    summary: (animal: string, year: string) => string
    pickTitle: string
    pickText: string
    head: (kind: ThaiClash | 'chinese' | null, year: string, animal: string) => string
    none: string
    chineseOnly: string
    span: (from: string, to: string, animal: string) => string
    chineseSays: string
    chineseNothing: string
    listsTitle: string
    listsIntro: string
    thaiList: string
    chineseList: string
    /** The full clash graded by birth year, as Chinese almanac books do (J82). */
    grades: (o: { animal: string; strongest: string[]; next: string[]; rest: string[] }) => string
    you: string
    onlyThai: (names: string) => string
    onlyChinese: (names: string) => string
    thaiNote: string
    careTitle: string
    doTitle: string
    /** The same, folded, when the animal is clear of the clash. */
    doForOthers: string
    when: (from: string, to: string) => string
    steps: string
    merit: string
    temples: string
    friendsTitle: (animal: string) => string
    partner: string
    goodFriends: string
    across: string
    friction: string
    frictionNote: string
    laterTitle: string
    whichTitle: string
    which: readonly string[]
    bornBefore: (date: string, animal: string) => string
    spring: (animal: string) => string
    showAs: (animal: string) => string
    thaiChart: (animal: string) => string
    certificate: (animal: string) => string
    redThread: string
  }
  /** The unlucky ages, on the clash-year page (ROADMAP J44). */
  ages: {
    toChong: string
    toAges: string
    title: string
    intro: string
    calm: string
    noBirth: string
    thaiTitle: string
    thaiTerm: string
    thaiNow: (age: number) => string
    thaiFull25: string
    thaiClear: (running: number) => string
    thaiNext: (age: number, from: string, to: string) => string
    thaiPast: string
    thaiCount: string
    thaiFull: (from: string, to: string) => string
    thaiOthers: string
    goingOn: (age: number) => string
    span: (from: string, to: string) => string
    japanTitle: string
    japanTerm: string
    sexLabel: string
    sex: Record<'male' | 'female', string>
    part: Record<'before' | 'main' | 'after', string>
    japanNow: (part: 'before' | 'main' | 'after', age: number, year: string) => string
    japanClear: (counted: number, year: string) => string
    japanNext: (from: string, to: string, age: number) => string
    japanCount: string
    japanAge: (age: number) => string
    great: string
    some: string
    varies: string
    whichAges: string
    doTitle: string
    notInChoice: string
    showBoth: string
  }
  /** The birthday page. */
  day: {
    title: string
    intro: string
    notice: string
    cowAlt: string
    summary: (day: string, animal: string) => string
    pickTitle: string
    pickText: string
    dayPick: string
    born: (day: string) => string
    rounds: (n: number) => string
    roundsNote: string
    colour: string
    look: string
    story: string
    prayerTitle: string
    first: string
    short: (n: number) => string
    soundKey: string
    means: string
    shortMeans: string
    full: string
    fullNote: (n: number) => string
    beforeDawn: (day: string) => string
    noTime: string
    wednesday: string
    wednesdayNoTime: string
    see: (day: string) => string
    chediTitle: (animalYear: string) => string
    openPlace: string
    /** Near the turn of the year: how the app counts, then each other way that gives another animal. */
    byAstrologers: (date: string, animal: string) => string
    byNewYear: (animal: string, place: string) => string
    byCertificate: (animal: string) => string
    byNorth: (animal: string, place: string) => string
    allChedis: string
    toItipiso: string
    toChants: string
    toChong: string
  }
  /** On Year ahead: the line and button that open the clash-year page. */
  fromYearAhead: { text: string; button: string }
}
