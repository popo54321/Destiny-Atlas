// The common footing of the Life periods view: decimal years (2026.5 is about the start of July 2026),
// and the tone of a Chinese or Korean ten-year stretch.
import type { YMD } from '../core/time/index.ts'

export const YEAR_MS = 365.2422 * 86_400_000
export const decYmd = (d: YMD) => d.year + (d.month - 1) / 12 + (d.day - 1) / 365.2422
export const decMs = (ms: number) => 1970 + ms / YEAR_MS
export const VERDICT_TONE = { favourable: 'good', mixed: 'mixed', challenging: 'hard' } as const
