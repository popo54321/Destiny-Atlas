// The rest of the world in the look-things-up topics (J100, docs/world-2026/sections/fit.md part 6):
// entries of peoples beyond the first six stand in files of their own, which a page fetches once it has
// drawn, so nobody waits for them and a Thai reader's page weighs what it did.
//
// To add entries, write `src/sections/<topic>/world/<name>.ts` with a default export of the lists it
// fills (their names are in the topic's world.ts). Nothing else needs an edit: every file in the folder is
// found by itself, and the page, the filters, the "rest of the world" fold and "Customs only" in "What to
// see" follow. sections/world.test.ts checks every entry.
import { FIRST_SIX, type OriginId } from '../systems/regions.ts'
import type { WorldCharms } from './charms/world.ts'
import type { WorldDreams } from './dreams/world.ts'
import type { WorldFestivals } from './festivals/world.ts'
import type { WorldHouse } from './house/world.ts'
import type { WorldPlaces } from './pray/world.ts'
import type { WorldSigns } from './signs/world.ts'

const FILES = import.meta.glob<{ default: object }>('./*/world.ts')

export interface World<T extends object> {
  /** The lists as they are now: empty until the file is here. The same object until it changes. */
  now: () => T
  /** Fetches the file once. Resolves to whether there is anything in it; offline it stays empty, and the next page tries again. */
  load: () => Promise<boolean>
  /** Puts other lists in its place, or none (tests). */
  _set: (lists?: Partial<T>) => void
}

const some = (lists: object) => Object.values(lists).some((l) => (l as readonly unknown[]).length > 0)

/** The world lists of one topic, by its folder in src/sections. */
export function worldOf<T extends object>(folder: string, empty: T): World<T> {
  let lists = empty
  let asked: Promise<boolean> | null = null
  return {
    now: () => lists,
    load: () =>
      (asked ??= (FILES[`./${folder}/world.ts`]?.() ?? Promise.resolve({ default: empty })).then(
        (m) => {
          // An empty file changes nothing, so no page draws again for it.
          if (some(m.default)) lists = m.default as T
          return some(lists)
        },
        () => {
          asked = null
          return false
        },
      )),
    _set: (given) => {
      lists = given ? { ...empty, ...given } : empty
      asked = given ? Promise.resolve(some(lists)) : null
    },
  }
}

export const CHARMS_WORLD = worldOf<WorldCharms>('charms', { charms: [], stones: [] })
export const DREAMS_WORLD = worldOf<WorldDreams>('dreams', { readings: [], customs: [], dreams: [], shared: [], notes: [] })
export const FESTIVALS_WORLD = worldOf<WorldFestivals>('festivals', { festivals: [] })
export const HOUSE_WORLD = worldOf<WorldHouse>('house', { tips: [] })
export const PRAY_WORLD = worldOf<WorldPlaces>('pray', { places: [] })
export const SIGNS_WORLD = worldOf<WorldSigns>('signs', { signs: [], readings: [], undo: [], moles: [] })

/** Whether any of these peoples is beyond the first six, so that their festivals are in the world file. */
export const needsWorld = (shown: readonly OriginId[]): boolean => shown.some((o) => !FIRST_SIX.includes(o))

/** Fetches the festivals of the rest of the world for someone who will be told of them, and nobody else. */
export const loadToldFestivals = async (shown: readonly OriginId[]): Promise<void> => {
  if (needsWorld(shown)) await FESTIVALS_WORLD.load()
}

/** Whose an entry is, however its list says it. */
export const peopleOf = (e: object): readonly OriginId[] => ('origins' in e ? (e.origins as OriginId[]) : 'tradition' in e ? [e.tradition as OriginId] : [])

/** Every topic's world lists, by the topic's folder, for the list of peoples to follow. A file that can't be fetched is left out. */
export async function allWorlds(): Promise<{ topic: string; lists: Record<string, readonly object[]> }[]> {
  const got = await Promise.all(
    Object.entries(FILES).map(([path, load]) =>
      load().then(
        (m) => ({ topic: path.split('/')[1], lists: m.default as Record<string, readonly object[]> }),
        () => null,
      ),
    ),
  )
  return got.filter((x) => x !== null)
}
