// 토정비결, Korea's New Year fortune book (ROADMAP J45). Nothing is cast: three numbers come from the
// lunar birthday and the year being read, and together they name one of 144 verses.
//   upper = (age by the Korean count + the year's number) mod 8, 0 read as 8
//   middle = (days in the birth month in that year + the month's number) mod 6, 0 read as 6
//   lower = (birth day of the month + that day's number) mod 3, 0 read as 3
// The year's, month's and day's numbers are the stem's number added to the branch's. Tables and method:
// 만복가 (after 김중순) and the Encyclopedia of Korean Culture.
import { UTC9, dayPillar, fromDayNumber, type LunarDate } from '../../core/lunisolar/index.ts'
import { BRANCHES, STEMS, type Branch, type Stem } from '../../core/ganzhi/tables.ts'
import type { YMD } from '../../core/time/date.ts'

export type VerseTone = 'good' | 'mixed' | 'care'

// In the order of STEMS (甲 to 癸) and BRANCHES (子 to 亥).
const STEM_NUMBER = [9, 8, 7, 6, 5, 9, 8, 7, 6, 5]
const YEAR_BRANCH = [11, 13, 10, 10, 13, 9, 9, 13, 12, 12, 13, 11]
const MONTH_BRANCH = [9, 8, 7, 6, 5, 4, 9, 8, 7, 6, 5, 4]
const DAY_BRANCH = [9, 11, 8, 8, 11, 7, 7, 11, 10, 10, 11, 9]

const numberOf = (stem: Stem, branch: Branch, branches: readonly number[]) => STEM_NUMBER[STEMS.indexOf(stem)] + branches[BRANCHES.indexOf(branch)]
/** 태세수, the year's number. */
export const yearNumber = (stem: Stem, branch: Branch) => numberOf(stem, branch, YEAR_BRANCH)
/** 월건수, the month's number. */
export const monthNumber = (stem: Stem, branch: Branch) => numberOf(stem, branch, MONTH_BRANCH)
/** 일진수, the day's number. */
export const dayNumberOf = (stem: Stem, branch: Branch) => numberOf(stem, branch, DAY_BRANCH)

const wrap = (n: number, by: number) => n % by || by

/** The stem and branch of a lunar year. */
export const yearPillar = (year: number): { stem: Stem; branch: Branch } => ({ stem: STEMS[(year + 6) % 10], branch: BRANCHES[(year + 8) % 12] })
/** The stem and branch of a lunar month: the 1st is always 寅, and its stem follows from the year's. */
export const monthPillar = (year: number, month: number): { stem: Stem; branch: Branch } => ({
  stem: STEMS[(((year + 6) % 5) * 2 + 1 + month) % 10],
  branch: BRANCHES[(month + 1) % 12],
})

export interface Tojeong {
  year: number
  /** The birthday by the Korean lunar calendar. */
  lunar: LunarDate
  /** 1 at birth, and a year more every New Year. */
  age: number
  upper: number
  middle: number
  lower: number
  /** The verse, 111 to 863. */
  code: number
  /** The birthday fell on day 30 and that month has 29 days in this year, so day 29 is used. */
  shortMonth: boolean
}

/** The ordinary (not leap) month of a lunar year. The 11th and 12th run on into the next calendar year. */
const ordinaryMonth = (year: number, month: number) => [...UTC9.months(year), ...UTC9.months(year + 1)].find((m) => m.year === year && m.month === month && !m.leap)!

/** The year's reading, or null for a year before the birth. */
export function tojeong(birth: YMD, year: number): Tojeong | null {
  const lunar = UTC9.lunarDate(birth)
  const age = year - lunar.year + 1
  if (age < 1) return null
  const y = yearPillar(year)
  const upper = wrap(age + yearNumber(y.stem, y.branch), 8)
  const m = monthPillar(year, lunar.month)
  const month = ordinaryMonth(year, lunar.month)
  const days = month.end - month.start
  const middle = wrap(days + monthNumber(m.stem, m.branch), 6)
  const day = Math.min(lunar.day, days)
  const date = fromDayNumber(month.start + day - 1)
  const d = dayPillar(date.year, date.month, date.day)
  const lower = wrap(day + dayNumberOf(d.stem, d.branch), 3)
  return { year, lunar, age, upper, middle, lower, code: upper * 100 + middle * 10 + lower, shortMonth: day !== lunar.day }
}

/** Seollal, the first day of a Korean lunar year. */
export const seollal = (year: number): YMD => fromDayNumber(UTC9.months(year).find((m) => m.year === year && m.month === 1 && !m.leap)!.start)

/** The year to open on: the next one once Seollal is 60 days away or less, which is when people look. */
export function tojeongYear(today: YMD): number {
  const now = UTC9.lunarDate(today).year
  const next = seollal(now + 1)
  const days = (Date.UTC(next.year, next.month - 1, next.day) - Date.UTC(today.year, today.month - 1, today.day)) / 86_400_000
  return days <= 60 ? now + 1 : now
}
