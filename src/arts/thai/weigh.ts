// A planet weighed with its house (ROADMAP J78): how strong it is where it stands (เกษตร อุจ ประ นิจ
// and the rest), then which house it is in, gives one conclusion for each planet. The two steps are
// ordinary Thai practice; joining them in one table is ours (docs/world-2026/core/thai.md, part 6
// rule 6). No React and no words: those are in deeperWords.ts.
import type { ThaiChart, ThaiPlanet } from './thai.ts'
import { DIGNITY_TEXT } from './texts.ts'

export type Power = 'strong' | 'plain' | 'weak'
/** Houses that help (1 4 5 7 9 10 11), middling ones (2 3) and the houses of effort (6 8 12). */
export type Ground = 'help' | 'middle' | 'effort'

export const groundOf = (house: number): Ground => (house === 6 || house === 8 || house === 12 ? 'effort' : house === 2 || house === 3 ? 'middle' : 'help')

export function dignityScore(p: Pick<ThaiPlanet, 'dignities'>): number {
  return p.dignities.reduce((s, d) => s + DIGNITY_TEXT[d].strength, 0)
}
export function powerOf(p: Pick<ThaiPlanet, 'dignities'>): Power {
  const n = dignityScore(p)
  return n > 0 ? 'strong' : n < 0 ? 'weak' : 'plain'
}

export type Verdict = 'point' | 'earned' | 'usual' | 'slow' | 'chance' | 'practice' | 'unhurried' | 'climbs'

/** The one conclusion. ประ with อุจจาภิมุข gives little at first and more with time, wherever it stands. */
export function verdictOf(p: Pick<ThaiPlanet, 'dignities'>, house: number): Verdict {
  if (p.dignities.includes('pra') && p.dignities.includes('uchaphimuk')) return 'climbs'
  const [power, ground] = [powerOf(p), groundOf(house)]
  if (power === 'strong') return ground === 'effort' ? 'earned' : 'point'
  if (power === 'plain') return ground === 'effort' ? 'slow' : 'usual'
  return ground === 'effort' ? 'unhurried' : ground === 'middle' ? 'practice' : 'chance'
}

/** A planet of the chart weighed. Null without houses, and for Ketu and Uranus, which have no standings in the books. */
export const weigh = (p: ThaiPlanet): Verdict | null => (p.house && p.key !== 'ketu' && p.key !== 'uranus' ? verdictOf(p, p.house) : null)

/**
 * The twelve parts of life by the planet that owns each: which go well, which go well for more work,
 * and which take patience. The houses of effort themselves are told apart: a strong owner means the
 * person handles them well, never that "luck helps with trouble".
 */
export function partsOfLife(c: ThaiChart, lordOf: (house: number) => ThaiPlanet) {
  const out = { easy: [] as number[], earned: [] as number[], hard: [] as number[], handles: [] as number[], ready: [] as number[] }
  for (const { house } of c.houses ?? []) {
    const p = lordOf(house)
    const power = powerOf(p)
    if (power === 'plain') continue
    if (groundOf(house) === 'effort') out[power === 'strong' ? 'handles' : 'ready'].push(house)
    else out[power === 'weak' ? 'hard' : weigh(p) === 'earned' ? 'earned' : 'easy'].push(house)
  }
  return out
}
