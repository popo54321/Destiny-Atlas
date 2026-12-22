// The numbers, plates and names a person is comparing (ROADMAP J27), kept in this browser per
// person as typed, one per line. Bank account numbers have no list and are never kept.
import { KEYS, createStore, readJson, useStore, writeJson } from '../../core/store/index.ts'
import type { CompareKind } from '../../sections/names/check.ts'

type Lists = Partial<Record<CompareKind, string>>

let cache: Record<string, Lists> | null = null
const load = (): Record<string, Lists> => (cache ??= readJson<Record<string, Lists> | null>(KEYS.numberLists, {}) ?? {})
const store = createStore(load)

/** Keeps one list for a person; an empty one is dropped. */
export function setNumberList(id: string, kind: CompareKind, text: string): void {
  const mine: Lists = { ...load()[id], [kind]: text }
  if (!text.trim()) delete mine[kind]
  cache = { ...load(), [id]: mine }
  if (!Object.keys(mine).length) delete cache[id]
  writeJson(KEYS.numberLists, cache)
  store.notify()
}

export function useNumberList(id: string, kind: CompareKind): string {
  return useStore(store)[id]?.[kind] ?? ''
}
