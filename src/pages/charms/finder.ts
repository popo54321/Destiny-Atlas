// The charm finder's filters (ROADMAP J34). null means any.
import { inFilter, type CultureFilter } from '../../shared/lens/lens.ts'
import type { Charm, CharmUse, FinderTradition } from '../../sections/charms/charmTypes.ts'

export interface FinderFilters {
  use: CharmUse | null
  kept: 'worn' | 'home' | null
}
export const FINDER_START: FinderFilters = { use: null, kept: null }

/** The charms that match. A charm worn or kept at home matches both places; one left at the shrine only "any". */
export function filterCharms(list: readonly Charm[], f: FinderFilters, tradition: CultureFilter<FinderTradition> = null): Charm[] {
  return list.filter((c) => inFilter(tradition, c.traditions) && (!f.use || c.uses.includes(f.use)) && (!f.kept || c.kept === f.kept || c.kept === 'both'))
}
