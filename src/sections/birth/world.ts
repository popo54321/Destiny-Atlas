// Birthdays and ages of the rest of the world: every file in ./world/, put together (J105). To add some,
// write a file there; ../world.ts says how. This file changes only for a new kind of list.
import { gatherWorld } from '../gatherWorld.ts'
import type { BirthCustom } from './customTypes.ts'

export interface WorldBirth {
  /** What goes with a birth date, on Your birthday. */
  birthday: readonly BirthCustom[]
  /** Ages to take care. */
  ages: readonly BirthCustom[]
  /** Ages to celebrate. */
  happy: readonly BirthCustom[]
}

export default gatherWorld<WorldBirth>(import.meta.glob<Partial<WorldBirth>>(['./world/*.ts', '!./world/*.test.ts'], { eager: true, import: 'default' }), { birthday: [], ages: [], happy: [] })
