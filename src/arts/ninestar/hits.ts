// What lands on the person's own star in a year or a month (docs/world-2026/core/japanese.md, rule D):
// - its square is also 暗剣殺, or 歳破 / 月破, the period's clash. In the centre, or for star five, whose
//   own square is the Five Yellow, 暗剣殺 can't fall there;
// - 被同会: the star that sits in its home square, which stands for what comes from other people. For a
//   year only: the source (uranai-laboratory.com/nine-star-ki-doukai) reads a month against the year's
//   board, another sum. 同会, the square your star itself sits in, is what the year texts already say.
import { UTC9, fromDayNumber } from '../../core/lunisolar/index.ts'
import type { YMD } from '../../core/time/index.ts'
import { STARS, type NineStarChart, type Period, type Star } from './ninestar.ts'

export type Hit = 'outside' | 'clash'

export function starHits(p: Period): Hit[] {
  const reasons = p.dirs.find((d) => d.palace === p.mine)?.reasons ?? []
  const has = (...terms: string[]) => reasons.some((r) => terms.includes(r.split(' ')[0]))
  return [...(has('暗剣殺') ? (['outside'] as const) : []), ...(has('歳破', '月破') ? (['clash'] as const) : [])]
}

/** The star visiting the home square of the person's star, or null when that is their own star, home for the period. */
export function visitor(p: Period, c: NineStarChart): Star | null {
  const s = p.board[STARS[c.honmei].home]
  return s === c.honmei ? null : s
}

/** The first day of the next year or month, when a hit is over. */
export function periodEnd(p: Period): YMD {
  // Solar month m starts at term 2m as core/lunisolar numbers them; the 12th at term 0, in January.
  const next = p.solarMonth === undefined ? 1 : (p.solarMonth % 12) + 1
  const year = p.solarMonth === undefined || p.solarMonth === 12 ? p.solarYear + 1 : next === 12 ? p.solarYear + 1 : p.solarYear
  const index = next === 12 ? 0 : next * 2
  return fromDayNumber(UTC9.terms(year).filter((t) => t.index === index).map((t) => t.day).find((d) => fromDayNumber(d).year === year)!)
}

/** A hit takes the shine off a good time and makes a mixed one hard. */
export function lowerTone<T extends 'favourable' | 'mixed' | 'challenging'>(tone: T, hits: Hit[]): T | 'mixed' | 'challenging' {
  return !hits.length ? tone : tone === 'favourable' ? 'mixed' : 'challenging'
}
