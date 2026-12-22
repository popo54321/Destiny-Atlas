// The Charms page's filters: a stone matches when it fits all of them (null means any).
import { inFilter, type CultureFilter } from '../../shared/lens/lens.ts'
import { traditionsOf } from '../../sections/charms/traditions.ts'
import type { CharmWish, Stone, StoneColour } from '../../sections/charms/types.ts'
import { shownWith, type OriginId } from '../../systems/regions.ts'

/** Whose belief a stone is: a world file's says so itself, the rest are in the table. */
export const stonePeople = (s: Stone): OriginId[] => s.origins ?? [...traditionsOf(s.id)]

/** The stones that match the filters (null means any). */
export function filterStones(list: readonly Stone[], wish: CharmWish | null, colour: StoneColour | null, tradition: CultureFilter<OriginId> = null): Stone[] {
  return list.filter((s) => (!wish || s.wishes.includes(wish)) && (!colour || s.colours.includes(colour)) && inFilter(tradition, shownWith({ origins: stonePeople(s), withCultures: s.withCultures })))
}
