// กราฟชีวิต, the Thai life graph (ROADMAP J79): twelve parts of life, each with a number from 1 to 12.
// Rules from docs/world-2026/core/thai.md, part 6 rule 9: the day row fills seven boxes and leaves the
// last five empty, the Thai lunar month and the animal year fill all twelve, and each column is added
// up with twelve taken away. A birth before the Thai day starts counts as the day before, as sevenOf does.
import type { ChartResult } from '../../chart/engine/chart.ts'
import { runningAge } from '../../core/time/age.ts'
import type { YMD } from '../../core/time/date.ts'
import { sevenOf } from './sevenNumbers.ts'

const wrap = (n: number, size: number) => ((n - 1) % size) + 1

/** The twelve numbers. `weekday` 1 Sunday to 7 Saturday, `month` 1 to 12 (อ้าย is 1), `animal` 1 ชวด to 12 กุน. */
export const lifeNumbers = (weekday: number, month: number, animal: number): number[] =>
  Array.from({ length: 12 }, (_, i) => wrap((i < 7 ? wrap(weekday + i, 7) : 0) + wrap(month + i, 12) + wrap(animal + i, 12), 12))

/** 1 to 4 low, 5 to 8 middle, 9 to 12 high (LoveHoro's table). */
export type Level = 'low' | 'middle' | 'high'
export const levelOf = (n: number): Level => (n <= 4 ? 'low' : n <= 8 ? 'middle' : 'high')

/** The part, 0 to 11, that a year of life stands in: running age 1 is the first, and 13 is the first again. */
export const boxOfAge = (runningAge: number): number => wrap(runningAge, 12) - 1

/** The part, 0 to 11, that a number points to: box 13 − n. */
export const pointsTo = (n: number): number => 12 - n

export interface LifeGraph {
  numbers: number[]
  dayBefore: boolean
  /** The parts with the highest numbers, three at most. */
  strong: number[]
  /** The parts with the lowest numbers, three at most. */
  weak: number[]
  /** The running age today, and the part it stands in. */
  age: number
  now: number
}
export function lifeGraph(chart: ChartResult, today: YMD): LifeGraph {
  const me = sevenOf(chart)
  const numbers = lifeNumbers(me.weekday, me.lunar.month, me.animal)
  const of = (level: Level) => numbers.map((n, i) => ({ n, i })).filter((x) => levelOf(x.n) === level)
  const age = Math.max(1, runningAge(chart.input.date, today))
  return {
    numbers,
    dayBefore: me.dayBefore,
    strong: of('high').sort((a, b) => b.n - a.n || a.i - b.i).slice(0, 3).map((x) => x.i),
    weak: of('low').sort((a, b) => a.n - b.n || a.i - b.i).slice(0, 3).map((x) => x.i),
    age,
    now: boxOfAge(age),
  }
}
