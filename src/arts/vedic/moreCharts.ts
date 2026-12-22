// Four further divisional charts (ROADMAP J95; docs/world-2026/core/vedic.md 5.9): home and property (D4), children (D7),
// parents (D12) and study (D24), by Brihat Parashara Hora Shastra 6 and 7. The marriage and career charts are in
// vedic.ts. D30 is left out on purpose: it is read for misfortune. The children chart is read only for how someone gets
// on with children, never for whether or how many they will have.
import { norm } from '../../astro/ephemeris.ts'
import { siderealAscendant, type VedicChart } from './vedic.ts'

export type MoreChart = 'd4' | 'd7' | 'd12' | 'd24'
export const MORE_CHARTS: MoreChart[] = ['d4', 'd7', 'd12', 'd24']

/** Into how many parts each cuts a sign, and the sign the first part of sign `s` falls in (0 Aries; an even index is an odd sign). */
const RULE: Record<MoreChart, { parts: number; sign: (s: number, part: number) => number }> = {
  d4: { parts: 4, sign: (s, part) => s + 3 * part },
  d7: { parts: 7, sign: (s, part) => (s % 2 === 0 ? s : s + 6) + part },
  d12: { parts: 12, sign: (s, part) => s + part },
  d24: { parts: 24, sign: (s, part) => (s % 2 === 0 ? 4 : 3) + part },
}

/** The sign a longitude falls in, taken from the unrounded longitude. */
export function moreSign(chart: MoreChart, lon: number): number {
  const l = norm(lon)
  const s = Math.floor(l / 30)
  const { parts, sign } = RULE[chart]
  return sign(s, Math.min(parts - 1, Math.floor(((l - s * 30) * parts) / 30))) % 12
}

/** The sign the chart would start from five minutes earlier and later, or null where it stays (as border.ts does for D9 and D10). */
export function moreBorder(c: VedicChart, chart: MoreChart): { earlier: number | null; later: number | null } {
  if (!c.lagnaKnown || !c.place) return { earlier: null, later: null }
  const now = moreSign(chart, c.lagna.lon)
  const at = (minutes: number) => {
    const s = moreSign(chart, siderealAscendant(c.utcMillis + minutes * 60_000, c.place!.latitude, c.place!.longitude))
    return s === now ? null : s
  }
  return { earlier: at(-5), later: at(5) }
}
