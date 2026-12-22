// Two people in Nine Star Ki beyond their stars' elements (docs/world-2026/core/japanese.md, rule F;
// ROADMAP J91): where each one's star sits on the year's board, side by side, and the directions that
// suit both. Words only: none of it is a point, so the score stays the elements' alone. No words here.
//
// Tilt against tilt is left out: no source for it was read. That a couple whose main stars press on each
// other may still comfort each other when their month stars agree is from
// unsewiki.com/jp/blog/kyusei-kigaku-fufu-aisei (opened 22 December 2026).
import { addDays, type YMD } from '../../core/time/index.ts'
import { dayNumber } from '../../core/lunisolar/index.ts'
import { starHits, periodEnd, type Hit } from './hits.ts'
import { CYCLE_KIND, boardsOn, relation, yearPeriod, type CycleKind, type NineStarChart, type Palace, type Period } from './ninestar.ts'

/** The next year is told as well once it is this many days away or less. */
export const NEXT_YEAR_LEAD = 60

export interface CoupleYear {
  /** The first day, for a year still to come; the last day otherwise. */
  from: YMD | null
  until: YMD
  a: { palace: Palace; kind: CycleKind; hits: Hit[] }
  b: { palace: Palace; kind: CycleKind; hits: Hit[] }
  /** Good for both by the year's board. */
  directions: Palace[]
}

const side = (p: Period) => {
  const hits = starHits(p)
  const kind = CYCLE_KIND[p.mine]
  // A star that is hit takes the push out of a good year (`lowerTone` in hits.ts does the same).
  return { palace: p.mine, kind: hits.length && kind === 'good' ? ('care' as const) : kind, hits }
}

function coupleYear(a: NineStarChart, b: NineStarChart, solarYear: number, coming: boolean): CoupleYear {
  const pa = yearPeriod(a, solarYear)
  const pb = yearPeriod(b, solarYear)
  const good = (p: Period) => p.dirs.filter((d) => d.status === 'best' || d.status === 'good').map((d) => d.palace)
  const forB = good(pb)
  return {
    from: coming ? periodEnd(yearPeriod(a, solarYear - 1)) : null,
    until: addDays(periodEnd(pa), -1),
    a: side(pa),
    b: side(pb),
    directions: good(pa).filter((d) => forB.includes(d)),
  }
}

/** This year for the two of them, and the next one when it is near. */
export function coupleYears(a: NineStarChart, b: NineStarChart, today: YMD): CoupleYear[] {
  const { year } = boardsOn(today)
  const now = coupleYear(a, b, year, false)
  const n = (d: YMD) => dayNumber(d.year, d.month, d.day)
  return n(now.until) - n(today) < NEXT_YEAR_LEAD ? [now, coupleYear(a, b, year + 1, true)] : [now]
}

/** Main stars that press on each other, softened by month stars that agree. */
export function softened(a: NineStarChart, b: NineStarChart): boolean {
  const presses = (r: ReturnType<typeof relation>) => r === 'you-control' || r === 'controls-you'
  return presses(relation(a.honmei, b.honmei)) && !presses(relation(a.getsumei, b.getsumei))
}
