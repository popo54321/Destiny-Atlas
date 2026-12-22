// Month arithmetic shared by the calendars' Previous month / Next month buttons.
import { todayYmd } from '../core/time/index.ts'

export interface YearMonth {
  year: number
  month: number
}

/** The month `by` months after `ym` (before it when `by` is negative). */
export function shiftMonth(ym: YearMonth, by: number): YearMonth {
  const k = ym.year * 12 + ym.month - 1 + by
  return { year: Math.floor(k / 12), month: (k % 12) + 1 }
}

export { todayIso } from '../core/time/index.ts'

/** The month today is in. */
export function thisMonth(): YearMonth {
  const { year, month } = todayYmd()
  return { year, month }
}
