// What a couple's years are told from (couple.ts), as types only, so the words don't import the sums.
import type { Branch } from '../../core/ganzhi/index.ts'
import type { BrideMonth } from './brideMonths.ts'
import type { Verdict } from './flow.ts'

export interface CoupleYear {
  year: number
  a: Verdict
  b: Verdict
}
export interface CoupleFacts {
  years: CoupleYear[]
  /** Good for both, or, when no year is, good for one and mixed for the other. In order, three at most. */
  best: number[]
  bestIs: 'both' | 'one' | 'none'
  /** The first year hard for neither, when it comes before the best one: nobody needs to wait. */
  sooner: number | null
  /** Love comes up for both, in a year hard for neither. */
  love: number[]
  /** Hard for both, and the first year after the first of them that isn't hard for either. */
  careful: number[]
  lighter: number | null
  /** One for each woman of the two. */
  brides: { name: string; animal: Branch; months: BrideMonth[] }[]
}
