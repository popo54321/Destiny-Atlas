// The tradition the user follows most (Birth details, and the "Follow …" buttons on a split),
// kept under `bazi.tradition.v1`. It counts double when the arts are combined and settles a
// split (core/agree). None by default. Every page re-renders together when it changes.
// It counts only while "What to see" holds it beside another tradition (`followedIn`): the
// drop-down offers no others, and a choice nobody can see must not move an answer.
import { createStore } from '../core/store/createStore.ts'
import { useStore } from '../core/store/hooks.ts'
import { KEYS } from '../core/store/keys.ts'
import { read, remove, write } from '../core/store/storage.ts'
import { ART_BASE } from '../arts/base.ts'
import type { ArtId } from '../arts/ids.ts'
import { TRADITIONS, isTradition, type TraditionId } from '../core/agree/types.ts'
import { useLens } from './lens/lens.ts'

let cache: { v: TraditionId | null } | null = null

/** The traditions these arts belong to, as the drop-down offers them. None when there is only one: nothing to weigh it against. */
export function traditionChoices(arts: readonly ArtId[]): TraditionId[] {
  const held = TRADITIONS.filter((t) => arts.some((a) => ART_BASE[a].tradition === t))
  return held.length > 1 ? held : []
}

/** The followed tradition as it counts among these arts, or null. */
export const followedIn = (arts: readonly ArtId[], own: TraditionId | null = getTradition()): TraditionId | null => (own && traditionChoices(arts).includes(own) ? own : null)

/** What is saved, whether or not the arts chosen now hold it. For an answer, use `followedIn`. */
export function getTradition(): TraditionId | null {
  if (!cache) {
    const v = read(KEYS.tradition)
    cache = { v: isTradition(v) ? v : null }
  }
  return cache.v
}

const store = createStore(getTradition, KEYS.tradition, () => { cache = null })

export function setTradition(t: TraditionId | null): void {
  cache = { v: t }
  if (t) write(KEYS.tradition, t)
  else remove(KEYS.tradition) // storage blocked: the choice holds for this visit
  store.notify()
}

/** The user's tradition in a component, as it counts among the arts chosen, and the setter. Rendering with no browser reads none. */
export function useTradition(): [TraditionId | null, (t: TraditionId | null) => void] {
  const own = useStore(store, () => null)
  return [followedIn(useLens().arts, own), setTradition]
}
