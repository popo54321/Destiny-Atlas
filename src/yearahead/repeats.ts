// The same words month after month (ROADMAP J47): a chapter of life that runs for half a year gives
// the same text every month of it. The first month says it and how long it lasts; the months after
// it point back to that month.
import type { ArtId } from '../arts/ids.ts'
import type { YaMonth } from './types.ts'

export interface Repeat {
  /** The month that said it first, for a month that only repeats it. */
  since?: YaMonth
  /** The last month it holds for, on the month that says it first. */
  until?: YaMonth
}

/** For each month, the arts whose text runs on from the month before or into the months after. */
export function repeats(months: YaMonth[]): Partial<Record<ArtId, Repeat>>[] {
  const out: Partial<Record<ArtId, Repeat>>[] = months.map(() => ({}))
  const textOf = (k: number, art: ArtId) => months[k]?.arts.find((a) => a.art === art)?.text
  months.forEach((m, k) => {
    for (const { art, text } of m.arts) {
      if (!text || textOf(k - 1, art) === text) continue
      let end = k
      while (textOf(end + 1, art) === text) end++
      if (end === k) continue
      out[k][art] = { until: months[end] }
      for (let i = k + 1; i <= end; i++) out[i][art] = { since: m }
    }
  })
  return out
}
