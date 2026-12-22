// A festival another page asks the Festivals page to open with: Today's holy day,
// or a tapped day in the Calendar (ROADMAP J39). Held in memory until the page has
// opened with it, like Good days' own handoff.

export interface FestivalAsk {
  id: string
  /** The year to show it in. */
  year: number
}

let pending: FestivalAsk | null = null

/** Ask the Festivals page to open on this festival the next time it opens. */
export function askFestival(ask: FestivalAsk): void {
  pending = ask
}

/** The waiting festival, if any. Read during render (twice in React's strict mode), so it is not cleared here. */
export const peekFestivalAsk = (): FestivalAsk | null => pending

export function clearFestivalAsk(): void {
  pending = null
}
