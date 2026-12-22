// How the Indian calendar writes one time or two (DayHours.tsx, SpecialDays.tsx).

/** A moment as the day panel writes it, "(next day)" included. */
export type Clock = (ms: number) => string
/** The first of two times: Thai writes "น." once, after the second. */
export const first = (t: Clock, ms: number) => t(ms).replace(' น.', '')
/** Two times, the "(next day)" said once. */
export const span = (t: Clock, [a, b]: [number, number], next: string) => {
  const [x, y] = [first(t, a), t(b)]
  return y.endsWith(next) && x.endsWith(next) ? `${x.slice(0, -next.length)}–${y}` : `${x}–${y}`
}
