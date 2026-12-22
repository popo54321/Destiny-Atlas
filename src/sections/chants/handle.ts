// How the chants page and the vows page fetch the rest of the world's (J106, ../world.ts).
import { worldOf } from '../world.ts'
import type { WorldChants } from './world.ts'

export const CHANTS_WORLD = worldOf<WorldChants>('chants', { chants: [], vows: [] })
