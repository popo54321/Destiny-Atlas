// A topic's entries from the rest of the world in a page (J100): fetched once the page has drawn, and
// sorted into what stands in the list and what waits in the fold at its end.
import { useEffect, useState } from 'react'
import type { World } from '../../sections/world.ts'
import { fromElsewhere, shownWith, type OriginId } from '../../systems/regions.ts'
import { getFollowed, useFollowed } from './customs.ts'
import { getLensState, inFilter, isMine, isOwn, isWide, useLens, type CultureFilter } from './lens.ts'

/** The topic's world lists: empty at first, then what the file holds. With `wanted` false it isn't fetched. */
export function useWorld<T extends object>(world: World<T>, wanted = true): T {
  const [, again] = useState(0)
  useEffect(() => {
    if (!wanted) return
    let live = true
    const before = world.now()
    void world.load().then(() => live && world.now() !== before && again((n) => n + 1))
    return () => {
      live = false
    }
  }, [world, wanted])
  return world.now()
}

export interface Sorted<T> {
  /** What the list shows. */
  shown: T[]
  /** Entries of peoples beyond the first six that the list doesn't show, for the fold. */
  rest: T[]
}

/**
 * Sorts a topic's own entries and the world's. With a filter on, the matches show, the page's own first. With none,
 * all the page's own show and the person's own stand first (J124). With everything chosen only the followed peoples'
 * do, and those the choice brings from the world come last. `keep` is the page's filter function with its other filters in it.
 */
export function sortWorld<T>(main: readonly T[], world: readonly T[], filter: CultureFilter<OriginId>, keep: (list: readonly T[], filter: CultureFilter<OriginId>) => T[], peopleOf: (x: T) => readonly OriginId[]): Sorted<T> {
  const worldOf = (has: (o: OriginId) => boolean) => keep(world.filter((x) => peopleOf(x).some(has)), null)
  const unfiltered = () => {
    const first = isWide(getLensState().lens) ? worldOf((o) => getFollowed().includes(o)) : keep([...main, ...world], 'mine')
    return [...new Set([...first, ...keep(main, null), ...worldOf((o) => isMine(o))])]
  }
  const shown = filter ? keep([...main, ...world], filter) : unfiltered()
  return { shown, rest: restOf(main, world, shown, (list) => keep(list, null), peopleOf) }
}

/** What waits in the fold beside a list that is already made. */
export function restOf<T>(main: readonly T[], world: readonly T[], shown: readonly T[], keep: (list: readonly T[]) => T[], peopleOf: (x: T) => readonly OriginId[]): T[] {
  const has = new Set(shown)
  return keep([...main.filter((x) => fromElsewhere(peopleOf(x))), ...world].filter((x) => !has.has(x)))
}

/**
 * For a page with no culture filter (chants, vows, numbers, the compass, short readings): the entries of the
 * peoples chosen or followed, and the rest for the fold. With everything chosen the followed ones stand first.
 */
export function useSplit<T>(entries: readonly T[], peopleOf: (x: T) => readonly OriginId[]): { near: T[]; rest: T[] } {
  const { lens } = useLens()
  const followed = useFollowed()
  const near = entries.filter((x) => isOwn({ origins: [...peopleOf(x)] }, lens))
  const asked = isWide(lens) ? near.filter((x) => peopleOf(x).some((o) => followed.includes(o))) : []
  return { near: [...new Set([...asked, ...near])], rest: entries.filter((x) => !near.includes(x)) }
}

/** Whether a page's filter shows what this one people says, its own or through the culture it comes under. */
export const showsPeople = (filter: CultureFilter<OriginId>, o: OriginId): boolean => inFilter(filter, shownWith({ origins: [o] }))
