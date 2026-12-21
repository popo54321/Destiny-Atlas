// The arrow keys on the Calendar's month grid (ROADMAP J21): left and right move one day,
// up and down one week, and the move may cross into the month before or after.

const STEPS: Readonly<Record<string, number>> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }

/** The day (YYYY-MM-DD) an arrow key moves to from `iso`, or null for any other key. */
export function stepDay(iso: string, key: string): string | null {
  const by = STEPS[key]
  if (by === undefined) return null
  const d = new Date(`${iso}T00:00:00Z`)
  if (Number.isNaN(d.getTime())) return null
  d.setUTCDate(d.getUTCDate() + by)
  return d.toISOString().slice(0, 10)
}
