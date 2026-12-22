// Nine Star Ki (九星氣学): the person's stars, the year, month and day boards read for them,
// and lucky directions. The Japanese almanac day is in almanac.ts. The Lo Shu board itself (stars, squares,
// flight, year, month and day stars) is in core/luoshu, shared with Flying Stars; it is
// re-exported here so the art's own files keep one place to import from.
import { dateAtOffset, type YMD } from '../../core/time/index.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { UTC9, type SolarMonth } from '../../core/lunisolar/index.ts'
import type { DayInfo } from './almanac.ts'
import { FLIGHT, OPPOSITE, STARS, board, japaneseDayStar, monthStar, palaceOf, solarYearMonth, yearStar, type Board, type Element, type Palace, type Star } from '../../core/luoshu/index.ts'

export { FLIGHT, PALACE_EN, PALACE_JA, STARS, board, japaneseDayStar, monthStar, palaceOf, solarYearMonth, yearStar, type Board, type Palace, type Star } from '../../core/luoshu/index.ts'
export { CHOKU, MARKS, ROKUYO, dayInfo, nineStarMonth, type Choku, type DayInfo, type Mark, type Rokuyo, type Spell } from './almanac.ts'
export type { YMD } from '../../core/time/index.ts'

const BRANCHES = '子丑寅卯辰巳午未申酉戌亥'
const BRANCH_PALACE: Palace[] = ['N', 'NE', 'NE', 'E', 'SE', 'SE', 'S', 'SW', 'SW', 'W', 'NW', 'NW']

const GEN: Record<Element, Element> = { water: 'wood', wood: 'fire', fire: 'earth', earth: 'metal', metal: 'water' }
const CTRL: Record<Element, Element> = { water: 'fire', fire: 'metal', metal: 'wood', wood: 'earth', earth: 'water' }
export type Relation = 'same' | 'supports-you' | 'you-support' | 'you-control' | 'controls-you'
export function relation(you: Star, other: Star): Relation {
  const a = STARS[you].element
  const b = STARS[other].element
  if (a === b) return 'same'
  if (GEN[b] === a) return 'supports-you'
  if (GEN[a] === b) return 'you-support'
  if (CTRL[a] === b) return 'you-control'
  return 'controls-you'
}
const goodRelation = (r: Relation) => r === 'same' || r === 'supports-you' || r === 'you-support'

export interface DirectionInfo {
  palace: Palace
  star: Star
  /** `mild`: a lighter bad mark that not every teacher counts. Better to pick another, and never good. */
  status: 'best' | 'good' | 'neutral' | 'mild' | 'bad'
  reasons: string[]
}

/**
 * Lucky and unlucky directions on a board for a person (curanzsounds.com/kyusei/rules, and for 2026
 * yakumoin.info/kyusei/direction_year/id/6/3). A direction with any bad mark is never good, however
 * well its star suits the person; the marks only some teachers count make it `mild`.
 */
function directions(b: Board, honmei: Star, getsumei: Star | null, branch: string, breakLabel: string): DirectionInfo[] {
  const five = FLIGHT.find((p) => b[p] === 5)!
  const mine = FLIGHT.find((p) => b[p] === honmei)!
  const inner = getsumei && getsumei !== honmei ? palaceOf(b, getsumei) : null
  const bi = BRANCHES.indexOf(branch)
  const broken = bi >= 0 ? BRANCH_PALACE[(bi + 6) % 12] : null
  return FLIGHT.filter((p) => p !== 'C').map((palace) => {
    const star = b[palace]
    const reasons: string[] = []
    if (palace === five) reasons.push('五黄殺 (Five Yellow: the heaviest bad direction)')
    if (five !== 'C' && palace === OPPOSITE[five]) reasons.push('暗剣殺 (Dark Sword: trouble from outside)')
    if (palace === mine) reasons.push('本命殺 (your own star: trouble through yourself)')
    if (mine !== 'C' && palace === OPPOSITE[mine]) reasons.push('本命的殺 (opposite your star: plans go off target)')
    if (palace === broken) reasons.push(`${breakLabel} (the direction broken by this period's animal)`)
    const heavy = reasons.length > 0
    if (palace === inner) reasons.push('月命殺 (your month star)')
    if (inner && inner !== 'C' && palace === OPPOSITE[inner]) reasons.push('月命的殺 (opposite your month star)')
    if (palace === OPPOSITE[STARS[star].home]) reasons.push('定位対冲 (a star opposite its home)')
    if (reasons.length) return { palace, star, status: heavy ? 'bad' : 'mild', reasons }
    const g1 = goodRelation(relation(honmei, star)) && star !== 5
    const g2 = getsumei ? goodRelation(relation(getsumei, star)) : true
    return { palace, star, status: g1 && g2 ? 'best' : g1 ? 'good' : 'neutral', reasons }
  })
}

/**
 * The tilt palace (傾斜宮) when the year star and the month star are the same, so the star sits in
 * the centre of its own month board (中宮傾斜): the usual table, from yakumoin.info/about/keisha.
 * Double Five is left out: tables give one answer for men and another for women, and schools differ.
 */
const CENTRE_TILT: Record<Star, Palace | null> = { 1: 'S', 2: 'NW', 3: 'SE', 4: 'E', 5: null, 6: 'SW', 7: 'NE', 8: 'W', 9: 'N' }

export interface NineStarChart {
  honmei: Star
  getsumei: Star
  nichimei: Star
  keisha: Palace | null
  solarYear: number
  birthBoard: Board
  monthBoard: Board
  gender: string
}

export function nineStarChart(base: ChartResult): NineStarChart {
  const sy = solarYearMonth(base.utcMillis)
  const honmei = yearStar(sy.year)
  const getsumei = monthStar(honmei, sy.month)
  const mb = board(getsumei)
  let keisha: Palace | null = FLIGHT.find((p) => mb[p] === honmei)!
  if (keisha === 'C') keisha = CENTRE_TILT[honmei]
  return {
    honmei,
    getsumei,
    nichimei: japaneseDayStar(base.input.date),
    keisha,
    solarYear: sy.year,
    birthBoard: board(honmei),
    monthBoard: mb,
    gender: base.input.gender,
  }
}

const yearBranch = (solarYear: number) => BRANCHES[(((solarYear - 4) % 12) + 12) % 12]
const monthBranchOf = (solarMonth: number) => BRANCHES[(solarMonth + 1) % 12]
/** Solar month 1 (寅) starts at 立春 in early February, so month m starts in Gregorian month m + 1. */
export const SOLAR_MONTH_START = ['4 Feb', '6 Mar', '5 Apr', '5 May', '6 Jun', '7 Jul', '7 Aug', '8 Sep', '8 Oct', '7 Nov', '7 Dec', '6 Jan']

/**
 * The solar year and month whose boards rule a calendar day in Japan: the whole day a solar term
 * falls on takes the new board. A birth still goes by its exact moment (`solarYearMonth`).
 */
export const boardsOn = (d: YMD): SolarMonth => UTC9.solarMonth(d)
/** The same for a moment, read on the calendar in Japan. */
export function boardsAt(ms: number): SolarMonth {
  const t = dateAtOffset(ms, 9)
  return boardsOn({ year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate() })
}

export interface Period {
  solarYear: number
  solarMonth?: number
  center: Star
  board: Board
  branch: string
  mine: Palace
  dirs: DirectionInfo[]
}

export function yearPeriod(c: NineStarChart, solarYear: number): Period {
  const center = yearStar(solarYear)
  const b = board(center)
  const branch = yearBranch(solarYear)
  return { solarYear, center, board: b, branch, mine: palaceOf(b, c.honmei), dirs: directions(b, c.honmei, c.getsumei, branch, '歳破') }
}

export function monthPeriod(c: NineStarChart, solarYear: number, solarMonth: number): Period {
  const center = monthStar(yearStar(solarYear), solarMonth)
  const b = board(center)
  const branch = monthBranchOf(solarMonth)
  return { solarYear, solarMonth, center, board: b, branch, mine: palaceOf(b, c.honmei), dirs: directions(b, c.honmei, c.getsumei, branch, '月破') }
}

/** How a year feels by where your star sits: good for pushing ahead, a resting year, or a year of change to take carefully. */
export type CycleKind = 'good' | 'rest' | 'care'
export const CYCLE_KIND: Record<Palace, CycleKind> = { N: 'rest', SW: 'rest', E: 'good', SE: 'good', C: 'care', NW: 'good', W: 'good', NE: 'care', S: 'care' }
/** The usual Japanese name for the luck of a year in each square (運気). */
export const CYCLE_JA: Record<Palace, string> = { N: '停滞運', SW: '準備運', E: '発展運', SE: '成熟運', C: '八方塞がり', NW: '充実運', W: '収穫運', NE: '変化運', S: '頂上運' }

export interface CycleYear {
  solarYear: number
  palace: Palace
  kind: CycleKind
  now: boolean
}

/** Where your star sits in a solar year (from 立春). */
const yearPalace = (c: NineStarChart, solarYear: number): Palace => palaceOf(board(yearStar(solarYear)), c.honmei)

/**
 * The nine-year round that holds a solar year: it opens with the year your star sits in the north
 * (the resting year at the bottom of the round) and runs N, SW, E, SE, C, NW, W, NE, S.
 */
export function nineYearCycle(c: NineStarChart, solarYear: number): CycleYear[] {
  let start = solarYear
  while (yearPalace(c, start) !== 'N') start--
  return Array.from({ length: 9 }, (_, i) => {
    const y = start + i
    const palace = yearPalace(c, y)
    return { solarYear: y, palace, kind: CYCLE_KIND[palace], now: y === solarYear }
  })
}

/** The first year after `solarYear` of a kind. */
export function nextCycleYear(c: NineStarChart, solarYear: number, kind: CycleKind): number {
  for (let y = solarYear + 1; ; y++) if (CYCLE_KIND[yearPalace(c, y)] === kind) return y
}

export function dayDirections(c: NineStarChart, info: DayInfo): DirectionInfo[] {
  return directions(board(info.star), c.honmei, c.getsumei, info.ganzhi[1], '日破')
}
