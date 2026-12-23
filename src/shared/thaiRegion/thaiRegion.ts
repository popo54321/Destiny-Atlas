// Which region's customs the Thai day rules follow (ROADMAP J66): off, which is how everyone starts, or
// one region at a time (Po, 22 December 2026). Kept under `bazi.thaiRegion.v1`; no key means off, and so
// does any value this version doesn't know. 'chiangmai' is the north (J57). To add the Tai Lue month
// count, add 'tailue' to REGIONS, its words to words.ts and its rules to thaiDay: every
// place that keeps worked-out days already has the region in its key (memo.ts, agree.ts `run`,
// calendar/month/dates.ts `tradMonth`, notify.ts `plan`, GoodDaysView.tsx `read`).
import { createStore } from '../../core/store/createStore.ts'
import { useStore } from '../../core/store/hooks.ts'
import { KEYS } from '../../core/store/keys.ts'
import { read, remove, write } from '../../core/store/storage.ts'

export const REGIONS = ['chiangmai', 'isan'] as const
export type ThaiRegion = (typeof REGIONS)[number]

const known = (v: string | null): ThaiRegion | null => ((REGIONS as readonly (string | null)[]).includes(v) ? (v as ThaiRegion) : null)
/** Holds the choice for this visit when the browser keeps nothing. */
let held: { v: ThaiRegion | null } | null = null

/** Read afresh each time: the export workers are handed the settings after this file has loaded. */
export const getThaiRegion = (): ThaiRegion | null => (held ? held.v : known(read(KEYS.thaiRegion)))

const store = createStore(getThaiRegion, KEYS.thaiRegion, () => { held = null })

export function setThaiRegion(r: ThaiRegion | null): void {
  if (r) write(KEYS.thaiRegion, r)
  else remove(KEYS.thaiRegion)
  held = known(read(KEYS.thaiRegion)) === r ? null : { v: r }
  store.notify()
}

export function useThaiRegion(): [ThaiRegion | null, (r: ThaiRegion | null) => void] {
  return [useStore(store, () => null), setThaiRegion]
}
