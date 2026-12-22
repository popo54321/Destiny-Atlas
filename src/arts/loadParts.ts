// An art's page parts, and everything a page needs before it may draw a set of arts: the code
// (load.ts) and the parts. An art whose files can't be fetched is noted as missing for the visit;
// "What to see" then leaves it out, so every page still works with the others.
import type { ArtId } from './ids.ts'
import { LATE_PARTS, type ArtParts } from './lateParts.ts'
import { isLoaded, loadArts, once } from './load.ts'

const LOADERS: Partial<Record<ArtId, () => Promise<ArtParts>>> = LATE_PARTS
const loaded = new Map<ArtId, ArtParts>()
const coming = new Map<ArtId, Promise<void>>()
const missing = new Map<ArtId, unknown>()
const listeners = new Set<() => void>()
/** The waits under way, by the arts waited for: React needs the same promise each time it asks. */
const waits = new Map<string, Promise<void>>()

/** The first nine arts' parts with each late art's added, read once it has loaded (undefined before). */
export function withLateParts<T>(first: Partial<Record<ArtId, T>>, part: (p: ArtParts) => T | undefined): Partial<Record<ArtId, T>> {
  const all = { ...first }
  for (const id of Object.keys(LATE_PARTS) as ArtId[])
    Object.defineProperty(all, id, {
      enumerable: true,
      get: () => {
        const p = loaded.get(id)
        return p && part(p)
      },
    })
  return all
}
/** Whether an art's files could not be fetched on this visit. */
export const isMissing = (id: ArtId): boolean => missing.has(id)
/** Why, for the Android app's own repair. */
export const whyMissing = (id: ArtId): unknown => missing.get(id)
/** Told when an art goes missing or is asked for again. */
export const onMissing = (f: () => void): void => void listeners.add(f)
const tell = () => listeners.forEach((f) => f())

const isReady = (id: ArtId): boolean => isLoaded(id) && (!LOADERS[id] || loaded.has(id))

async function fetchArt(id: ArtId): Promise<void> {
  try {
    await Promise.all([loadArts([id]), loaded.has(id) || !LOADERS[id] ? null : once(coming, id, async () => void loaded.set(id, await LOADERS[id]!()))])
  } catch (e) {
    missing.set(id, e)
    tell()
  }
}

/** What a page must wait for before it draws these arts, or null when it can draw now. Never rejects. */
export function artsToWaitFor(ids: readonly ArtId[]): Promise<void> | null {
  const todo = ids.filter((id) => !isReady(id) && !isMissing(id))
  if (!todo.length) return null
  const key = todo.join(',')
  let p = waits.get(key)
  if (!p) {
    p = Promise.all(todo.map(fetchArt)).then(() => void waits.delete(key))
    waits.set(key, p)
  }
  return p
}

/** Forgets that these arts were missing, so the page asks for them again. */
export function tryAgain(ids: readonly ArtId[]): void {
  for (const id of ids) missing.delete(id)
  tell()
}
