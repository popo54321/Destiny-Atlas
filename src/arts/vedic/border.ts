// How close a birth time is to a border (docs/world-2026/core/vedic.md, 5.6). Birth times are often
// rounded to five or ten minutes, so the chart is worked out again five minutes earlier and later,
// and what would change is named beside it.
import { zoneOffsetMinutes } from '../../chart/engine/time.ts'
import { dasamsaSign, nakshatraOf, navamsaSign, siderealAscendant, siderealLon, type VedicChart } from './vedic.ts'

const MINUTES = 5

/** What would be different: the rising sign, the Moon's star, the marriage chart (D9), the career chart (D10). */
export type BorderPart = 'rising' | 'star' | 'd9' | 'd10'
export interface Border {
  part: BorderPart
  /** What it would change to, five minutes earlier or later: a sign, or a star for 'star'. */
  earlier: number | null
  later: number | null
}

const known = new WeakMap<VedicChart, Border[]>()

export function borders(c: VedicChart): Border[] {
  if (!c.lagnaKnown || !c.place) return []
  const had = known.get(c)
  if (had) return had
  const { latitude, longitude } = c.place
  const at = (minutes: number) => {
    const t = c.utcMillis + minutes * 60_000
    const asc = siderealAscendant(t, latitude, longitude)
    return { rising: Math.floor(asc / 30), star: nakshatraOf(siderealLon('Moon', t)).index, d9: navamsaSign(asc), d10: dasamsaSign(asc) }
  }
  const [now, before, after] = [at(0), at(-MINUTES), at(MINUTES)]
  const out: Border[] = []
  for (const part of ['rising', 'star', 'd9', 'd10'] as const) {
    const earlier = before[part] === now[part] ? null : before[part]
    const later = after[part] === now[part] ? null : after[part]
    if (earlier !== null || later !== null) out.push({ part, earlier, later })
  }
  known.set(c, out)
  return out
}

/**
 * When clocks go back, the same clock time comes round twice. This says which of the two moments
 * the chart was made for, or null when the time came only once.
 */
export function clockTwice(c: VedicChart): 'first' | 'second' | null {
  if (!c.timeKnown || !c.place) return null
  const off = (t: number) => zoneOffsetMinutes(c.place!.timeZone, t)
  const t = c.utcMillis
  const now = off(t)
  const back = off(t - 3 * 3_600_000) - off(t + 3 * 3_600_000)
  if (back <= 0) return null
  if (off(t + back * 60_000) === now - back) return 'first'
  if (off(t - back * 60_000) === now + back) return 'second'
  return null
}
