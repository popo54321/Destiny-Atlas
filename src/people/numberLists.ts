// The numbers and plates a person is comparing (ROADMAP J27), kept in this browser per
// person as typed, one per line. Bank account numbers have no list and are never kept.
import { KEYS, createSaved, isRecord, savedTime, useStore } from '../core/store/index.ts'
import type { CompareKind } from '../sections/names/check.ts'

/** `updated`: when any of them was last changed, ISO time. Missing on lists saved before J125. */
type Lists = Partial<Record<CompareKind, string>> & { updated?: string }

const KINDS: readonly CompareKind[] = ['phone', 'plate', 'house']

/** Every person's lists, from storage or a file: text only, as anything else would stop the page from opening. `lost` is called when something typed can't be read. */
export function cleanNumbers(saved: unknown, lost: () => void = () => {}): Record<string, Lists> {
  if (saved !== undefined && !isRecord(saved)) lost()
  return Object.fromEntries(Object.entries(isRecord(saved) ? saved : {}).map(([id, v]) => {
    const lists: Record<string, unknown> = isRecord(v) ? v : {}
    if (!isRecord(v) || KINDS.some((k) => lists[k] !== undefined && typeof lists[k] !== 'string')) lost()
    const updated = savedTime(lists.updated)
    return [id, { ...Object.fromEntries(KINDS.flatMap((k) => (typeof lists[k] === 'string' ? [[k, lists[k]]] : []))), ...(updated && { updated }) }]
  }))
}

export const numbers = createSaved(KEYS.numberLists, cleanNumbers)

/** Keeps one list for a person; an empty one is dropped. */
export function setNumberList(id: string, kind: CompareKind, text: string): void {
  const updated = new Date().toISOString()
  numbers.change((all) => {
    const mine: Lists = { ...all[id], [kind]: text, updated }
    if (!text.trim()) delete mine[kind]
    const next = { ...all, [id]: mine }
    if (!KINDS.some((k) => mine[k])) delete next[id]
    return next
  })
}

export function useNumberList(id: string, kind: CompareKind): string {
  return useStore(numbers)[id]?.[kind] ?? ''
}
