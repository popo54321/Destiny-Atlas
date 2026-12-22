// The Dream meanings page's search and filter. How a query is read is in src/core/text/search.ts;
// here is what a dream answers to, and what to offer when no dream matches.
import { search, searchIndex, type SearchIndex, type SearchOptions } from '../../core/text/search.ts'
import type { Dream, DreamTheme } from '../../sections/dreams/types.ts'
import { careWords, NEAR_THAI, nearTopics } from './near.ts'

/** Every word a dream answers to: its names in both languages ("Rat or mouse" is two), its local names and its keywords. */
export const dreamWords = (d: Dream): string[] => [
  ...d.names.en.split(/,|\/|\(|\)|\bor\b/),
  ...d.names.th.split(/ |หรือ/),
  ...(d.names.local?.flatMap((n) => n.text.split(/[・/、 ]/)) ?? []),
  ...d.keywords,
]

export const dreamIndex = (list: readonly Dream[], options?: SearchOptions): SearchIndex => searchIndex(list.map((d) => ({ id: d.id, words: dreamWords(d) })), { known: NEAR_THAI, ...options })

const made = new WeakMap<readonly Dream[], SearchIndex>()
function indexOf(list: readonly Dream[]): SearchIndex {
  const index = made.get(list) ?? dreamIndex(list)
  made.set(list, index)
  return index
}

export interface DreamSearch<D extends Dream = Dream> {
  /** The dreams found, best first. With nothing typed: all of them, in the list's order. */
  found: D[]
  /** Nothing matched as typed; these are the words we think were meant. */
  meant?: string[]
  /** Nothing matched at all: dreams on a close subject, if we know one. */
  near: D[]
  /** The query is about being hurt, or about wanting to die: show the care line, and no reading. */
  care: boolean
}

/** What the page shows for what was typed. */
export function searchDreams<D extends Dream>(list: readonly D[], query: string, index = indexOf(list)): DreamSearch<D> {
  if (!query.trim()) return { found: [...list], near: [], care: false }
  if (careWords(query)) return { found: [], near: [], care: true }
  const byId = (ids: readonly string[]) => ids.flatMap((id) => list.filter((d) => d.id === id))
  const near = byId(nearTopics(query))
  const { ids, meant, guess, empty } = search(index, query)
  if (empty) return { found: [...list], near: [], care: false }
  // A subject we know is not in the books goes before a guess at the word.
  if (ids.length && !(guess && near.length)) return { found: byId(ids), meant, near: [], care: false }
  return { found: [], near, care: false }
}

/** The dreams that match what was typed (empty means any) and the group (null means any), best match first. */
export function filterDreams(list: readonly Dream[], query: string, theme: DreamTheme | null): Dream[] {
  return searchDreams(list, query).found.filter((d) => !theme || d.theme === theme)
}
