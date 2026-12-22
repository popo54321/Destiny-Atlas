// Prayers and vows of the rest of the world: every file in ./world/, put together (J106). To add some,
// write a file there; ../world.ts says how. This file changes only for a new kind of list.
import { gatherWorld } from '../gatherWorld.ts'
import type { Chant, VowCustom } from './types.ts'

export interface WorldChants {
  chants: readonly Chant[]
  /** Named after the tab that shows it. */
  vows: readonly VowCustom[]
}

export default gatherWorld<WorldChants>(import.meta.glob<Partial<WorldChants>>(['./world/*.ts', '!./world/*.test.ts'], { eager: true, import: 'default' }), { chants: [], vows: [] })
