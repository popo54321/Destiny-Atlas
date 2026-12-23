// Storing the whole app for use with no internet (HANDOVER "Install as an app, offline"): the page asks
// the offline worker (public/sw.js), which does the work, and hears how far it is.
import { createStore, useStore } from '../core/store/index.ts'
import { BUILD } from './updates.ts'

export interface OfflineState {
  /** Every page of a complete version is stored. */
  all: boolean
  /** How much of the newest version is in, while it is being stored or after it was cut off. */
  percent?: number
  /** What the whole app takes to download, in bytes. */
  size?: number
  /** Nothing is being stored just now: cut off, or waiting for the person (data saving). */
  resting?: boolean
  /** The last try was cut off, so there is more to fetch. */
  cut?: boolean
}

/** How long to wait before asking again, in milliseconds, when a try was cut off or nothing is heard; twice as long each time. */
const AGAIN = 20_000

let state: OfflineState | null = null
const store = createStore(() => state)
/** Null until the worker has answered, and where there is none (the Android app, a test). */
export const useOffline = (): OfflineState | null => useStore(store, () => null)

/** The browser's data saving is on: the person starts the big download themselves. */
export const savingData = (): boolean => (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true

/** Asks the worker to store this build. It answers with its progress and fetches only what is missing. */
export async function storeApp(all = !savingData()): Promise<void> {
  const reg = await navigator.serviceWorker.ready
  // No answer yet: the worker may be an older one that doesn't know the question. Browsers look for a newer
  // one by themselves, but not always at once.
  if (!state) void reg.update().catch(() => {})
  const opened = performance.getEntriesByType('resource').map((r) => r.name)
  // A new worker may wait minutes for the older one to finish; it can store the app meanwhile.
  const worker = reg.waiting ?? reg.active
  worker?.postMessage({ keep: { build: BUILD.build, opened, all } })
}

/** Called once at start-up, after the worker is registered. */
export function setUpOffline(): void {
  let wait = AGAIN
  let timer: ReturnType<typeof setTimeout> | undefined
  const go = () => void storeApp().catch(() => {})
  /** Asks again when there is more to fetch, or no answer: the internet may be back. */
  const goOn = () => {
    if (document.visibilityState === 'visible' && !(state?.resting && !state.cut)) go()
  }
  const askLater = () => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      wait *= 2
      goOn()
      askLater()
    }, wait)
  }
  navigator.serviceWorker.addEventListener('message', (e: MessageEvent<{ stored?: OfflineState }>) => {
    if (!e.data?.stored) return
    state = { ...state, ...e.data.stored, resting: !!e.data.stored.resting, cut: !!e.data.stored.cut }
    store.notify()
    // Until all of it is in, a silence means that the worker was stopped.
    if (state.resting && !state.cut) clearTimeout(timer)
    else askLater()
  })
  // The first screen draws first. Three seconds later its own files are in too, so they are known.
  setTimeout(() => {
    go()
    askLater()
    // An older worker doesn't know the question: ask the new one when it takes over.
    navigator.serviceWorker.addEventListener('controllerchange', go)
    addEventListener('online', goOn)
    document.addEventListener('visibilitychange', goOn)
  }, 3000)
}
