// Apart from helpers.ts, which Home uses too: the list of places is long and Home needs none of it.
import { PLACES } from '../../sections/pray/data.ts'
import type { Place } from '../../sections/pray/types.ts'

/** A place in Places to pray, by its id. The test checks every id these pages use. */
export const placeById = (id: string): Place => PLACES.find((p) => p.id === id)!
