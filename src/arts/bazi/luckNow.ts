// Which ten-year stretch (大運, 대운) is running on a date. Every stretch starts on the same day of the
// year as the first, ten years apart, so in the year it changes the old one runs until that day
// (docs/decisions.md, decision 6).

interface Stretches<P> {
  startDate: { year: number; month: number; day: number }
  pillars: P[]
}

/** The index of the stretch running on `today`, or -1 before the first one or after the last. */
export function stretchIndex<P extends { startYear: number; endYear: number }>(luck: Stretches<P>, today: Date): number {
  const { month, day } = luck.startDate
  const m = today.getMonth() + 1
  const before = m < month || (m === month && today.getDate() < day)
  const y = today.getFullYear() - (before ? 1 : 0)
  return luck.pillars.findIndex((p) => p.startYear <= y && y <= p.endYear)
}

export const stretchNow = <P extends { startYear: number; endYear: number }>(luck: Stretches<P>, today: Date): P | undefined => luck.pillars[stretchIndex(luck, today)]
