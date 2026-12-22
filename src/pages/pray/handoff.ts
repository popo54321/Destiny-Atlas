// A place another page asks Places to pray to open with (the ปีชง and birthday pages' links).
// Held in memory until Places to pray opens, then cleared, so it never sticks.
let pending: string | null = null

/** Ask Places to pray to open with this place (an id from src/sections/pray/data.ts) the next time it opens. */
export function askPlace(id: string): void {
  pending = id
}

/** The waiting place, if any. Read during render (twice in React's strict mode), so it is not cleared here. */
export const peekPlaceAsk = (): string | null => pending

/** Forget the waiting place, once the page has opened with it. */
export function clearPlaceAsk(): void {
  pending = null
}

/** Opens Places to pray on one place. */
export function openPlace(go: (tab: string) => void, id: string): void {
  askPlace(id)
  go('pray')
}
