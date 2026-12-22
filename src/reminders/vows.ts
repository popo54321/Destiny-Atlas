// Where the reminders get the days of thanks from: My vows (J35, src/people/vows.ts).
// Only the days are asked for: a notice can be read on a locked screen, so it never says what the vow is.
import { vowsOf } from '../people/vows.ts'

/** The days ("2026-12-29") by which a person wants to give thanks, for the vows still open. */
export type VowDays = (personId: string) => string[]

export const VOWS: VowDays | null = (personId) => vowsOf(personId).filter((v) => !v.done && v.due).map((v) => v.due)
