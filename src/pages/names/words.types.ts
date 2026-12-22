// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other. The words of the number checks are in src/shared/numbers.
import type { CompareKind } from '../../sections/names/check.ts'

export interface NamesWords {
  title: string
  intro: string
  notice: string
  cowAlt: string
  birthDay: string
  /** The line beside Adjust: the birth day the checks use (ROADMAP J20). */
  bornOn: (day: string) => string
  /** The option that takes the birth day from the person chosen in the header. */
  fromPerson: (name: string, day: string) => string
  dayNote: string
  /** Beside Adjust when no birth day is known. */
  pickDay: string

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
  rowCarPair: (pair: string) => string
  rowHouse: (n: number) => string
  goodDay: { phone: string; plate: string }
  /** For someone who didn't choose Thai. */
  thaiResult: string
  /** What numbers and weekday colours mean to other peoples (J106). */
  elsewhereTitle: string
  yourNumber: (typed: string) => string
  elsewhereSame: string
  weekTitle: string
  weekIntro: string
  /** Sunday to Saturday. */
  weekdays: readonly string[]
}
