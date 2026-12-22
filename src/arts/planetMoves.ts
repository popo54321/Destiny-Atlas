// What the pages need for the moves of Rahu, Saturn and Jupiter (ROADMAP J77): the Thai dates and
// meanings from the Thai art, the person's rising sign, and the dates by the Indian (ลาหิรี)
// calculation, which some Thai sites print.
import type { ChartResult } from '../chart/engine/chart.ts'
import { addDays, type YMD } from '../core/time/index.ts'
import { MOVERS, movesBetween, thaiClock, type Move, type Mover } from './thai/moves.ts'
import { SIGN_EN, thaiChart, type ThaiChart } from './thai/thai.ts'
import { siderealLon } from './vedic/vedic.ts'

export { MOVERS, MOVE_AFTER, MOVE_LEAD, houseFrom, isStrong, movesBetween, movesNear, signNow, thaiClock, yearRole } from './thai/moves.ts'
export type { Move, Mover } from './thai/moves.ts'
export { MOVE_TEXT, type MoveMark } from './thai/movesText.ts'
export { HOUSE_PART } from './thai/dailyTexts.ts'
export { TWO_WAYS } from './thai/twoWays.ts'
export { SIGN_EN }
export type { ThaiChart }

const charts = new WeakMap<ChartResult, ThaiChart>()
/** The person's Thai chart, worked out once. Its `lagna` is missing without a birth time and place. */
export function thaiChartOf(chart: ChartResult): ThaiChart {
  let c = charts.get(chart)
  if (!c) charts.set(chart, (c = thaiChart(chart)))
  return c
}

const GRAHA = { rahu: 'Rahu', saturn: 'Saturn', jupiter: 'Jupiter' } as const
const DAY = 86_400_000

/** The same moves by ลาหิรี, which measures the planets' real places in the sky from the Indian starting point. */
export function lahiriMoves(from: YMD, to: YMD, planets: readonly Mover[] = MOVERS): Move[] {
  const start = Date.UTC(from.year, from.month - 1, from.day) - 7 * 3_600_000
  const end = Date.UTC(to.year, to.month - 1, to.day) + 17 * 3_600_000
  const out: Move[] = []
  for (const planet of planets) {
    const sign = (ms: number) => Math.floor(siderealLon(GRAHA[planet], ms) / 30)
    let before = sign(start)
    for (let t = start; t < end; t += DAY) {
      const after = sign(t + DAY)
      if (after === before) continue
      let [a, b] = [t, t + DAY]
      while (b - a > 30_000) {
        const mid = (a + b) / 2
        if (sign(mid) === before) a = mid
        else b = mid
      }
      out.push({ planet, ms: b, ...thaiClock(b), from: before, to: after, back: planet !== 'rahu' && (before - after + 12) % 12 === 1 })
      before = after
    }
  }
  return out.sort((x, y) => x.ms - y.ms)
}

/** The same move by the two calendars: the pair can be some weeks apart, and either may be missing. */
export interface MovePair {
  thai: Move | null
  lahiri: Move | null
}
/** Two dates for one move are a month apart at most; more than this is another stay. */
const SAME_MOVE = 60 * DAY
export function pairMoves(thai: readonly Move[], lahiri: readonly Move[]): MovePair[] {
  const left = [...lahiri]
  const pairs: MovePair[] = thai.map((m) => {
    const i = left.findIndex((x) => x.planet === m.planet && x.from === m.from && x.to === m.to && Math.abs(x.ms - m.ms) < SAME_MOVE)
    return { thai: m, lahiri: i < 0 ? null : left.splice(i, 1)[0] }
  })
  const at = (p: MovePair) => (p.thai ?? p.lahiri)!.ms
  return [...pairs, ...left.map((x) => ({ thai: null, lahiri: x }))].sort((a, b) => at(a) - at(b))
}

/** Both sets of dates for two years. A pair counts when either date falls in them, so the search starts and ends a little outside. */
export function bothDates(year: number): MovePair[] {
  const from: YMD = { year, month: 1, day: 1 }
  const to: YMD = { year: year + 1, month: 12, day: 31 }
  const wide = [addDays(from, -60), addDays(to, 60)] as const
  const inside = (y?: number) => y === year || y === year + 1
  return pairMoves(movesBetween(...wide), lahiriMoves(...wide)).filter((p) => inside(p.thai?.date.year) || inside(p.lahiri?.date.year))
}
