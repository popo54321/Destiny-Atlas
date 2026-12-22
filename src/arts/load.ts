// Fetches the arts that load on their own (lateArts.ts) and keeps them for the visit. The registry
// reads them from here, so once an art is loaded, ARTS[id] works as it does for the first nine. No
// React and no art code: the app's shell, the reminders and the export worker all use this file.
import type { ArtId } from './ids.ts'
import { LATE_ARTS } from './lateArts.ts'
import type { ArtModule } from './types.ts'

const LOADERS: Partial<Record<ArtId, () => Promise<ArtModule>>> = LATE_ARTS
const loaded = new Map<ArtId, ArtModule>()
const coming = new Map<ArtId, Promise<void>>()

export const LATE_IDS = Object.keys(LATE_ARTS) as ArtId[]
/** Whether an art loads on its own. */
export const isLate = (id: ArtId): boolean => !!LOADERS[id]
/** Whether an art's code is here: always for the first nine. */
export const isLoaded = (id: ArtId): boolean => !isLate(id) || loaded.has(id)

/** A late art's code. The pages wait for it before they draw (shared/arts/ArtsReady.tsx), so asking too early is a mistake in the code. */
export function lateArt(id: ArtId): ArtModule {
  const art = loaded.get(id)
  if (!art) throw new Error(`The art "${id}" was read before it was loaded.`)
  return art
}

/** Fetches one thing once: a second call waits for the first, and one that failed can be tried again. */
export function once(coming: Map<ArtId, Promise<void>>, id: ArtId, load: () => Promise<void>): Promise<void> {
  const p = coming.get(id)
  if (p) return p
  const q = load().finally(() => coming.delete(id))
  coming.set(id, q)
  return q
}

/** Loads the code of any of these arts that isn't here yet. Null when there is nothing to wait for. Rejects when a file can't be fetched. */
export function loadArts(ids: readonly ArtId[]): Promise<void> | null {
  const todo = ids.filter((id) => !isLoaded(id))
  if (!todo.length) return null
  return Promise.all(todo.map((id) => once(coming, id, async () => void loaded.set(id, await LOADERS[id]!())))).then(() => {})
}
