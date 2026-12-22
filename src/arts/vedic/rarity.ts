// How rare each special pattern (yoga) is, and which years of life it belongs to
// (docs/world-2026/core/vedic.md, 5.7). Most people have several, so the reading leads with the
// clear ones that few people share and leaves the softened ones to the details.
import type { VedicChart, Graha } from './vedic.ts'
import type { Yoga } from './yogas.types.ts'

/**
 * Share of births, in percent, that have each pattern at all and without a weakness. Measured with
 * findYogas over 40,000 random births between 1940 and 2025 in Thailand (20,000 all over the world
 * gave the same to within half a point). rarity.test.ts measures a smaller set again.
 */
export const SHARE: Record<string, { has: number; clear: number }> = {
  raja: { has: 86, clear: 30 },
  dhana: { has: 74, clear: 34 },
  budhaditya: { has: 51, clear: 19.5 },
  neecha: { has: 43, clear: 35 },
  gajakesari: { has: 33, clear: 22.5 },
  'mahapurusha-Venus': { has: 9.3, clear: 8.1 },
  'mahapurusha-Saturn': { has: 9.2, clear: 8.4 },
  'mahapurusha-Jupiter': { has: 8.1, clear: 7.5 },
  'mahapurusha-Mars': { has: 7.4, clear: 6.2 },
  'mahapurusha-Mercury': { has: 5.4, clear: 3.2 },
}
/** Without a birth time one rescue rule can't be checked, so a clear rescue is rarer. */
const NEECHA_NO_TIME = { has: 40, clear: 27 }
/** Kaal Sarp, fully formed. */
export const KAAL_SARP_SHARE = 7.6

export const familyOf = (id: string) => (id.startsWith('mahapurusha-') ? id : id.split('-')[0])
export const shareOf = (y: Pick<Yoga, 'id'>, lagnaKnown: boolean) => (familyOf(y.id) === 'neecha' && !lagnaKnown ? NEECHA_NO_TIME : SHARE[familyOf(y.id)])

/** "1 person in …": whole numbers, and tens from 20 up. */
export function oneIn(percent: number): number {
  const n = 100 / percent
  return n < 20 ? Math.round(n) : Math.round(n / 10) * 10
}

/** Clear ones first, then the rarest. */
export const ranked = (ys: Yoga[], lagnaKnown: boolean): Yoga[] =>
  [...ys].sort((a, b) => Number(b.strong) - Number(a.strong) || shareOf(a, lagnaKnown).clear - shareOf(b, lagnaKnown).clear)

export interface Chapter {
  lord: Graha
  start: number
  end: number
  when: 'past' | 'now' | 'ahead'
}
const YEAR = 365.25 * 86_400_000

/** The long chapters of a pattern's planets, from birth to 80. */
export function chaptersOf(c: VedicChart, planets: Graha[], at: number): Chapter[] {
  return c.dasha.mahas
    .filter((m) => planets.includes(m.lord) && m.end > c.utcMillis && m.start < c.utcMillis + 80 * YEAR)
    .map((m) => ({ lord: m.lord, start: Math.max(m.start, c.utcMillis), end: m.end, when: m.end <= at ? ('past' as const) : m.start > at ? ('ahead' as const) : ('now' as const) }))
}
/** The chapter worth naming: the one running, else the next, else the last. */
export function chapterFor(c: VedicChart, planets: Graha[], at: number): Chapter | null {
  const all = chaptersOf(c, planets, at)
  return all.find((x) => x.when !== 'past') ?? all.at(-1) ?? null
}

/** A royal or wealth pattern whose planets have no chapter before 80 has no time to work in. */
export const hasTime = (c: VedicChart, y: Yoga) => (y.kind !== 'raja' && y.kind !== 'dhana') || chaptersOf(c, y.planets, 0).length > 0

/** At most two patterns to lead with: clear ones only, one of each kind, the rarest first. */
export function headlineYogas(c: VedicChart, ys: Yoga[]): Yoga[] {
  const out: Yoga[] = []
  for (const y of ranked(ys, c.lagnaKnown)) {
    if (out.length === 2) break
    if (y.strong && hasTime(c, y) && !out.some((x) => familyOf(x.id) === familyOf(y.id))) out.push(y)
  }
  return out
}
