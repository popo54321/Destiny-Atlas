// A place another page asks Places to pray to open with (the ปีชง and birthday pages' links): an id
// from src/sections/pray/data.ts.
import { makeAsk } from '../../shared/makeAsk.ts'

const { ask, peek: peekPlaceAsk, clear: clearPlaceAsk } = makeAsk<string>()
export { ask as askPlace, peekPlaceAsk, clearPlaceAsk }

/** Opens Places to pray on one place. */
export function openPlace(go: (tab: string) => void, id: string): void {
  ask(id)
  go('pray')
}
