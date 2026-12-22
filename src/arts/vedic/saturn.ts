// Saturn's slower stretches weighed by the person's own chart (docs/world-2026/core/vedic.md, 5.4
// and 5.5): how many of its eight points Saturn has in the sign it passes through, when it steps
// back out for a while, and which new stretch of life begins close to it. reading.ts and
// plainTexts.ts both read this, so the detail and the plain text can't disagree.
import { pointsOf, weightOf, type Weight } from './ashtakavarga.ts'
import type { VedicExtras } from './reading.types.ts'
import { g, type Period, type VedicChart } from './vedic.ts'
import type { SaturnPhase } from './yogas.types.ts'

type SadePart = 12 | 1 | 2
const YEAR = 365.25 * 86_400_000

/** Saturn's points in the sign that is this many places from the birth Moon. */
export function saturnPoints(c: VedicChart, fromMoon: number): number | null {
  const points = pointsOf(c, 'Saturn')
  return points ? points[(g(c, 'Moon').sign + fromMoon - 1) % 12] : null
}

/** The part of Sade Sati with the most points, when one stands alone. */
export function easiestPart(c: VedicChart): SadePart | null {
  const rows = ([12, 1, 2] as const).map((part) => ({ part, n: saturnPoints(c, part) ?? 0 })).sort((a, b) => b.n - a.n)
  return c.lagnaKnown && rows[0].n > rows[1].n ? rows[0].part : null
}

export interface SaturnFacts {
  curr: SaturnPhase | null
  /** Where Saturn stands now inside the stretch, from the Moon; null while it has stepped out. */
  part: number | null
  points: number | null
  weight: Weight | null
  /** The pause running now or still to come in the stretch running now. */
  rest: { start: number; end: number } | null
  next: SaturnPhase | null
  nextRest: { start: number; end: number } | null
}

export function saturnFacts(c: VedicChart, ex: VedicExtras, at: number): SaturnFacts {
  const curr = ex.phases.find((p) => p.start <= at && p.end > at) ?? null
  const next = ex.phases.find((p) => p.kind === 'sade-sati' && p.start > at) ?? null
  const inside = curr?.parts.some((p) => p.house === ex.saturn.house) ?? false
  const points = inside ? saturnPoints(c, ex.saturn.house) : null
  return {
    curr,
    part: inside ? ex.saturn.house : null,
    points,
    weight: points === null ? null : weightOf(points),
    rest: curr?.breaks.find((b) => b.end > at) ?? null,
    next,
    nextRest: next?.breaks[0] ?? null,
  }
}

/** The shorter stretches of life that come next (antardashas), across the end of the long one. */
export function nextStretches(c: VedicChart, at: number, n: number): (Period & { opensChapter: boolean })[] {
  return c.dasha.mahas
    .flatMap((m) => m.antars.map((a, i) => ({ ...a, opensChapter: i === 0 })))
    .filter((a) => a.start > at)
    .slice(0, n)
}

/** A new stretch of life that begins within a year of the next Sade Sati, among the next three. */
export function meetsSadeSati(c: VedicChart, next: SaturnPhase | null, at: number): Period | null {
  if (!next) return null
  return nextStretches(c, at, 3).find((a) => Math.abs(a.start - next.start) < YEAR) ?? null
}
