// Birthdays and ages from a birth date alone, shared by the Birth details pages and the arts.
import { ymdNumber, type YMD } from './date.ts'

const leap = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0
/** A birthday in a year; 29 February is kept on 1 March when the year has none. */
export function birthdayIn(birth: YMD, year: number): YMD {
  if (birth.month === 2 && birth.day === 29 && !leap(year)) return { year, month: 3, day: 1 }
  return { year, month: birth.month, day: birth.day }
}

/** Someone's age on a date: the birthdays completed. */
export const ageOn = (birth: YMD, on: YMD): number => on.year - birth.year - (ymdNumber(on) < ymdNumber(birthdayIn(birth, on.year)) ? 1 : 0)

/** The age someone is going on today (อายุย่าง): one more than the birthdays completed. */
export const runningAge = (birth: YMD, today: YMD): number => ageOn(birth, today) + 1

/** 18 and over: love, money and work are read for grown-ups only. */
export const isAdult = (birth: YMD, on: YMD): boolean => ageOn(birth, on) >= 18
