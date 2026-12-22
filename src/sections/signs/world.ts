// Signs of the rest of the world: every file in ./world/, put together (J100). To add some, write a
// file there; ../world.ts says how. This file changes only for a new kind of list.
import { gatherWorld } from '../gatherWorld.ts'
import type { Source } from '../content.types.ts'
import type { WorldMole } from './moles.ts'
import type { Sign, SignReading, UndoWay } from './types.ts'

export interface WorldSigns {
  /** Signs the app doesn't have yet. */
  signs: readonly Sign[]
  /** What a people says of a sign the app has; `sign` is the sign's id. */
  readings: readonly (SignReading & { sign: string; sources: readonly Source[] })[]
  undo: readonly UndoWay[]
  /** What a people says of a mole's place; `place` is an id in moles.ts. One people says one thing of a place (J104). */
  moles: readonly WorldMole[]
}

export default gatherWorld<WorldSigns>(import.meta.glob<Partial<WorldSigns>>(['./world/*.ts', '!./world/*.test.ts'], { eager: true, import: 'default' }), { signs: [], readings: [], undo: [], moles: [] })
