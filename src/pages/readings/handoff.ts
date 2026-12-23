// A part of Readings another page asks for: a culture (Home's buttons), or an art to open (the house
// chart from Lucky home and the compass). Held in memory for the next time Readings opens, then cleared.
import type { ArtId } from '../../arts/ids.ts'
import { saveGroupChoice, type GroupId } from '../../systems/groups.ts'

export interface ReadingAsk {
  culture: GroupId
  art?: ArtId
}

let pending: ReadingAsk | null = null

/** Opens Readings on a culture, or on one art of it, the next time it opens. */
export function askReading(ask: ReadingAsk): void {
  saveGroupChoice(ask.culture)
  pending = ask
}

/** What was asked for, if anything. Read during render (twice in React's strict mode), so it is not cleared here. */
export const peekReadingAsk = (): ReadingAsk | null => pending

/** Forget the ask, once Readings has opened with it. */
export function clearReadingAsk(): void {
  pending = null
}
