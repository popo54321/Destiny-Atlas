// What people typed in themselves: people, promises, the diary, names and numbers. Each is one value
// under one key, kept in memory between changes. On top of a plain store (createStore.ts) it:
// - reads the key again before every change, and when another window changed it, so two open windows
//   never write over each other, and what one of them deleted stays deleted;
// - copies text it can't read, or can read only in part, to KEYS.unread before anything is saved over it;
// - knows whether the browser really kept the last change.
import { createStore, type Store } from './createStore.ts'
import { KEYS, type StorageKey } from './keys.ts'
import { read, readJson, remove, write, writeJson } from './storage.ts'

export interface Saved<T> extends Store<T> {
  /** Makes a change to the value as it is saved now. `next` may run again, so ids and times are made outside it. False when the browser couldn't keep it. */
  change: (next: (now: T) => T) => boolean
  /** The value, read again first if the key holds something new. For code that is handed the storage late. */
  fresh: () => T
  /** Forgets the value in memory, so the next read comes from storage (tests). */
  forget: () => void
}

/** A saved time, or '' for what isn't one: older than any other. */
export const savedTime = (v: unknown): string => (typeof v === 'string' && !Number.isNaN(Date.parse(v)) ? v : '')
export const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)

// ---------- Text that couldn't be read ----------

export interface Unread {
  key: string
  text: string
  /** When it was found, ISO time. */
  at: string
}
const NO_UNREAD: readonly Unread[] = []
let unreadNow: readonly Unread[] | null = null
/** The copies kept of saved text that couldn't be read. */
export const unread = createStore((): readonly Unread[] => {
  if (!unreadNow) {
    const v = readJson<unknown>(KEYS.unread, null)
    unreadNow = Array.isArray(v) && v.length ? v.filter((x): x is Unread => isRecord(x) && typeof x.key === 'string' && typeof x.text === 'string') : NO_UNREAD
  }
  return unreadNow
})
/** Keeps a copy, once. False when there is no room for it. */
function keepUnread(key: StorageKey, text: string): boolean {
  unreadNow = null // another window may have added one
  const list = unread.get()
  if (list.some((x) => x.key === key && x.text === text)) return true
  if (!writeJson(KEYS.unread, [...list, { key, text, at: new Date().toISOString() }])) return false
  unreadNow = null
  queueMicrotask(unread.notify) // this may run while a page is drawn
  return true
}
/** Deletes the copies, when the person says so. */
export function dropUnread(): void {
  remove(KEYS.unread)
  unreadNow = null
  unread.notify()
}

// ---------- Changes the browser didn't keep ----------

let unkeptKeys: readonly StorageKey[] = []
/** The keys whose last change is only in memory: storage is full or blocked. */
export const unkept = createStore(() => unkeptKeys)
export const isUnkept = (key: StorageKey): boolean => unkeptKeys.includes(key)
function markKept(key: StorageKey, kept: boolean) {
  if (kept !== isUnkept(key)) return
  unkeptKeys = kept ? unkeptKeys.filter((k) => k !== key) : [...unkeptKeys, key]
  unkept.notify()
}

// ---------- The store ----------

/** What to do when another window changed a key. */
const reread = new Map<string, () => void>([[KEYS.unread, () => { unreadNow = null; unread.notify() }]])
globalThis.addEventListener?.('storage', (e) => {
  // An emptied storage (no key) leaves what this window holds: the next change saves it again.
  if (e.key) reread.get(e.key)?.()
})

/**
 * `clean` makes a safe value of whatever was saved, `undefined` when that is nothing or not JSON at
 * all. It calls `lost` when it leaves out something a person may have typed. `was` is the value this
 * window had, when another window changed it.
 */
export function createSaved<T>(key: StorageKey, clean: (saved: unknown, lost: () => void, was?: T) => T): Saved<T> {
  let now: { value: T } | null = null
  let was: { value: T } | undefined
  /** The saved text `now` was read from, or written as. */
  let text: string | null = null
  /** The saved text is damaged and there is no room for a copy, so nothing may be saved over it. */
  let stuck = false
  /** Changes the browser didn't keep. They are made again on what another window saved since. */
  let pending: ((now: T) => T)[] = []

  const get = (): T => {
    if (now) return now.value
    text = read(key)
    let saved: unknown
    let whole = true
    const lost = () => { whole = false }
    try {
      if (text) saved = JSON.parse(text)
    } catch {
      lost()
    }
    let value = clean(saved, lost, was?.value)
    stuck = !whole && !keepUnread(key, text!)
    if (!whole && !stuck) {
      // Saved again without the damage, so that a copy somebody deletes is not made anew at the next visit.
      const t = JSON.stringify(value)
      if (write(key, t)) text = t
    }
    for (const next of pending) value = next(value)
    was = now = { value }
    return value
  }
  const store = createStore(get)
  /** Reads the key again when it holds something new. A key that is gone changes nothing: the app never takes one away. */
  const refresh = () => {
    const here = read(key)
    if (here === null || here === text) return false
    now = null
    return true
  }
  reread.set(key, () => { if (refresh()) store.notify() })

  return {
    ...store,
    change: (next) => {
      refresh()
      const value = next(get())
      was = now = { value }
      const t = JSON.stringify(value)
      const kept = !stuck && write(key, t)
      if (kept) {
        text = t
        pending = []
      } else pending.push(next)
      markKept(key, kept)
      store.notify()
      return kept
    },
    fresh: () => {
      refresh()
      return get()
    },
    forget: () => {
      now = null
      was = undefined
      stuck = false
      pending = []
      markKept(key, true)
    },
  }
}
