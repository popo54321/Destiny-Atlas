// How the two birth pages fetch the rest of the world's birthdays and ages (J105, ../world.ts).
import { worldOf } from '../world.ts'
import type { WorldBirth } from './world.ts'

export const BIRTH_WORLD = worldOf<WorldBirth>('birth', { birthday: [], ages: [], happy: [] })
