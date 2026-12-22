// Festivals of the rest of the world: every file in ./world/, put together (J100). To add some, write a
// file there; ../world.ts says how. This file changes only for a new kind of list.
import { gatherWorld } from '../gatherWorld.ts'
import type { Festival } from './types.ts'

export interface WorldFestivals {
  /** Each brings its own `firstTime` and `dates`. */
  festivals: readonly (Festival & Required<Pick<Festival, 'firstTime' | 'dates'>>)[]
}

export default gatherWorld<WorldFestivals>(import.meta.glob<Partial<WorldFestivals>>(['./world/*.ts', '!./world/*.test.ts'], { eager: true, import: 'default' }), { festivals: [] })
