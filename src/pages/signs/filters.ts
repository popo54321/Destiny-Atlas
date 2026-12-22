// The Signs page's filters: by topic and by tradition.
import { inFilter, type CultureFilter } from '../../shared/lens/lens.ts'
import { SIGN_TOPICS, TRADITIONS, type Sign, type SignTopic, type Tradition } from '../../sections/signs/types.ts'

/** The signs that match the filters (null means any), in the list's order. */
export function filterSigns(list: readonly Sign[], topic: SignTopic | null, tradition: CultureFilter<Tradition>): Sign[] {
  return list.filter((s) => (!topic || s.topic === topic) && (inFilter(tradition, s.readings.map((r) => r.tradition))))
}

/** How many signs each topic has, within a tradition if one is chosen. */
export function topicCounts(list: readonly Sign[], tradition: CultureFilter<Tradition>): Record<SignTopic, number> {
  const out = Object.fromEntries(SIGN_TOPICS.map((t) => [t, 0])) as Record<SignTopic, number>
  for (const s of filterSigns(list, null, tradition)) out[s.topic]++
  return out
}

/** The traditions that say something about at least one sign, in the order of TRADITIONS. */
export function signTraditions(list: readonly Sign[]): Tradition[] {
  return TRADITIONS.filter((t) => list.some((s) => s.readings.some((r) => r.tradition === t)))
}

/** A sign's readings, the chosen tradition first, then the rest in the order of TRADITIONS. */
export function orderedReadings(s: Sign, first: CultureFilter<Tradition>): Sign['readings'] {
  const rank = (t: Tradition) => (first && inFilter(first, t) ? -1 : TRADITIONS.indexOf(t))
  return s.readings.map((r, i) => ({ r, i })).sort((a, b) => rank(a.r.tradition) - rank(b.r.tradition) || a.i - b.i).map((x) => x.r)
}
