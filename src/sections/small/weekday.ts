import type { YMD } from '../../core/time/date.ts'

/** The day of the week of a date, 0 for Sunday. */
export const weekdayOf = ({ year, month, day }: YMD): number => {
  const t = new Date(0)
  t.setUTCFullYear(year, month - 1, day)
  return t.getUTCDay()
}
