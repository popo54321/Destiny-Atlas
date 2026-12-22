// Whether a person's first helping element changed with J81, why, and who has been told
// (HelpChangeNote.tsx).
import { KEYS, createStore, readJson, writeJson } from '../../core/store/index.ts'
import type { HelpResult } from './helping.ts'

export type Why = 'cold' | 'hot' | 'follow' | 'self' | 'strong' | 'weak'

/** Why the answer moved, or null when it didn't. */
export function helpChange(h: HelpResult): Why | null {
  if (h.before === h.favourable[0]) return null
  if (h.chart !== 'ordinary') return h.chart
  if (h.climate?.state === 'first') return h.climate.season
  return h.label === 'Strong' || h.label === 'Very strong' ? 'strong' : 'weak'
}

/** Kept until it changes, as a store's value has to be. */
let seenIds: string[] | null = null
export const helpChangeSeen = createStore<string[]>(() => {
  if (!seenIds) {
    const saved = readJson<unknown>(KEYS.helpChange, [])
    seenIds = Array.isArray(saved) ? saved.filter((x) => typeof x === 'string') : []
  }
  return seenIds
})
export function markSeen(id: string) {
  seenIds = [...helpChangeSeen.get(), id]
  writeJson(KEYS.helpChange, seenIds)
  helpChangeSeen.notify()
}

/** For tests. */
export function _resetHelpChange(): void {
  seenIds = null
}
