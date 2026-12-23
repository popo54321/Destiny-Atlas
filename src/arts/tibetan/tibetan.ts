// The sums of Tibetan elements (ROADMAP J60, docs/world-2026/arts/tibetan/rules.md and calculation.md):
// the birth year's animal and element, its five forces, how a year meets them, the yearly seat with its
// directions, the careful years, the personal weekdays and the day's pair of elements. No words here.
//
// The year turns at Losar for all of it. That is a choice between two real customs, and for the seat it is
// the app's own; a birth the other customs count otherwise gets a second answer (`others`).
import type { ChartResult } from '../../chart/engine/chart.ts'
import { yearStar, type Star } from '../../core/luoshu/index.ts'
import { inTibetanRange, newYear, tibetanDate, tibetanDay, yearFromMonth11, yearOn } from '../../core/tibetan/calendar.ts'
import type { Count, Seat } from '../../core/tibetan/seat.ts'
import { todayYmd } from '../../core/time/today.ts'
import { weekdayOf } from '../../core/time/date.ts'
import { isoOf, type YMD } from '../../core/time/date.ts'

const mod = (a: number, b: number) => ((a % b) + b) % b

/** In the order each feeds the next. Tibetans say iron where the Chinese arts say metal, so the app's own `Element` isn't used. */
export const ELEMENTS = ['wood', 'fire', 'earth', 'iron', 'water'] as const
export type El = (typeof ELEMENTS)[number]
/** Always shown in this order, for everybody. */
export const FORCES = ['vitality', 'body', 'power', 'luck', 'spirit'] as const
export type Force = (typeof FORCES)[number]
export type Forces = Record<Force, El>

/** 0 the Mouse to 11 the Pig. */
export const animalOf = (year: number): number => mod(year - 4, 12)
export const elementOf = (year: number): El => ELEMENTS[Math.floor(mod(year - 4, 10) / 2)]

/** Vitality, luck, spirit and the key for the body, by animal (Janson, appendix E). Erlewine's iron for the luck of Ox, Snake and Bird is a misprint. */
const BY_ANIMAL: readonly (readonly [El, El, El, El])[] = [
  ['water', 'wood', 'iron', 'wood'],
  ['earth', 'water', 'fire', 'wood'],
  ['wood', 'iron', 'water', 'water'],
  ['wood', 'fire', 'water', 'water'],
  ['earth', 'wood', 'fire', 'iron'],
  ['fire', 'water', 'wood', 'iron'],
  ['fire', 'iron', 'wood', 'wood'],
  ['earth', 'fire', 'fire', 'wood'],
  ['iron', 'wood', 'earth', 'water'],
  ['iron', 'water', 'earth', 'water'],
  ['earth', 'iron', 'fire', 'iron'],
  ['water', 'fire', 'iron', 'iron'],
]
const step = (from: El, to: El) => mod(ELEMENTS.indexOf(to) - ELEMENTS.indexOf(from), 5)
/** The body, by how the year's element stands to the animal's key. */
const BODY: readonly El[] = ['iron', 'water', 'fire', 'earth', 'wood']

/** The five forces of a year: a birth year's or the present one's. */
export function yearForces(year: number): Forces {
  const [vitality, luck, spirit, key] = BY_ANIMAL[animalOf(year)]
  const power = elementOf(year)
  return { vitality, body: BODY[step(key, power)], power, luck, spirit }
}

/** What the year does for a force, best first. The order is the sources'; no source gives points or a total, so nor does the app. */
export const RESULTS = ['strong', 'good', 'well', 'even', 'bumps', 'gently'] as const
export type Result = (typeof RESULTS)[number]
/** White and black pebbles, as Tibetan calendars print them. */
export const PEBBLES: Record<Result, readonly [white: number, black: number]> = { strong: [3, 0], good: [2, 0], well: [1, 0], even: [1, 1], bumps: [0, 1], gently: [0, 2] }

export function meet(mine: El, theirs: El): Result {
  const d = step(mine, theirs)
  if (d === 0) return mine === 'water' || mine === 'earth' ? 'well' : 'bumps'
  return (['even', 'good', 'gently', 'strong'] as const)[d - 1]
}

export type YearResults = Record<Force, Result>
export function meetYear(birthYear: number, year: number): YearResults {
  const [mine, theirs] = [yearForces(birthYear), yearForces(year)]
  return Object.fromEntries(FORCES.map((f) => [f, meet(mine[f], theirs[f])])) as YearResults
}

/**
 * What the first line of a year names. Vitality and the body are never the only things to go gently
 * with, and with no white result nothing is named (docs/world-2026/arts/tibetan/culture.md, part 4).
 */
export function yearOpening(r: YearResults): { best: Force[]; gently: Force[]; small: boolean } {
  const of = (...xs: Result[]) => FORCES.filter((f) => xs.includes(r[f]))
  const strong = of('strong', 'good')
  const best = strong.length ? strong : of('well')
  const low = of('bumps', 'gently')
  return { best, gently: best.length && low.some((f) => f !== 'vitality' && f !== 'body') ? low : [], small: !best.length }
}

/** The year of one's own animal, or of the one opposite. Never the birth year itself. */
export function carefulYear(birthYear: number, year: number): 'own' | 'opposite' | null {
  if (year <= birthYear) return null
  const d = mod(year - birthYear, 12)
  return d === 0 ? 'own' : d === 6 ? 'opposite' : null
}

// ---------- The seat of the year ----------

export { SEATS, countedAge, seatOf, type Count, type Seat } from '../../core/tibetan/seat.ts'

export type Dir = 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w' | 'nw'
export const DIR_USES = ['best', 'lively', 'gain', 'travel'] as const
export type DirUse = (typeof DIR_USES)[number]
/** The four good directions of each seat (Erlewine, page 55), then the four others round the compass. */
const GOOD_DIRS: Record<Seat, readonly [Dir, Dir, Dir, Dir]> = {
  fire: ['n', 'e', 'se', 's'],
  earth: ['nw', 'ne', 'w', 'sw'],
  iron: ['ne', 'nw', 'sw', 'w'],
  sky: ['sw', 'w', 'ne', 'nw'],
  water: ['s', 'se', 'e', 'n'],
  mountain: ['w', 'sw', 'nw', 'ne'],
  wood: ['se', 's', 'n', 'e'],
  wind: ['e', 'n', 's', 'se'],
}
const ROUND: readonly Dir[] = ['n', 'ne', 'e', 'se', 's', 'sw', 'w', 'nw']
export function seatDirections(seat: Seat): { good: Record<DirUse, Dir>; less: Dir[] } {
  const dirs = GOOD_DIRS[seat]
  return { good: Object.fromEntries(DIR_USES.map((u, i) => [u, dirs[i]])) as Record<DirUse, Dir>, less: ROUND.filter((d) => !dirs.includes(d)) }
}

// ---------- The person ----------

export interface Tibetan {
  /** The Tibetan birth year, named by the Western year it begins in. */
  year: number
  animal: number
  element: El
  forces: Forces
  /** The birth number (mewa), 1 to 9. */
  number: Star
  /** The count the birth details give. The other is always one tap away. */
  count: Count
  /** Another year some would give this birth, and why. */
  others: { why: 'dawn' | 'calendar' | 'astrologers'; year: number }[]
}

const kept = new WeakMap<ChartResult, Tibetan | null>()
/** Null before 1900 and after 2049, where the calendar hasn't been checked. */
export function tibetanOf(chart: ChartResult): Tibetan | null {
  const hit = kept.get(chart)
  if (hit !== undefined) return hit
  const { date, time, gender } = chart.input
  let out: Tibetan | null = null
  if (inTibetanRange(date.year)) {
    const day = tibetanDate(date, time)
    const year = yearOn(day)
    const others: Tibetan['others'] = []
    if (!time && isoOf(date) === isoOf(newYear(date.year))) others.push({ why: 'dawn', year: year - 1 })
    const other = yearOn(day, 'tsurphu')
    if (other !== year) others.push({ why: 'calendar', year: other })
    const early = yearFromMonth11(day)
    if (early !== year) others.push({ why: 'astrologers', year: early })
    out = { year, animal: animalOf(year), element: elementOf(year), forces: yearForces(year), number: yearStar(year), count: gender === 'female' ? 'woman' : 'man', others }
  }
  kept.set(chart, out)
  return out
}

/** The Tibetan year running now. */
export const yearNow = (today: Date = new Date()): number => yearOn(tibetanDate(todayYmd(today), { hour: today.getHours() }))

// ---------- Days ----------

/** Best, good and light weekday of each animal, 0 Sunday to 6 Saturday (Benchen, with Rabten and Wood; Erlewine's Snake and Monkey differ and are wrong). */
const WEEKDAYS: readonly (readonly [number, number, number])[] = [
  [3, 2, 6], [6, 3, 4], [4, 6, 5], [4, 6, 5], [0, 3, 4], [2, 5, 3],
  [2, 5, 3], [5, 1, 4], [5, 4, 2], [5, 4, 2], [1, 3, 4], [3, 2, 6],
]
export const weekdaysOf = (animal: number) => {
  const [best, good, light] = WEEKDAYS[animal]
  return { best, good, light }
}

/** The four elements of the Indian side of the art, which the days use. They are not the five above. */
export type DayEl = 'fire' | 'water' | 'wind' | 'earth'
const WEEKDAY_EL: readonly DayEl[] = ['fire', 'water', 'fire', 'water', 'wind', 'earth', 'earth']
/** By the Moon's place in the calendar, 0 Tha-kar to 26 Nam-dru (Henning's day lists). */
const PLACE_EL: readonly DayEl[] = [
  'wind', 'fire', 'fire', 'earth', 'wind', 'water', 'wind', 'fire', 'water', 'fire', 'fire', 'wind', 'wind', 'wind',
  'wind', 'fire', 'earth', 'earth', 'water', 'water', 'earth', 'earth', 'water', 'earth', 'fire', 'water', 'water',
]

/** The ten pairs a weekday and a Moon place can make (Berzin, part 9), under the app's own short names. */
export type Pair = 'build' | 'people' | 'fun' | 'grow' | 'mend' | 'go' | 'details' | 'patience' | 'debate' | 'quiet'
const PAIRS: Record<string, Pair> = {
  'earth earth': 'build', 'water water': 'people', 'earth water': 'fun', 'fire fire': 'grow', 'wind wind': 'mend',
  'fire wind': 'go', 'earth wind': 'details', 'water wind': 'patience', 'earth fire': 'debate', 'fire water': 'quiet',
}
/** The source's four groups: excellent, good, poor and worst. The numbers are the app's own. */
export const PAIR_POINTS: Record<Pair, 2 | 1 | -1 | -2> = { build: 2, people: 2, fun: 2, grow: 1, mend: 1, go: 1, details: -1, patience: -1, debate: -1, quiet: -2 }

const pairs = new Map<string, { pair: Pair; weekday: DayEl; moon: DayEl }>()
/** The day's pair of elements, the same for everyone. */
export function dayPair(date: YMD): { pair: Pair; weekday: DayEl; moon: DayEl } {
  const iso = isoOf(date)
  const hit = pairs.get(iso)
  if (hit) return hit
  const weekday = WEEKDAY_EL[weekdayOf(date)]
  const moon = PLACE_EL[tibetanDay(date).place]
  const out = { pair: PAIRS[[weekday, moon].sort().join(' ')], weekday, moon }
  if (pairs.size > 4000) pairs.clear()
  pairs.set(iso, out)
  return out
}
