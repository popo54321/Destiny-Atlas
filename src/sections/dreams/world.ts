// Dream readings and customs of the rest of the world: every file in ./world/, put together (J100). To add some, write a
// file there; ../world.ts says how. This file changes only for a new kind of list.
import { gatherWorld } from '../gatherWorld.ts'
import type { BadDreamCustom, CountryReading, DreamNote, SharedDream, WorldDream } from './types.ts'

export interface WorldDreams {
  /** What a people says of a dream the app has; `dream` is the dream's id. One people says one thing of a dream. */
  readings: readonly (CountryReading & { dream: string })[]
  /** What people do after a bad dream. */
  customs: readonly BadDreamCustom[]
  /** Dreams the app doesn't have (J104). */
  dreams: readonly WorldDream[]
  /** Where peoples agree or disagree, one line a dream, above their readings (J104). */
  shared: readonly SharedDream[]
  /** Notes on how a people reads dreams (J104). */
  notes: readonly DreamNote[]
}

export default gatherWorld<WorldDreams>(import.meta.glob<Partial<WorldDreams>>(['./world/*.ts', '!./world/*.test.ts'], { eager: true, import: 'default' }), { readings: [], customs: [], dreams: [], shared: [], notes: [] })
