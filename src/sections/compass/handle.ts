// How the compass page fetches the rest of the world's directions (J106, ../world.ts).
import { worldOf } from '../world.ts'
import type { WorldCompass } from './world.ts'

export const COMPASS_WORLD = worldOf<WorldCompass>('compass', { directions: [] })
