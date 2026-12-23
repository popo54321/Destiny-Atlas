// Where the Lucky home page sends people: the Flying Stars house chart (on
// Readings) and Good days, opened on a purpose.
import { getLensState, lensArts, setLens, withArt } from '../../shared/lens/lens.ts'
import { groupOfArt } from '../../systems/groups.ts'
import { askReading } from '../readings/handoff.ts'
import { askGoodDays } from '../gooddays/handoff.ts'
import { today } from '../../calendar/gooddays/choices.ts'

/** Opens Readings with the house chart open. Readings shows only what is in "What to see", so feng shui joins it first. */
export function openHouseChart(go: (tab: string) => void): void {
  const { lens } = getLensState()
  if (!lensArts(lens).includes('flyingstars')) setLens(withArt(lens, 'flyingstars'))
  askReading({ culture: groupOfArt('flyingstars'), art: 'flyingstars' })
  go('read')
}

/** Opens Good days on a purpose (an id from calendar/purposes.ts), searching the next 30 days. */
export function openGoodDay(go: (tab: string) => void, purpose: string): void {
  askGoodDays({ purpose, from: today(), days: 30 })
  go('gooddays')
}
