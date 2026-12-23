// The peoples whose customs a person follows without their fortune art (J100, Po 22 December 2026):
// Turkish festivals and signs, or Japan's charms beside a Thai reading. Kept under `bazi.customs.v1`, apart
// from the choice of arts, so no reading, mark or combined answer can change with it. `shownOrigins` in
// lens.ts puts the two together for the pages that ask whose customs to show.
import { createStore } from '../../core/store/createStore.ts'
import { useStore } from '../../core/store/hooks.ts'
import { KEYS } from '../../core/store/keys.ts'
import { readJson, writeJson } from '../../core/store/storage.ts'
import { ORIGINS, type OriginId } from '../../systems/regions.ts'

const NONE: readonly OriginId[] = []
let cache: readonly OriginId[] | null = null

/** The followed peoples, in the order they were chosen. The same list until it changes. */
export function getFollowed(): readonly OriginId[] {
  if (!cache) {
    const v = readJson<unknown>(KEYS.customs, null)
    // An id this version doesn't know is left out of view, not out of storage, until the next change.
    const known = Array.isArray(v) ? [...new Set(v)].filter((o): o is OriginId => typeof o === 'string' && Object.hasOwn(ORIGINS, o)) : []
    cache = known.length ? known : NONE
  }
  return cache
}
const store = createStore(getFollowed, KEYS.customs, () => { cache = null })

/** Follows a people's customs, or stops. */
export function toggleFollow(id: OriginId): void {
  cache = getFollowed().includes(id) ? getFollowed().filter((o) => o !== id) : [...getFollowed(), id]
  writeJson(KEYS.customs, cache) // storage blocked: it holds for this visit
  store.notify()
}

/** Follows exactly these peoples: none for "take them all off", the old list for bringing them back. */
export function setFollowed(ids: readonly OriginId[]): void {
  cache = ids.length ? [...ids] : NONE
  writeJson(KEYS.customs, cache)
  store.notify()
}

/** The followed peoples in a component. None while drawn to a string. */
export const useFollowed = (): readonly OriginId[] => useStore(store, () => NONE)

/** Forgets the cached list, so the next read comes from storage (tests). */
export function _resetFollowed(): void {
  cache = null
}
