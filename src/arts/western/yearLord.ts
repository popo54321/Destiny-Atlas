// The year lord, day and night births, and the two lots (ROADMAP J58). The rules, their sources and
// the worked examples are in docs/world-2026/arts/yearlord/. Everything here counts whole signs from
// the rising sign, whatever houses the reader chose for the wheel, so never read `planet.house` or
// `chart.cusps`. Without a birth time and place there is no rising sign, and every function gives null.
import { SIGNS, type Sign } from '../../astro/ephemeris.ts'
import { addDays, isoOf, type YMD } from '../../core/time/index.ts'
import { birthdayIn, runningAge } from '../../core/time/age.ts'
import { RULER, type WesternChart } from './western.ts'

export const LORDS = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'] as const
export type Lord = (typeof LORDS)[number]

/** Where a point stands: its sign, and its house counted in whole signs. */
export interface Spot {
  sign: Sign
  house: number
}

export interface YearOfLife extends Spot {
  /** Birthdays completed. */
  age: number
  lord: Lord
  /** Where the lord stood at birth. */
  at: Spot
  /** The other six of the seven planets born in the year's sign. */
  here: Lord[]
  /** Which of the lord's two lines to say: the care line never stands alone. */
  care: boolean
}

export interface YearSpan extends YearOfLife {
  from: YMD
  /** The day before the next birthday. */
  to: YMD
}

/** Love, marriage, work and loan lines are kept from anyone younger. */
export const ADULT = 18
const isChild = (age: number) => age < ADULT

const before = (a: YMD, b: YMD) => isoOf(a) < isoOf(b)

/** The house of a point, one whole sign to a house, the rising sign first. */
export function wholeHouse(c: WesternChart, lon: number): number | null {
  if (!c.asc) return null
  return ((Math.floor((((lon % 360) + 360) % 360) / 30) - SIGNS.indexOf(c.asc.sign) + 12) % 12) + 1
}

const planet = (c: WesternChart, k: Lord) => c.planets.find((p) => p.key === k)!
const spot = (c: WesternChart, k: Lord): Spot => ({ sign: planet(c, k).sign, house: wholeHouse(c, planet(c, k).lon)! })

/** Signs of ease and of care in how a planet stood at birth. They are never counted against each other. */
export function lordSigns(c: WesternChart, k: Lord): { ease: string[]; care: string[] } | null {
  if (!c.asc || c.dayChart === null) return null
  const p = planet(c, k)
  const { house } = spot(c, k)
  const ease = [
    p.dignity === 'domicile' && 'own sign',
    p.dignity === 'exaltation' && 'exaltation',
    (k === 'Jupiter' || k === 'Venus') && 'kind planet',
    (c.dayChart ? k === 'Saturn' : k === 'Mars') && 'right time of day',
    [1, 5, 10, 11].includes(house) && 'good house',
  ]
  const care = [
    (p.dignity === 'detriment' || p.dignity === 'fall') && 'unfriendly sign',
    p.retrograde && 'retrograde',
    (c.dayChart ? k === 'Mars' : k === 'Saturn') && 'wrong time of day',
    [2, 6, 8, 12].includes(house) && 'quiet house',
  ]
  return { ease: ease.filter((x): x is string => !!x), care: care.filter((x): x is string => !!x) }
}

/** The year of life running on a date: its house, sign and lord. Null before birth, and without a rising sign. */
export function yearLordOn(c: WesternChart, date: YMD): YearOfLife | null {
  if (!c.asc || !c.birth || before(date, c.birth)) return null
  const age = runningAge(c.birth, date) - 1
  const house = (age % 12) + 1
  const sign = SIGNS[(SIGNS.indexOf(c.asc.sign) + house - 1) % 12]
  const lord = RULER[sign].traditional as Lord
  return {
    age,
    house,
    sign,
    lord,
    at: spot(c, lord),
    here: LORDS.filter((k) => k !== lord && planet(c, k).sign === sign),
    care: lordSigns(c, lord)!.care.length > 0,
  }
}

/** Every year of life that touches the dates, each from its birthday to the day before the next. */
export function yearSpans(c: WesternChart, from: YMD, to: YMD): YearSpan[] {
  const out: YearSpan[] = []
  if (!c.asc || !c.birth) return out
  let day = before(from, c.birth) ? c.birth : from
  while (!before(to, day)) {
    const y = yearLordOn(c, day)!
    const next = birthdayIn(c.birth, c.birth.year + y.age + 1)
    out.push({ ...y, from: birthdayIn(c.birth, c.birth.year + y.age), to: addDays(next, -1) })
    day = next
  }
  return out
}

export interface Helpers {
  day: boolean
  /** The planet that helps most easily, and the one that teaches patience. */
  helper: Lord
  helperAt: Spot
  patience: Lord
  patienceAt: Spot
}

export function helpers(c: WesternChart): Helpers | null {
  if (!c.asc || c.dayChart === null) return null
  const helper: Lord = c.dayChart ? 'Jupiter' : 'Venus'
  const patience: Lord = c.dayChart ? 'Mars' : 'Saturn'
  return { day: c.dayChart, helper, helperAt: spot(c, helper), patience, patienceAt: spot(c, patience) }
}

export function lots(c: WesternChart): { fortune: Spot; spirit: Spot } | null {
  if (!c.asc || !c.fortune || !c.spirit) return null
  const at = (p: { sign: Sign; lon: number }): Spot => ({ sign: p.sign, house: wholeHouse(c, p.lon)! })
  return { fortune: at(c.fortune), spirit: at(c.spirit) }
}

/** Under 18 on a date. A chart with no birth date, or a date before birth, is read as a child's. */
export function childOn(c: WesternChart, date: YMD): boolean {
  const y = yearLordOn(c, date)
  return !y || isChild(y.age)
}

/** Whether the wheel, with the houses chosen for it, puts one of the seven planets in another house than here. */
export const wheelDiffers = (c: WesternChart): boolean => LORDS.some((k) => planet(c, k).house !== spot(c, k).house)
