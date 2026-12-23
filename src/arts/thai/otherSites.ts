// The same birth by the other calculation (ROADMAP J78): where the rising sign and eight planets
// stand by ลาหิรี, which two Thais in three would find different somewhere on another site, and the
// rising sign counted from 06:00 in place of the real sunrise. The app's own chart never uses these.
// Ketu is left out, since Thai Ketu is a point with a rule of its own, and so is Uranus.
import { houseFrom } from '../../astro/ephemeris.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { BANGKOK } from '../../core/time/index.ts'
import { siderealAscendant, siderealLon, type Graha } from '../vedic/vedic.ts'
import { S, type Body, type ThaiChart } from './thai.ts'

const GRAHA = { sun: 'Sun', moon: 'Moon', mars: 'Mars', mercury: 'Mercury', jupiter: 'Jupiter', venus: 'Venus', saturn: 'Saturn', rahu: 'Rahu' } as const satisfies Partial<Record<Body, Graha>>

export interface SignPair {
  key: 'ascendant' | keyof typeof GRAHA
  /** Signs 0 to 11, and the houses when there is a rising sign. */
  ours: number
  theirs: number
  ourHouse?: number
  theirHouse?: number
}
export interface OtherSites {
  rows: SignPair[]
  /** Those that stand in another sign, the rising sign first. */
  differ: SignPair[]
  /** The rising sign counted from 06:00, for a birth in Thailand, when it is not the app's. */
  sixRising?: number
}

export function otherSites(base: ChartResult, c: ThaiChart): OtherSites {
  const ms = base.utcMillis
  // Bangkok stands in for a missing birth place, as in the chart itself.
  const { latitude, longitude } = c.lagnaFrom === 'bangkok' ? BANGKOK : base.input
  const signOf = (lon: number) => Math.floor(lon / 30) % 12
  const rising = c.lagna && latitude != null && longitude != null ? signOf(siderealAscendant(ms, latitude, longitude)) : undefined
  const house = (sign: number) => (rising === undefined ? undefined : houseFrom(rising, sign))
  const rows: SignPair[] = []
  if (c.lagna && rising !== undefined) rows.push({ key: 'ascendant', ours: c.lagna.sign, theirs: rising, ourHouse: 1, theirHouse: 1 })
  for (const p of c.planets) {
    if (!(p.key in GRAHA)) continue
    const key = p.key as keyof typeof GRAHA
    const theirs = signOf(siderealLon(GRAHA[key], ms))
    rows.push({ key, ours: p.sign, theirs, ourHouse: p.house, theirHouse: house(theirs) })
  }
  // 06:00 on Bangkok's old clock: the fixed sunrise of the textbooks (ลัคนาสามัญ), which suriyayatra takes when none is given.
  const six = c.lagna && c.lagnaTimes === 'book' && base.input.timeZone === 'Asia/Bangkok' ? Math.floor(S.ascendant({ at: c.at }) / 1800) : undefined
  return { rows, differ: rows.filter((r) => r.ours !== r.theirs), ...(six !== undefined && six !== c.lagna?.sign ? { sixRising: six } : {}) }
}
