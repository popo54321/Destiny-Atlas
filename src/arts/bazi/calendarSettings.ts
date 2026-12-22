// The Bazi calendar's settings (year, month, time zone, chart box) and its
// "Reset to defaults" (ROADMAP 8e). They live under `bazi-calendar-settings`.
import { KEYS, remove } from '../../core/store/index.ts'
import { browserUtcOffset } from '../../shared/settings.ts'

export interface Settings {
  year: number
  month: number
  utcOffset: number
  chart: string
}

/** What the calendar shows with nothing saved: this month, the device's time zone and an empty chart box (your saved chart). */
export function defaultSettings(): Settings {
  const now = new Date()
  return { year: now.getFullYear(), month: now.getMonth() + 1, utcOffset: browserUtcOffset(), chart: '' }
}

/** True when the calendar already shows the defaults, so "Reset to defaults" has nothing to do. */
export function atDefaults(s: Settings): boolean {
  const d = defaultSettings()
  return s.year === d.year && s.month === d.month && s.utcOffset === d.utcOffset && !s.chart.trim()
}

/**
 * The reset itself: the saved calendar settings are removed, so the calendar starts at the
 * current month again on every visit, as it did before anything was saved. Returns the defaults to show.
 */
export function resetCalendar(): Settings {
  remove(KEYS.calendarSettings)
  return defaultSettings()
}

/** Ask to keep an "Undo" only when the reset loses the typed chart. */
export const resetLoses = (s: Settings): boolean => !!s.chart.trim()
