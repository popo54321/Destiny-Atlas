// How the numbers page fetches the rest of the world's (J106, ../world.ts).
import { worldOf } from '../world.ts'
import type { WorldNames } from './world.ts'

export const NAMES_WORLD = worldOf<WorldNames>('names', { numbers: [], weekColours: [] })
