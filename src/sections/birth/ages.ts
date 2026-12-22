// The unlucky ages (ROADMAP J44): เบญจเพส in Thailand and 厄年 in Japan, as dates for one person.
//
// เบญจเพส is Pali and Sanskrit for twenty-five. The running year counts: "อายุ 24 ย่าง 25" starts on the
// 24th birthday. Some people count the year after it too, while the person is 25 in full, so both are
// given. Newer astrologers add twelve years each way: 13, 25, 37, 49 and 61, going on that age.
//
// 厄年 goes by the counted age (数え年): one at birth, and a year older every 1 January. The year
// itself is 本厄; the one before it, 前厄, and the one after, 後厄, count as well.
import { addDays, type YMD } from '../../core/time/date.ts'

export const BENJAPHET_AGES = [13, 25, 37, 49, 61] as const

export interface AgeSpan {
  /** The age the person is going on: 25 means from the 24th birthday. */
  age: number
  from: YMD
  /** The day before the birthday that completes the age. */
  to: YMD
}

const num = (d: YMD) => d.year * 10000 + d.month * 100 + d.day
const leap = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0
/** A birthday in a year; 29 February is kept on 1 March when the year has none. */
export function birthdayIn(birth: YMD, year: number): YMD {
  if (birth.month === 2 && birth.day === 29 && !leap(year)) return { year, month: 3, day: 1 }
  return { year, month: birth.month, day: birth.day }
}

/** The span in which someone is "going on" an age (ย่าง). */
export const goingOn = (birth: YMD, age: number): AgeSpan => ({ age, from: birthdayIn(birth, birth.year + age - 1), to: addDays(birthdayIn(birth, birth.year + age), -1) })

/** The age someone is going on today. */
export function runningAge(birth: YMD, today: YMD): number {
  const full = today.year - birth.year - (num(today) < num(birthdayIn(birth, today.year)) ? 1 : 0)
  return full + 1
}

export const thaiAgeSpans = (birth: YMD): AgeSpan[] => BENJAPHET_AGES.map((a) => goingOn(birth, a))

export interface ThaiAgeNow {
  /** The span running today, if any. */
  now: AgeSpan | null
  /** Today falls in the year after ย่าง 25, when the person is 25 in full. */
  full25: boolean
  next: AgeSpan | null
}
export function thaiAgeNow(birth: YMD, today: YMD): ThaiAgeNow {
  const running = runningAge(birth, today)
  const spans = thaiAgeSpans(birth)
  return { now: spans.find((s) => s.age === running) ?? null, full25: running === 26, next: spans.find((s) => s.age > running) ?? null }
}

export type Sex = 'male' | 'female'
/** Kanagawa Prefecture lists 19, 33 and 37 for women; other lists, such as ALSOK's, add 61. */
export const YAKUDOSHI: Record<Sex, readonly { age: number; great?: boolean; some?: boolean }[]> = {
  male: [{ age: 25 }, { age: 42, great: true }, { age: 61 }],
  female: [{ age: 19 }, { age: 33, great: true }, { age: 37 }, { age: 61, some: true }],
}
export type YakuPart = 'before' | 'main' | 'after'

/** 数え年: one at birth, and a year older every 1 January. */
export const countedAge = (birth: YMD, year: number): number => year - birth.year + 1

export interface YakuYear {
  age: number
  /** 大厄, the big one. */
  great: boolean
  /** Only some shrines list it. */
  some: boolean
  before: number
  main: number
  after: number
}
export const yakuYears = (birth: YMD, sex: Sex): YakuYear[] =>
  YAKUDOSHI[sex].map((x) => {
    const main = birth.year + x.age - 1
    return { age: x.age, great: !!x.great, some: !!x.some, before: main - 1, main, after: main + 1 }
  })

export interface YakuNow {
  counted: number
  part: YakuPart | null
  now: YakuYear | null
  next: YakuYear | null
}
/** Where a year stands. A year that closes one unlucky age and opens another (none do today) is read as the main one first. */
export function yakuNow(birth: YMD, sex: Sex, year: number): YakuNow {
  const all = yakuYears(birth, sex)
  for (const part of ['main', 'before', 'after'] as const) {
    const now = all.find((y) => y[part] === year)
    if (now) return { counted: countedAge(birth, year), part, now, next: all.find((y) => y.before > year) ?? null }
  }
  return { counted: countedAge(birth, year), part: null, now: null, next: all.find((y) => y.before > year) ?? null }
}
