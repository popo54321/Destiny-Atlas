// "Today" for people outside Thailand (ROADMAP J74): Today, its festivals, the Maya card and the
// Thai chart all go by the date on the reader's phone, though the hours shown are Bangkok's.
import { afterEach, describe, expect, it, vi } from 'vitest'
import { renderToString } from 'react-dom/server'
import { thaiChart } from '../../arts/thai/thai.ts'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { nowIn } from '../../core/time/index.ts'
import { longDate } from '../../i18n/dates.ts'
import { setLang } from '../../i18n/lang.ts'
import { chartFor } from '../../people/personChart.ts'
import { MayaDay } from '../small/MayaDay.tsx'
import HolyDays from './HolyDays.tsx'
import TodayPage from './TodayPage.tsx'

const env = (globalThis as unknown as { process: { env: Record<string, string | undefined> } }).process.env
const before = env.TZ
afterEach(() => {
  if (before === undefined) delete env.TZ
  else env.TZ = before
  vi.useRealTimers()
  setLang('en')
})
const at = (tz: string, iso: string) => {
  env.TZ = tz
  vi.useFakeTimers({ toFake: ['Date'], now: new Date(iso) })
}
const words = (html: string) => html.replace(/<!-- -->/g, '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')

describe('today, abroad', () => {
  // 17:30 world time on 22 December: already the 23rd in Bangkok, Tokyo and Sydney.
  it.each(['America/Los_Angeles', 'America/New_York', 'Europe/London', 'Asia/Bangkok', 'Asia/Tokyo', 'Australia/Sydney'])('is one date everywhere in %s', (tz) => {
    at(tz, '2026-12-22T17:30:00Z')
    const { date, iso } = nowIn(tz)
    const page = words(renderToString(<TodayPage />))
    expect(page).toContain(longDate(iso, 'en'))
    // Bangkok's clock reads 00:30 on the 23rd, so "right now" is only for those on the 23rd.
    expect(page.includes('00:30 in Bangkok')).toBe(iso === '2026-12-23')
    expect(page.includes('Right now in each art')).toBe(iso === '2026-12-23')
    expect(page.includes('times are for Bangkok')).toBe(iso === '2026-12-22')
    expect(page).toMatch(/Today overall/)
    expect(words(renderToString(<MayaDay birth={date} />))).toContain(`Today, ${longDate(iso, 'en')}, is your day.`)
    const { chart } = chartFor({ ...DEFAULT_FORM, date: '1994-04-15', time: '09:31' })
    expect(thaiChart(chart!, new Date()).today).toEqual(date)
  })

  it('shows a holy day on its own date in London, not the evening before', () => {
    // Wan phra is 24 December 2026.
    at('Europe/London', '2026-12-23T18:00:00Z')
    expect(words(renderToString(<HolyDays />))).toMatch(/Tomorrow (?:[^.]*)holy day/i)
    at('Europe/London', '2026-12-24T18:00:00Z')
    expect(words(renderToString(<HolyDays />))).toMatch(/Today (?:[^.]*)holy day/i)
  })
})
