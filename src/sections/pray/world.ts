// Places to pray of the rest of the world: every file in ./world/, put together (J100). To add some, write a
// file there; ../world.ts says how. This file changes only for a new kind of list.
import { gatherWorld } from '../gatherWorld.ts'
import type { Place } from './types.ts'

export interface WorldPlaces {
  places: readonly (Place & Required<Pick<Place, 'origins'>>)[]
}

export default gatherWorld<WorldPlaces>(import.meta.glob<Partial<WorldPlaces>>(['./world/*.ts', '!./world/*.test.ts'], { eager: true, import: 'default' }), { places: [] })
