// Numbers and weekday colours of the rest of the world: every file in ./world/, put together (J106). To add
// some, write a file there; ../world.ts says how. This file changes only for a new kind of list.
import { gatherWorld } from '../gatherWorld.ts'
import type { NumberElsewhere, WeekColours } from './elsewhereTypes.ts'

export interface WorldNames {
  numbers: readonly NumberElsewhere[]
  weekColours: readonly WeekColours[]
}

export default gatherWorld<WorldNames>(import.meta.glob<Partial<WorldNames>>(['./world/*.ts', '!./world/*.test.ts'], { eager: true, import: 'default' }), { numbers: [], weekColours: [] })
