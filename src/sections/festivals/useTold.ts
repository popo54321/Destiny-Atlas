// The festivals to name on Today and the Calendar, and for whom (J100): the choice's cultures, then the
// peoples followed for their customs. A page draws again when the followed peoples' festivals arrive.
import { useFollowed } from '../../shared/lens/customs.ts'
import { shownOrigins, useLens } from '../../shared/lens/lens.ts'
import { useWorld } from '../../shared/lens/useWorld.ts'
import type { OriginId } from '../../systems/regions.ts'
import { FESTIVALS_WORLD, needsWorld } from '../world.ts'
import type { Festival } from './types.ts'
import { toldFestivals } from './upcoming.ts'

export function useTold(): { shown: OriginId[]; festivals: readonly Festival[] } {
  const { lens } = useLens()
  useFollowed()
  const shown = shownOrigins(lens)
  useWorld(FESTIVALS_WORLD, needsWorld(shown))
  return { shown, festivals: toldFestivals() }
}
