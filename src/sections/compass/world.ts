// Directions of the rest of the world: every file in ./world/, put together (J106). To add some, write a file
// there; ../world.ts says how. This file changes only for a new kind of list.
import { gatherWorld } from '../gatherWorld.ts'
import type { DirectionCustom } from './elsewhereTypes.ts'

export interface WorldCompass {
  directions: readonly DirectionCustom[]
}

export default gatherWorld<WorldCompass>(import.meta.glob<Partial<WorldCompass>>(['./world/*.ts', '!./world/*.test.ts'], { eager: true, import: 'default' }), { directions: [] })
