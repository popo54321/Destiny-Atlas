// The charm finder's filters (ROADMAP J34). null means any.
import type { CultureId } from '../../arts/ids.ts'
import { FINDER_TRADITIONS, type Charm, type CharmUse, type FinderTradition } from '../../sections/charms/charmTypes.ts'
import type { Lens } from '../../shared/lens/lens.ts'

/** One tradition, 'mine' for those in the choice of what to see, or null for all. */
export type TraditionFilter = FinderTradition | 'mine' | null

export interface FinderFilters {
  use: CharmUse | null
  kept: 'worn' | 'home' | null
  tradition: TraditionFilter
  /** The choice of what to see the tradition was picked under; null before anything is picked. */
  lens: Lens | null
}
export const FINDER_START: FinderFilters = { use: null, kept: null, tradition: null, lens: null }

/** Where the tradition starts: the one the person chose to see, those of a choice with several, or all. */
export function startTradition(cultures: readonly CultureId[]): TraditionFilter {
  const mine = FINDER_TRADITIONS.filter((x) => cultures.includes(x))
  if (!mine.length || mine.length === FINDER_TRADITIONS.length) return null
  return mine.length === 1 ? mine[0] : 'mine'
}

/** The charms that match. A charm worn or kept at home matches both places; one left at the shrine only "any". */
export function filterCharms(list: readonly Charm[], f: FinderFilters, cultures: readonly CultureId[]): Charm[] {
  const inTradition = (c: Charm) => !f.tradition || (f.tradition === 'mine' ? c.traditions.some((x) => cultures.includes(x)) : c.traditions.includes(f.tradition))
  return list.filter((c) => inTradition(c) && (!f.use || c.uses.includes(f.use)) && (!f.kept || c.kept === f.kept || c.kept === 'both'))
}
