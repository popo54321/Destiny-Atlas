// Where the reminders get the days of thanks from. The vows themselves belong to another job
// (ROADMAP J35, src/people/vows.ts); until they are here this is null and the choice is not shown.
// To connect them, this is all it takes:
//   export const VOWS: VowDays | null = (personId) => vowsOf(personId).filter((v) => !v.done && v.due).map((v) => v.due)
// Only the days are asked for: a notice can be read on a locked screen, so it never says what the vow is.

/** The days ("2026-12-29") by which a person wants to give thanks, for the vows still open. */
export type VowDays = (personId: string) => string[]

export const VOWS: VowDays | null = null
