// Month arithmetic shared by the calendars' Previous month / Next month buttons.

export interface YearMonth {
  year: number
  month: number
}

/** The month `by` months after `ym` (before it when `by` is negative). */
export function shiftMonth(ym: YearMonth, by: number): YearMonth {
  const k = ym.year * 12 + ym.month - 1 + by
  return { year: Math.floor(k / 12), month: (k % 12) + 1 }
}

/** This month, on the device's clock. */
export function thisMonth(): YearMonth {
  const d = new Date()
  return { year: d.getFullYear(), month: d.getMonth() + 1 }
}

/** Today, on the device's clock, as YYYY-MM-DD. */
export function todayIso(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
