// The sums of the Java and Bali day counts (docs/world-2026/arts/javabali/rules.md 6 to 8). The two islands are
// never added up: couples and opening days are Java's, the personal count is Bali's, each from that island's own
// birth day (birth.ts).
import { cycleDay, pairOf, valueOf } from '../../core/javabali/cycle.ts'
import { addDays, type YMD } from '../../core/time/date.ts'
import type { Island } from './birth.ts'
import type { CoupleResult, JavaBaliWords, LineSubject, PairKey, Sides, Step } from './words.types.ts'

/** The key of a pair of weekday and market day in the word lists: "5W" is Friday Wage. */
export const keyOf = (pair: number) => `${pair % 7}${'PNWKL'[pair % 5]}` as PairKey

export const sidesOf = (w: JavaBaliWords, island: Island, day: YMD): Sides => w.lists[island][keyOf(pairOf(day))]
export const lineOf = (w: JavaBaliWords, s: LineSubject, island: Island, day: YMD): string | undefined => w.lines[s][keyOf(pairOf(day))]?.[island]
export const SUBJECTS: readonly LineSubject[] = ['work', 'money', 'family']

/** The one day the two lists plainly disagree on (rules.md 3): Tuesday Legi, Umanis in Bali. */
export const listsDiffer = (day: YMD): boolean => keyOf(pairOf(day)) === '2L'

/** Couples, Java: both numbers added and divided by 9. The study has one line for what is left over 0 or 1. */
export function coupleResult(a: YMD, b: YMD): CoupleResult {
  const left = (valueOf(a) + valueOf(b)) % 9
  return (left === 1 ? 0 : left) as CoupleResult
}

/** The six days a village expert in Malang leaves out whatever the sum says, in the 210 days (sources.md 1, point 8). */
const LEFT_OUT = [11, 47, 83, 119, 149, 185]
export type Opening = 'clothing' | 'food' | 'luck' | 'another'
/** Opening a business, Java: the day's own number divided by 5, the same for everyone. */
export function openingOn(d: YMD): Opening {
  if (LEFT_OUT.includes(cycleDay(d))) return 'another'
  return (['another', 'clothing', 'food', 'luck', 'another'] as const)[valueOf(d) % 5]
}

const STEPS = ['quiet', 'act', 'ahead', 'slow'] as const
/** The personal count, Bali: the birth day's number plus the day's, divided by 4. One modern book; it never moves a grade. */
export const stepOn = (birth: YMD, d: YMD): Step => STEPS[(valueOf(birth) + valueOf(d)) % 4]
export const isSlow = (s: Step): boolean => s === 'slow' || s === 'quiet'
/** The first day after this one with a step that suits acting. There is one within eight days for everybody. */
export function nextToAct(birth: YMD, d: YMD): YMD {
  let next = addDays(d, 1)
  while (isSlow(stepOn(birth, next))) next = addDays(next, 1)
  return next
}
