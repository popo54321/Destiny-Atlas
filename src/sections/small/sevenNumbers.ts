// เลข ๗ ตัว, the Thai seven numbers (ROADMAP J44): three rows of 1 to 7 set from the birth day of
// the week, the Thai lunar month and the animal year. No birth time is needed. The way of setting
// the rows, the names of the 21 places and the reading rule follow a published copy of the book
// กร๊าฟชีวิตและหมอดูเลข 7 ตัว; when each row changes (06:00, ขึ้น 1 ค่ำ, and ขึ้น 1 ค่ำ เดือน 5) follows
// หมอชิต บางบำหรุ. Both are in SEVEN_SOURCES. The day starts as the Thai chart's does, 06:00 unless
// the person chose sunrise or midnight.
import { THAI_VIEW } from '../../arts/thai/plainView.ts'
import { S, THAI_DAY_START, THAI_FROM } from '../../arts/thai/thai.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { addDays } from '../../core/time/date.ts'
import type { Lang } from '../../i18n/lang.ts'
import { PLACES, type SevenPlace } from './sevenText.ts'

export type Row = readonly number[]
const run = (first: number): Row => Array.from({ length: 7 }, (_, i) => ((first - 1 + i) % 7) + 1)

/** The first number of the month row: months 8 to 12 start again from 1. */
export const monthNumber = (month: number) => (month > 7 ? month - 7 : month)
/** The first number of the year row, from the animal, ชวด = 1 to กุน = 12. */
export const yearNumber = (animal: number) => (animal > 7 ? animal - 7 : animal)

export interface SevenGrid {
  day: Row
  month: Row
  year: Row
  /** The three rows added up, column by column. */
  sums: Row
}
/** `weekday` 1 Sunday to 7 Saturday, `month` 1 to 12 (อ้าย is 1), `animal` 1 ชวด to 12 กุน. */
export function sevenGrid(weekday: number, month: number, animal: number): SevenGrid {
  const [day, mon, year] = [run(weekday), run(monthNumber(month)), run(yearNumber(animal))]
  return { day, month: mon, year, sums: day.map((n, i) => n + mon[i] + year[i]) }
}

/** Seven taken away until 1 to 7 is left. */
const under7 = (n: number) => ((n - 1) % 7) + 1
/** The order of the day watches, which rows 8 and 9 walk through. */
const WATCHES = [1, 6, 4, 2, 7, 5, 3] as const

/**
 * All nine rows (ROADMAP J79). Row 4 is the sums, 5 is row 4 with sevens taken away, 6 and 7 double
 * the row before. Row 8 starts from the first number of row 5 and follows the day watches; row 9 is
 * set from its last box, going left in the same order. Rules: the hora.in.th and 7dara pages in SEVEN_SOURCES.
 */
export function nineRows(g: SevenGrid): Row[] {
  const five = g.sums.map(under7)
  const six = five.map((n) => under7(n * 2))
  const seven = six.map((n) => under7(n * 2))
  const walk = (first: number) => WATCHES.map((_, i) => WATCHES[(WATCHES.indexOf(first as 1) + i) % 7])
  const eight = walk(five[0])
  const nine = walk(under7(five[6] + eight[6])).reverse()
  return [g.day, g.month, g.year, g.sums, five, six, seven, eight, nine]
}

/** good: all three places help. mostly: one asks for care. care: two or more do. */
export type SevenTone = 'good' | 'mostly' | 'care'
export interface SevenLine {
  number: number
  places: readonly [SevenPlace, SevenPlace, SevenPlace]
  tone: SevenTone
}
/** Where each number 1 to 7 falls in the three rows, and how the three places sit together. */
export function sevenLines(g: SevenGrid): SevenLine[] {
  return [1, 2, 3, 4, 5, 6, 7].map((number) => {
    const places = [PLACES.day[g.day.indexOf(number)], PLACES.month[g.month.indexOf(number)], PLACES.year[g.year.indexOf(number)]] as const
    const care = places.filter((p) => p.care).length
    return { number, places, tone: care === 0 ? 'good' : care === 1 ? 'mostly' : 'care' }
  })
}

export interface SevenPerson {
  weekday: number
  lunar: ReturnType<typeof S.toThaiLunar>
  /** 1 ชวด to 12 กุน. */
  animal: number
  /** Born before the Thai day began, so the day before is counted. */
  dayBefore: boolean
  grid: SevenGrid
  lines: SevenLine[]
}
/** What to say for a birth before the Thai lunar calendar the sums rest on, or null. */
export const tooEarly = (chart: ChartResult, lang: Lang): string | null => (chart.input.date.year < THAI_FROM ? THAI_VIEW[lang].outside : null)
export function sevenOf(chart: ChartResult): SevenPerson {
  const { date, time } = chart.input
  const dayBefore = !!time && time.hour * 60 + time.minute < THAI_DAY_START
  const d = dayBefore ? addDays(date, -1) : date
  const weekday = S.weekday(d) + 1
  const lunar = S.toThaiLunar(d)
  const animal = S.yearAnimal(d).index + 1
  const grid = sevenGrid(weekday, lunar.month, animal)
  return { weekday, lunar, animal, dayBefore, grid, lines: sevenLines(grid) }
}
