// The day count Java and Bali share (ROADMAP J61, docs/world-2026/arts/javabali/calculation.md 1 and 2): 210
// days that never break, with the five-day market week and the 30 named weeks inside. A leaf file: the month
// grid reads it too. Which day a birth belongs to is the art's own matter (arts/javabali/birth.ts), and the
// names are in arts/javabali/calendarWords.ts.
import { dayNumber } from '../lunisolar/index.ts'
import { addDays, type YMD } from '../time/date.ts'

const mod = (a: number, b: number) => ((a % b) + b) % b

/** The day of the 210, from 1. Day 1 is Sunday Pahing, the first day of the week Sinta. */
export const cycleDay = (d: YMD): number => mod(dayNumber(d.year, d.month, d.day) + 2440588 - 146, 210) + 1
/** 0 Sunday to 6 Saturday. */
export const weekdayOf = (d: YMD): number => (cycleDay(d) - 1) % 7
/** 0 Pahing, 1 Pon, 2 Wage, 3 Kliwon, 4 Legi. The list starts at Pahing because day 1 is a Sunday Pahing. */
export const marketOf = (d: YMD): number => (cycleDay(d) - 1) % 5
/** The named week (wuku), 1 to 30. */
export const weekOf = (d: YMD): number => Math.floor((cycleDay(d) - 1) / 7) + 1
/** The pair of weekday and market day, 0 to 34: 0 is Sunday Pahing. It comes back every 35 days. */
export const pairOf = (d: YMD): number => (cycleDay(d) - 1) % 35

const WEEKDAY_VALUE = [5, 4, 3, 7, 8, 6, 9]
const MARKET_VALUE = [9, 7, 4, 8, 5]
/** The day's number, 7 to 18: the weekday's value and the market day's (neptu in Java, urip in Bali). For sums only, never a lucky number. */
export const valueOfPair = (pair: number): number => WEEKDAY_VALUE[pair % 7] + MARKET_VALUE[pair % 5]
export const valueOf = (d: YMD): number => valueOfPair(pairOf(d))

/** The first date on or after `from` that is a whole number of rounds (35 or 210 days) after `day`, and never `day` itself. */
export function nextReturn(day: YMD, from: YMD, every: 35 | 210): YMD {
  const gap = dayNumber(from.year, from.month, from.day) - dayNumber(day.year, day.month, day.day)
  return addDays(day, every * Math.max(1, Math.ceil(gap / every)))
}
