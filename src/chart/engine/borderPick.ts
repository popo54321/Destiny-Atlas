// The choice between two charts of a birth on a border (border.ts), as a type only: chart.ts names it
// and border.ts imports chart.ts, so it has a file of its own.
import type { Branch } from '../../core/ganzhi/index.ts'

/** What a person said of a birth on a border. Each part is only read while it is still one of the two choices. */
export interface BorderPick {
  /** The two-hour slot they chose. */
  hour?: Branch
  /** From 23:00 to midnight: the day that was ending, or the one that was starting. */
  night?: 'same' | 'next'
  /** In a leap month: that month itself, or the month after it. */
  leap?: 'this' | 'next'
}
