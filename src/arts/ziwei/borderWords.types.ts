// The shape of the words in borderWords.ts and borderWords.th.ts, as a type only.
import type { Border } from './borders.ts'

export interface BorderWords {
  /** The closed fold: what is special about this birth, and what is inside. */
  title: Record<Border['kind'], string>
  compare: string
  chose: (label: string) => string
  change: string
  /** A two-hour slot, a day or a month, as a name for a chart. */
  slot: (from: number, to: number) => string
  night: { same: string; next: string }
  month: (m: number) => string
  why: {
    near: (o: { minutes: number; bySun: boolean; earlier: boolean }) => string
    sun: string
    night: string
    leap: string
  }
  /** What to ask the family: the clock time where one chart changes to the other. */
  ask: (clock: string) => string
  rows: { like: string; later: string; now: string }
  same: string
  laterSame: string
  shown: string
  question: string
  use: (label: string) => string
  keep: (label: string) => string
  follows: string
  undo: string
}
