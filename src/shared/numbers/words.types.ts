// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.
import type { DayPlanet, ThaiMeaning, Verdict } from '../../sections/names/check.ts'

export type NumberKind = 'phone' | 'plate' | 'house' | 'bank'

export interface NumberWords {
  day: Record<DayPlanet, string>
  kind: string
  kinds: Record<NumberKind, string>
  verdict: Record<Verdict, string>
  /** The 1–100 meanings, in this language. */
  total: Record<number, ThaiMeaning>
  /** The pair meanings, in this language. */
  pair: Record<string, { v: Verdict; text: string }>
  house: Record<number, ThaiMeaning>
  bank: Record<number, ThaiMeaning>
  feel: Record<number, ThaiMeaning>
  beyondList: string

  label: Record<NumberKind, string>
  placeholder: Record<NumberKind, string>
  empty: Record<NumberKind, string>

  overall: Record<Verdict, string>
  change: string
  changeNothing: string
  /** The number is good, with one small thing to know. */
  changeKeep: string

  // Phone
  readAs: (n: string) => string
  notTen: string
  howCommon: string
  pairsTitle: string
  pairsCount: (good: number, mixed: number, bad: number) => string
  lastFour: string
  pairsMethod: string
  sumTitle: string
  sumIs: (n: number) => string
  sumMethod: string
  weakPair: (pair: string, text: string) => string
  weakTotal: (n: number) => string
  weakDigitLast: (d: number, day: string) => string
  weakDigitMiddle: (d: number, day: string) => string
  weakRoot: (d: number, day: string) => string
  askEndings: string

  // The bad-luck digit
  digitTitle: string
  digitLettersTitle: string
  digitLast: (d: number, day: string) => string
  digitMiddle: (d: number, day: string) => string
  digitPrefix: (d: number, day: string) => string
  digitInNumber: (d: number, day: string) => string
  digitRoot: (d: number, day: string) => string
  digitClear: (d: number, day: string) => string
  goodDigits: (ds: string, day: string) => string
  digitMethod: string
  digitHouse: string
  pickDay: string

  // Plate
  plateDigits: string
  plateDigitsIs: (n: number) => string
  plateLead: (d: string) => string
  plateAll: string
  plateAllIs: (sum: string, n: number) => string
  plateMethod: string
  platePairs: string
  plateTemper: (pairs: string) => string
  plateRepairs: (pairs: string) => string
  platePairsClear: string
  platePairsMethod: string
  plateAvoidTotal: (n: number) => string
  plateLettersBad: (letters: string, day: string) => string
  plateLettersClear: (day: string) => string
  plateWeakDigit: (d: number, day: string) => string
  plateWeakLetters: (letters: string, day: string) => string
  plateWeakPair: (pair: string) => string
  plateWeakTotal: (n: number) => string
  plateAsk: (totals: string) => string
  plateWithout: (what: string) => string

  // House and bank account
  oneTitle: string
  oneIs: (sum: string, total: number, digit: number) => string
  houseMethod: string
  houseFix: string
  bankMethod: string
  bankFix: string
  bankPrivate: string
}
