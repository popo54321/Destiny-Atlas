// The Signs page's search and filters: by words, by topic and by tradition.
import { search, searchIndex, type SearchIndex, type SearchOptions } from '../../core/text/search.ts'
import { SIGN_WORDS } from '../../sections/signs/searchWords.ts'
import { inFilter, type CultureFilter } from '../../shared/lens/lens.ts'
import { SIGN_TOPICS, type Sign, type SignTopic } from '../../sections/signs/types.ts'
import { originRank, shownWith, originsIn, type OriginId } from '../../systems/regions.ts'

/** Every phrase a sign answers to: its names, its local names and its search words. */
export const signIndex = (list: readonly Sign[], options?: SearchOptions): SearchIndex =>
  searchIndex(list.map((s) => ({ id: s.id, words: [s.names.en, s.names.th, ...(s.names.local?.flatMap((n) => n.text.split(/[・/、 ]/)) ?? []), ...(SIGN_WORDS[s.id] ?? [])] })), options)

let made: { list: readonly Sign[]; index: SearchIndex } | null = null

/** The signs a query is about, best first, and the words we think were meant if the spelling was off. Empty: all of them. */
export function searchSigns(list: readonly Sign[], query: string): { found: Sign[]; meant?: string[] } {
  if (!query.trim()) return { found: [...list] }
  if (made?.list !== list) made = { list, index: signIndex(list) }
  const { ids, meant, empty } = search(made.index, query)
  if (empty) return { found: [...list] }
  return { found: ids.flatMap((id) => list.filter((s) => s.id === id)), meant }
}

/** The signs that match the filters (null means any), in the list's order. */
export function filterSigns(list: readonly Sign[], topic: SignTopic | null, tradition: CultureFilter<OriginId>): Sign[] {
  return list.filter((s) => (!topic || s.topic === topic) && inFilter(tradition, shownWith({ origins: s.readings.map((r) => r.tradition) })))
}

/** How many signs each topic has, within a tradition if one is chosen. */
export function topicCounts(list: readonly Sign[], tradition: CultureFilter<OriginId>): Record<SignTopic, number> {
  const out = Object.fromEntries(SIGN_TOPICS.map((t) => [t, 0])) as Record<SignTopic, number>
  for (const s of filterSigns(list, null, tradition)) out[s.topic]++
  return out
}

/** The traditions that say something about at least one sign, in the order of the table of peoples. */
export function signTraditions(list: readonly Sign[]): OriginId[] {
  return originsIn(list.flatMap((s) => s.readings.map((r) => r.tradition)))
}

/** A sign's readings, the chosen tradition first, then the rest in the order of the table of peoples. */
export function orderedReadings(s: Sign, first: CultureFilter<OriginId>): Sign['readings'] {
  const rank = (t: OriginId) => (first && inFilter(first, t) ? -1 : originRank(t))
  return s.readings.map((r, i) => ({ r, i })).sort((a, b) => rank(a.r.tradition) - rank(b.r.tradition) || a.i - b.i).map((x) => x.r)
}
