// The rule for a late-night birth, as a type, and the browser's own time zone.
// `bazi.shared.v1` (KEYS.shared) used to hold the reader's choice of rule. Since 22 December 2026 each
// art uses its own (chart/engine/artTime.ts) and what was saved is left alone, unread.

/**
 * How to treat 23:00–00:00 (the late Zi hour).
 * - 'next-day': the day pillar changes at 23:00 (classical rule, the default).
 * - 'same-day': the day pillar changes at midnight; 23:00–00:00 is still a 子 hour.
 */
export type ZiHourRule = 'next-day' | 'same-day'

/** The browser's current offset from UTC in hours, e.g. 7 in Bangkok. */
export function browserUtcOffset(): number {
  return -new Date().getTimezoneOffset() / 60
}
