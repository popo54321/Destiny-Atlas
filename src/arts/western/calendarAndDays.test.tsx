// The Western calendar's years and planetary hours, and Good days without a birth time.
import { WESTERN_CAL } from './plainCalendar.ts'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { renderToString } from 'react-dom/server'
import { findDays } from '../../calendar/gooddays/finder.ts'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import { sunDay } from '../../calendar/gooddays/sun.ts'
import { purposeById } from '../../calendar/purposes.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import { BANGKOK, fmtTime, type Place } from '../../core/time/index.ts'
import { DayDetail as VedicDetail } from '../vedic/DayDetail.tsx'
import { panchangMonth } from '../vedic/panchang.ts'
import { WesternDayDetail } from './WesternCalendar.tsx'
import { westernFromChart } from './western.ts'
import { westernMonth } from './westernDays.ts'

const store = new Map<string, string>()
beforeEach(() => void vi.stubGlobal('localStorage', { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) }))
afterEach(() => {
  store.clear()
  vi.unstubAllGlobals()
})
const text = (html: string) => html.replace(/<!-- -->/g, '').replace(/<[^>]+>/g, '')
const NEW_YORK: Place = { name: 'New York', latitude: 40.71, longitude: -74.01, timeZone: 'America/New_York' }
const born = (time: { hour: number; minute: number } | null) => computeChart({ date: { year: 1990, month: 5, day: 10 }, time, ...NEW_YORK, gender: 'female', useTrueSolarTime: false, ziHourRule: 'next-day' })
const day = westernMonth(2026, 12)[9]
const at = (place: Place | null) => text(renderToString(<WesternDayDetail d={day} me={place && { name: 'Ann', natal: westernFromChart(born({ hour: 9, minute: 0 })), birthPlace: place }} lang="en" />))

describe('the year setting', () => {
  it('holds in the day headings and the retrogrades of the Western and Indian calendars', () => {
    store.set('bazi.years.v1', 'be')
    expect(at(null)).toContain('10 December 2569')
    expect(WESTERN_CAL.en.retrogradesIn(2026)).toBe('Retrograde periods in 2569')
    expect(text(renderToString(<VedicDetail d={panchangMonth(2026, 12, BANGKOK)[9]} place={BANGKOK} me={null} lang="en" />))).toContain('10 December 2569')
  })
})

describe('planetary hours', () => {
  const first = (place: Place) => fmtTime(sunDay({ year: 2026, month: 12, day: 10 }, place).sunrise, place.timeZone)
  it('are the birth place’s, on that place’s own clock', () => {
    expect(first(NEW_YORK)).toMatch(/^07:0/)
    expect(at(NEW_YORK)).toContain(`${first(NEW_YORK)}–`)
    expect(at(NEW_YORK)).toContain('Worked out for your birth place, in local time there.')
  })
  it('are Bangkok’s for nobody', () => {
    expect(at(null)).toContain(`${first(BANGKOK)}–`)
    expect(at(null)).toContain('Worked out for Bangkok')
  })
  it('are left out where the Sun doesn’t rise', () => expect(at({ name: 'Tromsø', latitude: 69.65, longitude: 18.96, timeZone: 'Europe/Oslo' })).not.toContain('Worked out for'))
})

describe('Good days without a birth time', () => {
  const said = (time: { hour: number; minute: number } | null) =>
    findDays(['western'], { purpose: purposeById('any')!, from: { year: 2027, month: 1, day: 1 }, days: 31, person: gdPerson(born(time)), place: BANGKOK }).filter((d) => /natal Moon/.test([...d.arts[0].reasons, ...d.arts[0].warnings].join())).length
  it('scores no link to the natal Moon, which can’t be known', () => expect([said(null), said({ hour: 9, minute: 0 }) > 10]).toEqual([0, true]))
})
