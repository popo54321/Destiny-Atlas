// Birthdays and ages from a birth date alone, shared by the Birth details pages and the arts.
import type { YMD } from './date.ts'

const num = (d: YMD) => d.year * 10000 + d.month * 100 + d.day
const leap = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0
/** A birthday in a year; 29 February is kept on 1 March when the year has none. */
export function birthdayIn(birth: YMD, year: number): YMD {
  if (birth.month === 2 && birth.day === 29 && !leap(year)) return { year, month: 3, day: 1 }
  return { year, month: birth.month, day: birth.day }
}

/** The age someone is going on today (อายุย่าง): one more than the birthdays completed. */
export function runningAge(birth: YMD, today: YMD): number {
  const full = today.year - birth.year - (num(today) < num(birthdayIn(birth, today.year)) ? 1 : 0)
  return full + 1
}
