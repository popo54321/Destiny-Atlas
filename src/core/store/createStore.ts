// The small store behind each saved setting:
// a getter plus listeners, so every component using it re-renders together.
// No React here; `useStore` in hooks.ts connects a store to components.
import type { StorageKey } from './keys.ts'
import { write } from './storage.ts'

export interface Store<T> {
  /** The current value. Must return the same value until it changes (useSyncExternalStore needs this). */
  get: () => T
  subscribe: (listener: () => void) => () => void
  /** Tells every listener the value changed. */
  notify: () => void
}

/** The settings a people file can bring (people/fileParts.ts): what each store does once its key holds something new. */
const takers = new Map<StorageKey, { forget?: () => void; notify: () => void }>()

/** Saves settings under their keys, then has their stores read them. */
export function retake(settings: readonly (readonly [StorageKey, string])[]): void {
  for (const [key, text] of settings) write(key, text)
  // All are read before any is drawn: what to see starts from the language.
  for (const [key] of settings) takers.get(key)?.forget?.()
  for (const [key] of settings) takers.get(key)?.notify()
}

/** `key`: for a setting a people file can bring. `forget` drops the value the store holds in memory, if it holds one. */
export function createStore<T>(get: () => T, key?: StorageKey, forget?: () => void): Store<T> {
  const listeners = new Set<() => void>()
  const notify = () => listeners.forEach((l) => l())
  if (key) takers.set(key, { forget, notify })
  return {
    get,
    subscribe: (l) => {
      listeners.add(l)
      return () => {
        listeners.delete(l)
      }
    },
    notify,
  }
}
