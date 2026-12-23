// @vitest-environment happy-dom
// Births at the edges of the Thai art: before its calendar begins, after today, and abroad. Every page that reads the
// chart must still open (testSetup.ts fails a test on any error a page hides).
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { ReactElement } from 'react'
import { renderToString } from 'react-dom/server'
import { computeChart } from '../../chart/engine/chart.ts'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { setYears } from '../../i18n/years.ts'
import { KEYS, remove } from '../../core/store/index.ts'
import BirthdayPage from '../../pages/birth/BirthdayPage.tsx'
import ChongPage from '../../pages/birth/ChongPage.tsx'
import { LifeGraph } from '../../pages/small/LifeGraph.tsx'
import { SevenNumbers } from '../../pages/small/SevenNumbers.tsx'
import MovesPage from '../../pages/moves/MovesPage.tsx'
import TodayPage from '../../pages/today/TodayPage.tsx'
import { addPerson, setActive } from '../../people/people.ts'
import { chartFor } from '../../people/personChart.ts'
import { certificateYearOf, thaiYearOf } from '../../sections/birth/chong.ts'
import { S, thaiChart, thaiOf } from './thai.ts'
import { eraStart } from './thaiDays.ts'
import ThaiCalendar from './ThaiCalendar.tsx'
import ThaiView from './ThaiView.tsx'
import { THAI_VIEW } from './plainView.ts'
import { THAI_CAL } from './plainCalendar.ts'

beforeEach(() => void vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-22T05:00:00Z') }))
afterEach(() => {
  vi.useRealTimers()
  remove(KEYS.years)
})
const form = (date: string) => ({ ...DEFAULT_FORM, name: 'Nid', date, time: '10:00', timeUnknown: false })
const tab = { tabs: [], go: () => {} }
/** The Thai reading, and the text of every page a person with this birth date can open. */
function open(date: string) {
  const f = form(date)
  setActive(addPerson(f))
  const chart = chartFor(f).chart!
  const birth = chart.input.date
  const opens = (page: ReactElement) => expect(renderToString(page).length).toBeGreaterThan(20)
  opens(<TodayPage />)
  opens(<BirthdayPage {...tab} />)
  opens(<ChongPage {...tab} />)
  opens(<ThaiCalendar />)
  opens(<MovesPage {...tab} />)
  opens(<LifeGraph chart={chart} birth={birth} />)
  opens(<SevenNumbers chart={chart} />)
  return renderToString(<ThaiView chart={chart} />)
}

describe('births the Thai art has to watch', () => {
  it.each(['1800-01-01', '1885-06-01', '1888-12-31'])('says plainly where it starts: %s', (date) => {
    expect(open(date)).toContain('This Thai art covers births from 1889 on.')
  })
  it('says it in Thai, in the years the reader chose', () => {
    expect(THAI_VIEW.th.outside).toBe('ศาสตร์ไทยนี้ดูได้เฉพาะคนที่เกิดตั้งแต่ปี พ.ศ. 2432 เป็นต้นไป')
    setYears('ad')
    expect(THAI_VIEW.th.outside).toContain('ค.ศ. 1889')
  })
  it.each(['1889-01-01', '2026-12-23', '2027-06-01'])('reads the rest, a baby not born yet too: %s', (date) => {
    expect(open(date)).toContain('Your Thai birth chart')
  })
  it('keeps the animal year of an old birth on every page', () => {
    expect([thaiYearOf({ year: 1885, month: 6, day: 1 }), thaiYearOf({ year: 1885, month: 2, day: 1 }), certificateYearOf({ year: 1885, month: 12, day: 30 })]).toEqual([1885, 1884, 1885])
  })
  it('works a chart out once a day', () => {
    const chart = chartFor(form('1994-04-15')).chart!
    expect(thaiOf(chart)).toBe(thaiOf(chart))
    expect(thaiOf(chart, new Date('2027-12-22T05:00:00Z'))!.age).toBe(thaiOf(chart)!.age + 1)
  })
  it('marks พักร์ on the date the planets are read for', () => {
    // An evening in New York is the next morning in Thailand, where Mercury had turned.
    let tried = 0
    for (let day = 1; day <= 365; day++) {
      const at = new Date(Date.UTC(1990, 0, day))
      const date = { year: at.getUTCFullYear(), month: at.getUTCMonth() + 1, day: at.getUTCDate() }
      const c = thaiChart(computeChart({ date, time: { hour: 21, minute: 0 }, timeZone: 'America/New_York', latitude: 40.7, longitude: -74, gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' }))
      const there = S.momentDate(c.at)
      for (const body of S.RETROGRADE_BODIES) {
        const turned = S.isRetrograde(body, { year: there.year, month: there.month, day: there.day })
        if (turned !== S.isRetrograde(body, date)) tried++
        expect(c.planets.find((p) => p.key === body)!.retrograde, `${body} ${date.month}-${date.day}`).toBe(turned)
      }
    }
    expect(tried).toBeGreaterThan(5)
  })
})

describe('the day the Thai year’s weekdays start', () => {
  it('is 15 April in some years and 16 in others', () => {
    expect([1374, 1388, 1405].map((cs) => eraStart(cs).day)).toEqual([15, 16, 17])
    for (let cs = 1262; cs < 1600; cs++) expect([S.csOfDay(eraStart(cs)), S.csOfDay(S.fromJdn(S.toJdn(eraStart(cs)) - 1))]).toEqual([cs, cs - 1])
    expect([THAI_CAL.en.kalaWhen('15 April', 'all'), THAI_CAL.th.kalaWhen('15 เมษายน', 'all')]).toEqual(['This Thai year’s weekdays (กาลโยค, counted from วันเถลิงศก, 15 April):', 'กาลโยคของปีนี้ (นับจากวันเถลิงศก 15 เมษายน):'])
  })
})
