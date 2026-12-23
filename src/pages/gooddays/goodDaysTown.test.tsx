// Good days, "Times for" (ROADMAP 8e): any town from the place search Birth details
// uses, with Bangkok and the birth place kept as quick choices. The hours and the
// calendar file follow the chosen town's time zone.
import { describe, expect, it, vi } from 'vitest'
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
import GoodDaysView from './GoodDaysView.tsx'
import SearchControls from './SearchControls.tsx'
import ChartForm from '../../chart/ChartForm.tsx'
import { BUILT_IN_PLACES } from '../../chart/engine/places.ts'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { BANGKOK } from '../../core/time/index.ts'
import { timesPlace } from './timesPlace.ts'
import { dayEvents } from './calendarFile.ts'
import { toIcs } from '../../calendar/ics.ts'
import type { DayResult } from '../../calendar/gooddays/finder.ts'

const TOKYO = BUILT_IN_PLACES.find((p) => p.name === 'Tokyo')!
const LONDON = BUILT_IN_PLACES.find((p) => p.name === 'London')!

describe('Good days times for any town', () => {
  it('picks the place for the hours', () => {
    expect(timesPlace('bangkok', TOKYO, LONDON)).toBe(BANGKOK)
    expect(timesPlace('birth', TOKYO, LONDON)).toBe(LONDON)
    expect(timesPlace('birth', TOKYO, null)).toBe(BANGKOK)
    expect(timesPlace('town', TOKYO, LONDON)).toBe(TOKYO)
    // With the search box open the last town stays, or Bangkok before any town is picked.
    expect(timesPlace('other', TOKYO, LONDON)).toBe(TOKYO)
    expect(timesPlace('other', null, LONDON)).toBe(BANGKOK)
  })

  it('puts the calendar file in the chosen town’s time zone', () => {
    const day = { iso: '2027-01-08', date: { year: 2027, month: 1, day: 8 }, weekday: 'Fri', score: 3, grade: 'Good', agree: 1, against: 0, arts: [{ art: 'bazi', score: 3, grade: 'Good', reasons: [], warnings: [], slots: [{ from: 540, to: 660, rating: 'good', label: '' }] }] } as unknown as DayResult
    const common = { purpose: { id: 'contract', en: 'Sign a contract' }, waking: true, shape: 'best' as const, key: 'all' }
    const tokyo = toIcs(dayEvents([day], { ...common, place: TOKYO }), 'x')
    const bangkok = toIcs(dayEvents([day], { ...common, place: BANGKOK }), 'x')
    expect(tokyo).toContain('DTSTART:20270108T000000Z') // 09:00 in Tokyo
    expect(bangkok).toContain('DTSTART:20270108T020000Z') // 09:00 in Bangkok
    expect(tokyo).toContain('Times are for Tokyo.')
  })

  it('offers another town in Thai and English, next to Bangkok and the birth place, in the Adjust panel', () => {
    // Since J20 the search sits in the panel behind Adjust (SearchControls); the page shows what it searches for.
    const noop = () => {}
    const controls = (lang: 'en' | 'th') => (
      <SearchControls purposeId="contract" setPurposeId={noop} from="2026-12-15" setFrom={noop} daysText="30" setDaysText={noop} span={30} when="all" setWhen={noop} sortBy="score" setSortBy={noop} placeChoice="bangkok" setPlaceChoice={noop} town={null} setTown={noop} place={BANGKOK} placeName="Bangkok" daytime={false} setDaytime={noop} useChart setUseChart={noop} who={null} lang={lang} />
    )
    const th = inLang('th', () => renderToString(controls('th')))
    expect(th).toContain('กรุงเทพฯ')
    expect(th).toContain('ที่เกิด')
    expect(th).toContain('เมืองอื่น…')
    expect(inLang('en', () => renderToString(controls('en')))).toContain('Another town…')
    const page = inLang('en', () => renderToString(<GoodDaysView />))
    expect(page).toContain('What for: Signing a contract or deal · 30 days from 15 Dec 2026')
    expect(page).toContain('aria-haspopup="dialog"')
    expect(page).toContain('The best days')
  })

  it('Birth details uses the same search box', () => {
    const html = inLang('en', () => renderToString(<ChartForm value={DEFAULT_FORM} onChange={() => {}} />))
    expect(html).toContain('Birth place')
    expect(html).toContain('placeholder="Bangkok, Thailand"')
  })
})
