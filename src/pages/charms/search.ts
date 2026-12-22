// The search of the Charms page (J103), over charms and stones alike: a word or a whole sentence, in
// English or Thai, read by the shared search (core/text/search.ts). An entry answers to its names, the
// people it belongs to, what it is kept for and its search words.
import { search, searchIndex, type SearchIndex, type SearchOptions } from '../../core/text/search.ts'
import { CHARM_WORDS, USE_WORDS } from '../../sections/charms/searchWords.ts'
import type { CharmUse } from '../../sections/charms/charmTypes.ts'
import type { StoneColour } from '../../sections/charms/types.ts'
import { CHARMS_WORDS } from './words.ts'
import type { Entry } from '../../sections/content.types.ts'
import { ORIGIN_NAMES, type OriginId } from '../../systems/regions.ts'

interface Findable extends Entry {
  uses?: readonly CharmUse[]
  wishes?: readonly CharmUse[]
  colours?: readonly StoneColour[]
  search?: readonly string[]
}

/** "Lucky cat (Maneki-neko)" answers to the whole, to "Lucky cat" and to "Maneki-neko". */
const nameParts = (name: string) => [name, ...name.split(/[(),]/).map((x) => x.trim())].filter(Boolean)

/** Everything an entry answers to. */
export const wordsFor = (e: Findable, people: readonly OriginId[]): string[] => [
  ...nameParts(e.names.en),
  ...nameParts(e.names.th),
  ...(e.names.local?.map((n) => n.text) ?? []),
  ...(CHARM_WORDS[e.id] ?? []),
  ...(e.search ?? []),
  ...people.flatMap((o) => [ORIGIN_NAMES.en[o], ORIGIN_NAMES.th[o]]),
  ...(e.uses ?? e.wishes ?? []).flatMap((u) => USE_WORDS[u]),
  ...(e.colours ?? []).flatMap((c) => [`${c} stone`, `${c} gem`, `หินสี${CHARMS_WORDS.th.colours[c]}`, `สี${CHARMS_WORDS.th.colours[c]}`]),
]

/** One index for each pair of lists: the app's own and the world's, which comes later. */
const made = new WeakMap<readonly Findable[], WeakMap<readonly Findable[], SearchIndex>>()
const NONE: readonly never[] = []

/**
 * What a query finds, best first, in the app's own list and in the rest of the world's, and the words we think were meant
 * if the spelling was off. The two are searched as one, so that a whole name in either (ธงม้าลม, wind horse flag) beats
 * a part of it in the other (ม้า, horse). An empty query finds all of them.
 */
export function searchBoth<T extends Findable>(own: readonly T[], world: readonly T[], query: string, peopleOf: (x: T) => readonly OriginId[], options?: SearchOptions): { own: readonly T[]; world: readonly T[]; meant?: string[] } {
  if (!query.trim()) return { own, world }
  const byWorld = made.get(own) ?? new WeakMap<readonly Findable[], SearchIndex>()
  made.set(own, byWorld)
  const index = byWorld.get(world) ?? searchIndex([...own, ...world].map((e) => ({ id: e.id, words: wordsFor(e, peopleOf(e)) })), options)
  byWorld.set(world, index)
  const { ids, meant, empty } = search(index, query)
  if (empty) return { own, world }
  const found = (list: readonly T[]) => ids.flatMap((id) => list.filter((e) => e.id === id))
  return { own: found(own), world: found(world), ...(meant && { meant }) }
}

/** The same for one list. */
export function searchEntries<T extends Findable>(list: readonly T[], query: string, peopleOf: (x: T) => readonly OriginId[]): { found: readonly T[]; meant?: string[] } {
  const { own, meant } = searchBoth(list, NONE as readonly T[], query, peopleOf)
  return { found: own, meant }
}
