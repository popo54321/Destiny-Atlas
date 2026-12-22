// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other. The words of the number checks are in src/shared/numbers.
import type { CompareKind, Place } from '../../sections/names/check.ts'

export interface NamesWords {
  title: string
  intro: string
  notice: string
  cowAlt: string
  /** The name part's button; the other parts take theirs from the number checker. */
  name: string
  birthDay: string
  /** The line beside Adjust: the birth day the checks use (ROADMAP J20). */
  bornOn: (day: string) => string
  /** The option that takes the birth day from the person chosen in the header. */
  fromPerson: (name: string, day: string) => string
  dayNote: string
  /** Each place in everyday words: a short name and what it stands for. */
  place: Record<Place, { name: string; means: string }>

  // The name check
  thaiName: string
  namePlaceholder: string
  typeAName: string
  titleLeftOut: (title: string) => string
  noBad: (day: string) => string
  hasBad: (letters: string, n: number, day: string) => string
  /** Between two numbers. */
  or: string
  fixLetters: (letters: string) => string
  fixNickname: (luck: string, power: string) => string
  fixSurname: (letters: string) => string
  fixSoft: string
  fixTotal: (name: string, n: number) => string
  fixWhole: (n: number) => string
  fixTotalDo: (totals: string) => string
  fixFeel: (n: number) => string
  saveTo: (name: string) => string
  saved: (name: string) => string
  alreadySaved: (name: string) => string
  saveNote: string
  eachLetter: string
  firstTitle: string
  firstGood: (ch: string, place: string) => string
  firstFine: (ch: string, place: string) => string
  firstBad: (ch: string) => string
  firstRule: (power: string, luck: string) => string
  firstMethod: string
  nameNumber: string
  nameNumberIs: string
  parts3: { given: string; surname: string; both: string }
  partTotal: (label: string, text: string, n: number) => string
  nameNumberMethod: string
  skipped: (chars: string) => string
  feelTitle: string
  feelIs: (name: string, sum: number, n: number) => string
  feelOther: (n: number, grade: string) => string
  feelMethod: string
  yourLetters: (day: string) => string
  yourLettersNote: string
  vowels: string
  oNote: string
  softNote: string
  howName: string
  howNameText: string[]
  pickDayFirst: string

  // Several side by side
  compareTitle: Record<CompareKind, string>
  compareIntro: (max: number) => string
  compareAdd: (text: string) => string
  compareLabel: string
  comparePlaceholder: Record<CompareKind, string>
  compareResult: string
  compareTap: string
  compareUnread: (text: string) => string
  compareKept: string
  rowPairs: (n: number) => string
  rowTotal: (n: number, grade: string | null) => string
  rowDigitLast: (d: number) => string
  rowDigitMiddle: (d: number) => string
  rowDigitPrefix: (d: number) => string
  rowDigit: (d: number) => string
  rowLetters: (letters: string) => string
  rowNoLetters: string
  rowCarPair: (pair: string) => string
  rowHouse: (n: number) => string
  goodDay: { name: string; phone: string; plate: string }
}
