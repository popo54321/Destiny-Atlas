// Ashtakavarga: how many of eight points each planet has in each sign for this person. A planet
// passing through a sign later on brings the points it has there. The tables are Brihat Parashara
// Hora Shastra ch. 66, as given with their checks in docs/world-2026/core/vedic.md, 5.5. Some books
// print a few of the Moon and Venus rows differently; the app follows Parashara's.
import { SEVEN, g, houseFrom, type Graha, type VedicChart } from './vedic.ts'

type From = 'Sun' | 'Moon' | 'Mars' | 'Mercury' | 'Jupiter' | 'Venus' | 'Saturn' | 'Lagna'
const FROM: From[] = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Lagna']

/** The houses that give a point, counted from each planet's birth sign (that sign is 1) in FROM's order. */
const GIVES: Record<string, number[][]> = {
  Sun: [[1, 2, 4, 7, 8, 9, 10, 11], [3, 6, 10, 11], [1, 2, 4, 7, 8, 9, 10, 11], [3, 5, 6, 9, 10, 11, 12], [5, 6, 9, 11], [6, 7, 12], [1, 2, 4, 7, 8, 9, 10, 11], [3, 4, 6, 10, 11, 12]],
  Moon: [[3, 6, 7, 8, 10, 11], [1, 3, 6, 7, 9, 10, 11], [2, 3, 5, 6, 10, 11], [1, 3, 4, 5, 7, 8, 10, 11], [1, 2, 4, 7, 8, 10, 11], [3, 4, 5, 7, 9, 10, 11], [3, 5, 6, 11], [3, 6, 10, 11]],
  Mars: [[3, 5, 6, 10, 11], [3, 6, 11], [1, 2, 4, 7, 8, 10, 11], [3, 5, 6, 11], [6, 10, 11, 12], [6, 8, 11, 12], [1, 4, 7, 8, 9, 10, 11], [1, 3, 6, 10, 11]],
  Mercury: [[5, 6, 9, 11, 12], [2, 4, 6, 8, 10, 11], [1, 2, 4, 7, 8, 9, 10, 11], [1, 3, 5, 6, 9, 10, 11, 12], [6, 8, 11, 12], [1, 2, 3, 4, 5, 8, 9, 11], [1, 2, 4, 7, 8, 9, 10, 11], [1, 2, 4, 6, 8, 10, 11]],
  Jupiter: [[1, 2, 3, 4, 7, 8, 9, 10, 11], [2, 5, 7, 9, 11], [1, 2, 4, 7, 8, 10, 11], [1, 2, 4, 5, 6, 9, 10, 11], [1, 2, 3, 4, 7, 8, 10, 11], [2, 5, 6, 9, 10, 11], [3, 5, 6, 12], [1, 2, 4, 5, 6, 7, 9, 10, 11]],
  Venus: [[8, 11, 12], [1, 2, 3, 4, 5, 8, 9, 11, 12], [3, 4, 6, 9, 11, 12], [3, 5, 6, 9, 11], [5, 8, 9, 10, 11], [1, 2, 3, 4, 5, 8, 9, 10, 11], [3, 4, 5, 8, 9, 10, 11], [1, 2, 3, 4, 5, 8, 9, 11]],
  Saturn: [[1, 2, 4, 7, 8, 10, 11], [3, 6, 11], [3, 5, 6, 10, 11, 12], [6, 8, 9, 10, 11, 12], [5, 6, 11, 12], [6, 11, 12], [3, 5, 6, 11], [1, 3, 4, 6, 10, 11]],
}

/** The planet's points in each sign, Aries first; null without a rising sign, whose column is then missing. */
export function pointsOf(c: VedicChart, planet: Graha): number[] | null {
  if (!c.lagnaKnown || !GIVES[planet]) return null
  const at = FROM.map((f) => (f === 'Lagna' ? c.lagna.sign : g(c, f).sign))
  return Array.from({ length: 12 }, (_, sign) => GIVES[planet].filter((houses, i) => houses.includes(houseFrom(at[i], sign))).length)
}

/** All seven planets' points added up, by house from the rising sign. */
export function pointsByHouse(c: VedicChart): number[] | null {
  if (!c.lagnaKnown) return null
  const all = SEVEN.map((p) => pointsOf(c, p)!)
  return Array.from({ length: 12 }, (_, h) => all.reduce((sum, row) => sum + row[(c.lagna.sign + h) % 12], 0))
}

export type Weight = 'heavy' | 'even' | 'light'
/** 0 to 3 points heavy, 4 even, 5 to 8 light. Present-day practice (dekhopanchang.com/en/learn/gochar); no old text we opened gives a cut. */
export const weightOf = (points: number): Weight => (points <= 3 ? 'heavy' : points === 4 ? 'even' : 'light')

/** How a planet's stay in a sign weighs for this person; null when the points can't be worked out. */
export function weightIn(c: VedicChart, planet: 'Jupiter' | 'Saturn', sign: number): Weight | null {
  const points = pointsOf(c, planet)
  return points ? weightOf(points[sign]) : null
}
