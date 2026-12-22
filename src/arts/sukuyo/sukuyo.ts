// Sukuyō (宿曜): one of 27 moon stations for every date, counted from the old Japanese calendar. No birth
// time and no look at the sky: the month gives the station of its first day, and each day moves one on.
// The rules are from the 宿曜経 (T1299, put into Chinese in 759); see docs/world-2026/core/japanese.md
// section 7. No React and no words here.
import type { ChartResult } from '../../chart/engine/chart.ts'
import { UTC9, dayNumber, lunisolar, type LunarDate, type LunarMonth, type Lunisolar } from '../../core/lunisolar/index.ts'
import type { YMD } from '../../core/time/index.ts'

/** The stations in order. There is no 牛: that belongs to the count of 28 in the Japanese almanac. */
export const STATIONS = '角亢氐房心尾箕斗女虚危室壁奎婁胃昴畢觜参井鬼柳星張翼軫'
const N = 27
export const mod27 = (n: number) => ((n % N) + N) % N
/** A station's place in the list, 0 to 26. */
export const stationIndex = (kanji: string) => STATIONS.indexOf(kanji)

/** The station of the first day of each old month, 1 to 12 (National Astronomical Observatory of Japan). A leap month uses the row of the month it repeats. */
const FIRST_OF_MONTH = '室奎胃畢参鬼張角氐心斗虚'

export interface StationDay {
  /** 0 to 26, in the order of STATIONS. */
  i: number
  lunar: LunarDate
}

export function stationOn(d: YMD, cal: Lunisolar = UTC9): StationDay {
  const lunar = cal.lunarDate(d)
  return { i: mod27(stationIndex(FIRST_OF_MONTH[lunar.month - 1]) + lunar.day - 1), lunar }
}

/**
 * How near midnight in Japan a new moon or a solar term may fall before printed calendars disagree on
 * the month, in minutes. 1 May 2012 is the known case: a term at 00:16.
 */
const CLOSE_MIN = 20
let near: Lunisolar[] | null = null

export interface BirthStation extends StationDay {
  /** The other station a calendar may give, for a birth in a month that turned within minutes of midnight. */
  other: number | null
}

/** The birth station, from the date in the town of birth. */
export function birthStation(d: YMD): BirthStation {
  near ??= [lunisolar(9 - CLOSE_MIN / 60), lunisolar(9 + CLOSE_MIN / 60)]
  const s = stationOn(d)
  return { ...s, other: near.map((c) => stationOn(d, c).i).find((i) => i !== s.i) ?? null }
}

const kept = new WeakMap<ChartResult, BirthStation>()
/** A saved person's birth station, worked out once. */
export function stationOf(chart: ChartResult): BirthStation {
  let s = kept.get(chart)
  if (!s) kept.set(chart, (s = birthStation(chart.input.date)))
  return s
}

// ---------- Three times nine 三九の秘法 ----------

export type Place = '命' | '業' | '胎' | '栄' | '衰' | '安' | '危' | '成' | '壊' | '友' | '親'
const AFTER_FIRST: readonly Place[] = ['栄', '衰', '安', '危', '成', '壊', '友', '親']

/** What station `to` is to station `me`: counted forward from my own as the first, in three rounds of nine. */
export function placeOf(me: number, to: number): Place {
  const n = mod27(to - me)
  return n % 9 === 0 ? (['命', '業', '胎'] as const)[n / 9] : AFTER_FIRST[(n % 9) - 1]
}

/** The ties the sutra calls good, and good company (T1299 0391b). */
export const GOOD_TIES: readonly Place[] = ['栄', '安', '成', '友', '親']

export type Pair = '命' | '業胎' | '栄親' | '友衰' | '安壊' | '危成'
const PAIR: Record<Place, Pair> = { 命: '命', 業: '業胎', 胎: '業胎', 栄: '栄親', 親: '栄親', 友: '友衰', 衰: '友衰', 安: '安壊', 壊: '安壊', 危: '危成', 成: '危成' }

export interface Tie {
  pair: Pair
  /** What B's station is to A, and A's to B. */
  aSees: Place
  bSees: Place
  /** The shorter way round between the two. 0 and 9 have no distance. */
  distance: 'near' | 'middle' | 'far' | null
}

export function tieOf(a: number, b: number): Tie {
  const n = mod27(b - a)
  const d = Math.min(n, N - n)
  return { pair: PAIR[placeOf(a, b)], aSees: placeOf(a, b), bSees: placeOf(b, a), distance: d === 0 || d === 9 ? null : d < 5 ? 'near' : d < 9 ? 'middle' : 'far' }
}

// ---------- The seven kinds of station ----------

export type Kind = 'steady' | 'gentle' | 'sharp' | 'quick' | 'forceful' | 'light' | 'both'
const KINDS: Record<Kind, string> = { steady: '畢翼斗壁', gentle: '觜角房奎', sharp: '参柳心尾', quick: '鬼軫胃婁', forceful: '星張箕室', light: '井亢女虚危', both: '昴氐' }
export const kindOf = (i: number): Kind => (Object.keys(KINDS) as Kind[]).find((k) => KINDS[k].includes(STATIONS[i]))!

// ---------- The spells 凌犯期間 ----------

/**
 * For each old month: the weekday of its first day (0 Sunday) that opens a spell on day 1, and that
 * spell's last day. When the first falls on the next weekday, the spell is the rest of the month.
 * Published by two teachers (divination.page, nakshatra.tokyo); it is not in the pages of the sutra read.
 */
const SPELL: readonly (readonly [weekday: number, last: number])[] = [[6, 16], [1, 14], [3, 12], [5, 10], [0, 8], [2, 6], [5, 3], [2, 27], [4, 25], [6, 23], [2, 20], [4, 18]]

/** 1970-01-01 was a Thursday. */
const weekdayOf = (dayNum: number) => (((dayNum + 4) % 7) + 7) % 7

function spellIn(m: LunarMonth): { from: number; to: number } | null {
  const [weekday, last] = SPELL[m.month - 1]
  const first = weekdayOf(m.start)
  if (first === weekday) return { from: m.start, to: m.start + last - 1 }
  return first === (weekday + 1) % 7 ? { from: m.start + last, to: m.end - 1 } : null
}

/** The spell a date falls in, as day numbers, both ends included; else null. One that runs on into the next month is one spell. */
export function spellOn(d: YMD): { from: number; to: number } | null {
  const n = dayNumber(d.year, d.month, d.day)
  const months = UTC9.months(d.year)
  const k = months.findIndex((x) => x.start <= n && n < x.end)
  const s = k < 0 ? null : spellIn(months[k])
  if (!s || n < s.from || n > s.to) return null
  const before = months[k - 1] && spellIn(months[k - 1])
  const after = months[k + 1] && spellIn(months[k + 1])
  return { from: before && before.to + 1 === s.from ? before.from : s.from, to: after && after.from === s.to + 1 ? after.to : s.to }
}

// ---------- What each station's day is good for ----------

/**
 * What the sutra says each station's day is good for, and what it says to leave: its lists for the 27
 * stations and for the seven kinds, in both parts of the text (T1299 0388c to 0390c, and 二十七宿所為吉凶曆).
 * The keys are Good days purposes. Where the two parts disagree about a station (a haircut on 昴,
 * moving in on 氐) it is left out. The text's lines on war, spells, illness and burial are left out too.
 */
export const DAY_LINES: Record<string, { good?: string; bad?: string }> = {
  any: { good: '鬼翼井' },
  wedding: { good: '畢觜井張翼軫角亢房斗壁奎' },
  engagement: { good: '畢觜井張翼軫角亢房斗壁奎' },
  move: { good: '昴觜' },
  renovation: { good: '畢觜星張翼尾箕斗壁', bad: '氐' },
  property: { good: '翼' },
  bed: { good: '觜' },
  planting: { good: '昴畢星翼亢氐尾箕軫危井女虚斗壁' },
  study: { good: '觜角房奎鬼軫胃婁女虚' },
  travel: { good: '鬼軫胃婁奎井亢女虚危', bad: '畢翼斗壁昴' },
  business: { good: '鬼軫胃婁昴氐虚危' },
  contract: { good: '鬼軫胃婁昴氐虚危' },
  money: { good: '参井危' },
  loan: { good: '觜角房奎', bad: '畢翼斗壁' },
  repay: { good: '觜角房奎虚', bad: '畢心危' },
  invest: { bad: '畢心危' },
  collect: { bad: '畢翼斗壁' },
  job: { good: '鬼張心房' },
  interview: { good: '觜角房奎' },
  haircut: { good: '女軫心觜', bad: '畢翼斗壁' },
  nails: { bad: '畢翼斗壁' },
  clothes: { good: '虚奎鬼井婁畢軫角亢氐房翼斗壁' },
  prayer: { good: '觜角房奎畢翼斗壁鬼軫胃婁星井' },
  pets: { good: '婁奎鬼軫胃亢' },
}
