// Mahabote (မဟာဘုတ်), the Burmese art of seven birth houses (ROADMAP J59): the sums, with no words. The
// rules are in docs/world-2026/arts/mahabote/: calculation.md for the dates, rules.md for the rest, both as
// corrected by sources.md. What isn't used, and why, is in HANDOVER "Mahabote".
import { sunTimes } from '../../astro/ephemeris.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { localToUtc } from '../../chart/engine/time.ts'
import { burmeseBirthDays, burmeseDate, burmeseYear, festivalLastDay, inLent, yearTurns, type BurmeseMonth } from '../../core/burmese/calendar.ts'
import { addDays, isoOf, type YMD, weekdayOf } from '../../core/time/index.ts'

export type House = 'binga' | 'marana' | 'ahtun' | 'thike' | 'yaza' | 'puti' | 'adipati'
/** The traditional order, which is the order they are drawn and read in. */
export const HOUSES: readonly House[] = ['binga', 'marana', 'ahtun', 'thike', 'yaza', 'puti', 'adipati']
/** The fixed circle of the weekday numbers: 1 Sunday to 7 Saturday. */
const CIRCLE = [1, 4, 7, 3, 6, 2, 5] as const

/** Births and days the art is read for. */
export const inRange = (year: number) => year >= 1900 && year <= 2100

/** What is left of the Burmese year divided by 7; none left counts as 7. */
export const remainderOf = (my: number) => my % 7 || 7
/** The chart of a Burmese year: the weekday (0 Sunday to 6 Saturday) in each house. */
export function chartOf(my: number): Record<House, number> {
  const from = CIRCLE.indexOf(remainderOf(my) as 1)
  return Object.fromEntries(HOUSES.map((h, k) => [h, CIRCLE[(from + k) % 7] - 1])) as Record<House, number>
}
/** The house a weekday (0 Sunday to 6 Saturday) sits in. Both halves of a Wednesday share one. */
export function houseOf(my: number, weekday: number): House {
  const chart = chartOf(my)
  return HOUSES.find((h) => chart[h] === weekday)!
}

/** A second answer some astrologers would give: born on the last day of the festival, or after midnight and before sunrise. */
interface OtherHouse {
  why: 'festival' | 'sunrise'
  house: House
}

export interface Mahabote {
  birth: YMD
  /** The Burmese year the birth belongs to. */
  year: number
  weekday: number
  /** The Burmese birth day, 0 to 7 with Wednesday in two (3 until noon, 4 from noon); both when the time isn't known. */
  days: number[]
  house: House
  others: OtherHouse[]
}

/** Born after midnight and before the sun came up at the birthplace; before 6 o'clock where the place isn't known. */
function beforeSunrise({ input, utcMillis }: ChartResult): boolean {
  const { date, time, latitude, longitude, timeZone } = input
  if (!time) return false
  if (latitude === undefined || longitude === undefined) return time.hour < 6
  const { rise } = sunTimes(new Date(localToUtc({ ...date, hour: 0, minute: 0 }, timeZone)), latitude, longitude)
  return !!rise && utcMillis < rise.getTime()
}

/** The year by the exact moment it turned, which some astrologers go by. */
function yearByMoment(birth: YMD, utc: number | null, year: number): number {
  const turned = birth.year - 638
  if (utc === null) return isoOf(birth) === isoOf(festivalLastDay(turned)) ? turned : year
  return utc >= yearTurns(turned) ? turned : turned - 1
}

function read(chart: ChartResult): Mahabote | null {
  const { date: birth, time } = chart.input
  if (!inRange(birth.year)) return null
  const year = burmeseYear(birth)
  const weekday = weekdayOf(birth)
  const house = houseOf(year, weekday)
  const others: OtherHouse[] = []
  const exact = yearByMoment(birth, time ? chart.utcMillis : null, year)
  if (exact !== year) others.push({ why: 'festival', house: houseOf(exact, weekday) })
  if (beforeSunrise(chart)) {
    const eve = addDays(birth, -1)
    const early = houseOf(burmeseYear(eve), weekdayOf(eve))
    if (early !== house) others.push({ why: 'sunrise', house: early })
  }
  return { birth, year, weekday, days: burmeseBirthDays(birth, time), house, others }
}

const kept = new WeakMap<ChartResult, Mahabote | null>()
/** The person's birth chart, or null for a birth outside 1900 to 2100. */
export function mahaboteOf(chart: ChartResult): Mahabote | null {
  if (!kept.has(chart)) kept.set(chart, read(chart))
  return kept.get(chart)!
}

// ---------- Days ----------

/** Good and slow weekdays (0 Sunday) of each Burmese month: only days that two sources share, or three. */
const DAYS: Record<BurmeseMonth, { good: readonly number[]; slow: readonly number[] }> = {
  1: { good: [3, 5], slow: [4, 6] },
  2: { good: [4, 6], slow: [3, 5] },
  3: { good: [2], slow: [0, 1] },
  4: { good: [0, 3], slow: [2] },
  5: { good: [3, 5], slow: [4, 6] },
  6: { good: [4, 6], slow: [3, 5] },
  7: { good: [2], slow: [0, 1] },
  // Three sources give three different answers for its good days, so it has none.
  8: { good: [], slow: [2] },
  9: { good: [3, 5], slow: [4, 6] },
  10: { good: [4, 6], slow: [3, 5] },
  11: { good: [2, 4], slow: [0, 1] },
  12: { good: [3, 6], slow: [2] },
}
/** The months whose Wednesday is slow from noon. */
const SLOW_WEDNESDAY: readonly BurmeseMonth[] = [4, 8, 12]

/** A day in the Burmese calendar: good, slow, good only until noon, slow only from noon, or not marked. */
export type DayMark = 'good' | 'slow' | 'untilNoon' | 'afterNoon'
export function dayMark(d: YMD): DayMark | null {
  if (!inRange(d.year)) return null
  const { month } = burmeseDate(d)
  const w = weekdayOf(d)
  const good = DAYS[month].good.includes(w)
  if (w === 3 && SLOW_WEDNESDAY.includes(month)) return good ? 'untilNoon' : 'afterNoon'
  return good ? 'good' : DAYS[month].slow.includes(w) ? 'slow' : null
}

/** What the old lists say of a wedding in the month: a good one, Buddhist Lent, or no clear answer. */
export function weddingMonth(d: YMD): 'good' | 'lent' | null {
  const b = burmeseDate(d)
  if (inLent(b)) return 'lent'
  return [1, 2, 3, 7, 8].includes(b.month) ? 'good' : null
}

/** The way an old custom doesn't set out in: from the Naga's head towards its tail. */
export function nagaTail(d: YMD): 'east' | 'south' | 'west' | 'north' {
  const { month } = burmeseDate(d)
  return month === 12 || month <= 2 ? 'east' : month <= 5 ? 'south' : month <= 8 ? 'west' : 'north'
}

// ---------- Two people ----------

export type PairList = 'partners' | 'friends' | 'element' | 'patience'
/** Pairs of birth days (0 Sunday to 7 Saturday, Wednesday in two). */
const PAIRS: Record<PairList, readonly (readonly [number, number])[]> = {
  partners: [[0, 6], [2, 5], [3, 7], [1, 4]],
  friends: [[0, 5], [1, 3], [2, 6], [7, 4]],
  element: [[0, 7], [1, 5], [2, 4], [3, 6]],
  // Three lists in one, at one strength: a pair on two of them gets no stronger words.
  patience: [[5, 7], [1, 6], [0, 3], [2, 4], [0, 2], [1, 5], [6, 7], [3, 4], [1, 2], [5, 4]],
}
export type PairAnswer = Exclude<PairList, 'patience'> | 'mixed' | 'patience' | 'none'
/** The lists two birth days are on together. */
export const listsOf = (a: number, b: number): PairList[] =>
  (Object.keys(PAIRS) as PairList[]).filter((k) => PAIRS[k].some(([x, y]) => (x === a && y === b) || (x === b && y === a)))
export function pairOf(a: number, b: number): PairAnswer {
  const lists = listsOf(a, b)
  if (!lists.length) return 'none'
  return lists.length > 1 ? 'mixed' : lists[0]
}
