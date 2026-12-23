// The files of the small arts' cards (J98), each fetched on its own.
import type { SmallArt, SmallCard } from '../../sections/small/registry.ts'

/** The cards fetched on this visit, so one opens at once the second time. */
const loaded = new WeakMap<SmallArt['load'], SmallCard>()
export const cardOf = (load: SmallArt['load']): SmallCard | null => loaded.get(load) ?? null

export async function fetchCard(load: SmallArt['load']): Promise<SmallCard> {
  const Card = await load()
  loaded.set(load, Card)
  return Card
}

/** Fetches a card as soon as the page is up, so that its fold opens at once and still opens later with no internet. */
export const preload = ({ load }: SmallArt): void => void fetchCard(load).catch(() => {})
