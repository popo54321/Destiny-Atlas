// The full name at birth (and the name in use now) for each saved person, kept in this browser.
import { KEYS, createSaved, isRecord, savedTime, useStore } from '../../core/store/index.ts'
import type { YRule } from './numerology.ts'

export interface NameEntry {
  /** Full name at birth, as on the birth certificate. */
  birth?: string
  /** Name used now (nickname, married name), optional. */
  current?: string
  /** Name in Thai script, optional. */
  thai?: string
  y?: YRule
  /** When it was last changed, ISO time. Missing on names saved before J125. */
  updated?: string
}

const PARTS = ['birth', 'current', 'thai'] as const
const Y_RULES: readonly YRule[] = ['auto', 'vowel', 'consonant']

/** Every person's names, from storage or a file. `lost` is called when something typed can't be read. */
export function cleanNames(saved: unknown, lost: () => void = () => {}): Record<string, NameEntry> {
  if (saved !== undefined && !isRecord(saved)) lost()
  return Object.fromEntries(Object.entries(isRecord(saved) ? saved : {}).map(([id, v]) => {
    const e: Record<string, unknown> = isRecord(v) ? v : {}
    if (!isRecord(v) || PARTS.some((k) => e[k] !== undefined && typeof e[k] !== 'string')) lost()
    const y = Y_RULES.find((r) => r === e.y)
    const updated = savedTime(e.updated)
    return [id, { ...Object.fromEntries(PARTS.flatMap((k) => (typeof e[k] === 'string' ? [[k, e[k]]] : []))), ...(y && { y }), ...(updated && { updated }) }]
  }))
}

export const names = createSaved(KEYS.numerologyNames, cleanNames)

export function setNameEntry(id: string, e: NameEntry): void {
  const updated = new Date().toISOString()
  names.change((all) => ({ ...all, [id]: { ...e, updated } }))
}

export function useNameEntry(id: string | undefined): NameEntry {
  const all = useStore(names)
  return (id && all[id]) || {}
}
