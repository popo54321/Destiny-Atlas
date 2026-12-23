// The React side of the stores. Kept apart from
// storage.ts and createStore.ts so those stay free of React.
import { useState, useSyncExternalStore } from 'react'
import type { Store } from './createStore.ts'
import { todayYmd, type YearMonth } from '../time/index.ts'
import type { StorageKey } from './keys.ts'
import { readJson, writeJson } from './storage.ts'

/** A store's value in a component; `server` is the value used when rendering with no browser. */
export function useStore<T>(store: Store<T>, server: () => T = store.get): T {
  return useSyncExternalStore(store.subscribe, store.get, server)
}

const whole = (n: unknown, least: number, most: number) => typeof n === 'number' && Number.isInteger(n) && n >= least && n <= most

/** The saved year and month, or this month for what isn't one. */
export function savedMonth(key: StorageKey): YearMonth {
  const now = todayYmd()
  const v = readJson<Partial<YearMonth> | null>(key, null)
  return { year: whole(v?.year, 1583, 9999) ? v!.year! : now.year, month: whole(v?.month, 1, 12) ? v!.month! : now.month }
}

/**
 * The year and month a calendar shows, kept under `key`. Starts at this month,
 * with anything saved laid over it. The setter merges a change and saves it.
 */
export function useMonthState(key: StorageKey): [YearMonth, (p: Partial<YearMonth>) => void] {
  const [ym, setYm] = useState<YearMonth>(() => savedMonth(key))
  const set = (p: Partial<YearMonth>) => {
    const n = { ...ym, ...p }
    setYm(n)
    writeJson(key, n)
  }
  return [ym, set]
}
