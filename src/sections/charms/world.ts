// Charms and stones of the rest of the world: every file in ./world/, put together (J100). To add some, write a
// file there; ../world.ts says how. This file changes only for a new kind of list.
import { gatherWorld } from '../gatherWorld.ts'
import type { Charm } from './charmTypes.ts'
import type { Stone } from './types.ts'
import type { Owned } from '../../systems/regions.ts'

export interface WorldCharms {
  charms: readonly Charm[]
  /** A stone says whose belief it is, since the table in traditions.ts holds only the first six. */
  stones: readonly (Stone & Owned)[]
}

export default gatherWorld<WorldCharms>(import.meta.glob<Partial<WorldCharms>>(['./world/*.ts', '!./world/*.test.ts'], { eager: true, import: 'default' }), { charms: [], stones: [] })
