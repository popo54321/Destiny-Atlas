// When the Thai birth day starts for a person: the rule chosen under Birth details (06:00 unless
// they picked sunrise or midnight), the same one that finds their weekday of birth.
import { thaiDayStart } from '../../arts/thai/thai.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { hhmm } from '../../core/time/index.ts'

export interface DayStart {
  rule: 'six' | 'sunrise' | 'midnight'
  /** The clock time of sunrise that day, for the sunrise rule. */
  at: string
}

/** The textbook rule, for a day picked by hand with nobody's birth details. */
export const USUAL_DAY_START: DayStart = { rule: 'six', at: '06:00' }

export function dayStartOf(chart: ChartResult): DayStart {
  const { rule, minute, note } = thaiDayStart(chart)
  // Sunrise needs the birth place. Without one the app counts from 06:00, so the page says 06:00.
  return note ? USUAL_DAY_START : { rule, at: hhmm(minute) }
}
