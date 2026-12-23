// The common footing of the Life periods view: decimal years (2026.5 is about the start of July 2026),
// and the tone of a Chinese or Korean ten-year stretch.
import { dateAtOffset, type YMD } from '../core/time/index.ts'

export const YEAR_MS = 365.2422 * 86_400_000
export const decYmd = (d: YMD) => d.year + (d.month - 1) / 12 + (d.day - 1) / 365.2422
/** The same scale for a moment, by its UTC date, so a stretch and "now" never use two scales. */
export const decMs = (ms: number) => {
  const d = dateAtOffset(ms, 0)
  return decYmd({ year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() })
}
export const VERDICT_TONE = { favourable: 'good', mixed: 'mixed', challenging: 'hard' } as const
