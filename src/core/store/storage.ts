// Safe localStorage access. Every call goes through
// globalThis.localStorage? inside try/catch, so a browser with no storage, or
// with storage blocked or full, never throws: reads give null or the fallback,
// writes are skipped. No React here: the plain-Node calendar script may load it.
import type { StorageKey } from './keys.ts'

/** The stored string, or null when missing or storage is unavailable. */
export function read(key: StorageKey): string | null {
  try {
    return globalThis.localStorage?.getItem(key) ?? null
  } catch {
    return null
  }
}

/** Saves a string, and says whether the browser kept it: storage can be full or blocked. */
export function write(key: StorageKey, value: string): boolean {
  try {
    globalThis.localStorage!.setItem(key, value)
    return true
  } catch {
    return false // the value holds until reload
  }
}

export function remove(key: StorageKey): void {
  try {
    globalThis.localStorage?.removeItem(key)
  } catch {
    /* storage blocked */
  }
}

/**
 * The stored JSON value, or `fallback` when missing, unreadable or not valid JSON.
 * The value is not checked: callers keep their own checks. A stored `null` comes back as null.
 */
export function readJson<T>(key: StorageKey, fallback: T): T {
  const raw = read(key)
  if (raw === null) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function writeJson(key: StorageKey, value: unknown): boolean {
  return write(key, JSON.stringify(value))
}
