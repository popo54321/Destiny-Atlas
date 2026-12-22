// "Reset to defaults" on the Bazi calendar (ROADMAP 8e): this month, the device's
// time zone and an empty chart box. The keys and what is
// stored under them stay as they were.
import { beforeEach, describe, expect, it, vi } from 'vitest'
vi.hoisted(() => {
  ;(globalThis as unknown as { process: { env: Record<string, string | undefined> } }).process.env.TZ = 'UTC'
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-15T05:00:00Z'))
})
vi.mock('../../i18n/lang.ts', async (orig) => {
  const real = await orig<typeof import('../../i18n/lang.ts')>()
  return { ...real, useLang: () => [real.getLang(), real.setLang] as const }
})
import { renderToString } from 'react-dom/server'
import { inLang } from '../../golden/fixtures.ts'
import { CalendarView } from './BaziCalendar.tsx'
import { atDefaults, defaultSettings, resetCalendar, resetLoses } from './calendarSettings.ts'
import { browserUtcOffset } from '../../shared/settings.ts'

const SETTINGS = 'bazi-calendar-settings'

beforeEach(() => {
  localStorage.removeItem(SETTINGS)
})

describe('calendar reset', () => {
  it('defaults are this month, the device time zone and an empty chart box', () => {
    expect(defaultSettings()).toEqual({ year: 2026, month: 12, utcOffset: browserUtcOffset(), chart: '' })
    expect(atDefaults(defaultSettings())).toBe(true)
    expect(atDefaults({ ...defaultSettings(), month: 3 })).toBe(false)
    expect(atDefaults({ ...defaultSettings(), utcOffset: 7 })).toBe(false)
    expect(atDefaults({ ...defaultSettings(), chart: '庚午 戊寅 甲子' })).toBe(false)
  })

  it('removes the saved settings and goes back to the defaults', () => {
    localStorage.setItem(SETTINGS, JSON.stringify({ year: 2030, month: 5, utcOffset: 9, chart: '庚午 戊寅 甲子 丙寅' }))
    const s = resetCalendar()
    expect(s).toEqual(defaultSettings())
    expect(localStorage.getItem(SETTINGS)).toBeNull()
  })

  it('offers an undo only when the reset loses a typed chart', () => {
    expect(resetLoses({ ...defaultSettings(), month: 3, utcOffset: 9 })).toBe(false)
    expect(resetLoses({ ...defaultSettings(), chart: '庚午 戊寅 甲子' })).toBe(true)
  })

  it('shows the button in Thai and English, greyed out when there is nothing to reset', () => {
    const th = inLang('th', () => renderToString(<CalendarView />))
    expect(th).toContain('กลับไปค่าเริ่มต้น')
    expect(th).toMatch(/<button[^>]*disabled[^>]*>กลับไปค่าเริ่มต้น/)
    localStorage.setItem(SETTINGS, JSON.stringify({ year: 2027, month: 1, utcOffset: 7, chart: '' }))
    const en = inLang('en', () => renderToString(<CalendarView />))
    expect(en).toContain('Reset to defaults')
    expect(en).not.toMatch(/<button[^>]*disabled[^>]*>Reset to defaults/)
  })
})
