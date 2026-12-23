// Which day a birth belongs to in Java and in Bali (docs/world-2026/arts/javabali/calculation.md 8, cases 10 and 18 to 25).
import { describe, expect, it } from 'vitest'
import { computeChart } from '../../chart/engine/chart.ts'
import { isoOf } from '../../core/time/index.ts'
import { daysOf } from './birth.ts'
import { dayName } from './calendarWords.ts'

type Place = [zone: string, lat?: number, lon?: number]
const YOGYA: Place = ['Asia/Jakarta', -7.8, 110.37]
const DENPASAR: Place = ['Asia/Makassar', -8.65, 115.22]
const BANGKOK: Place = ['Asia/Bangkok', 13.75, 100.5]
const REYKJAVIK: Place = ['Atlantic/Reykjavik', 64.15, -21.94]
const TROMSO: Place = ['Europe/Oslo', 69.65, 18.96]

function born(iso: string, clock: string | null, [timeZone, latitude, longitude]: Place, sun = false) {
  const [year, month, day] = iso.split('-').map(Number)
  const [hour, minute] = clock?.split(':').map(Number) ?? []
  return daysOf(computeChart({ date: { year, month, day }, time: clock ? { hour, minute } : null, timeZone, latitude, longitude, gender: 'female', useTrueSolarTime: sun, ziHourRule: 'next-day' }))!
}
const said = (...a: Parameters<typeof born>) => {
  const x = born(...a)
  return `${dayName(x.java.day, 'java', 'en')}, ${dayName(x.bali.day, 'bali', 'en')}`
}

describe('the day of a birth', () => {
  it.each<[string, string, Place, string]>([
    ['2026-01-08', '17:40', YOGYA, 'Thursday Kliwon, Thursday Kliwon'],
    ['2026-01-08', '18:12', YOGYA, 'Friday Legi, Thursday Kliwon'],
    ['2026-01-09', '03:00', YOGYA, 'Friday Legi, Thursday Kliwon'],
    ['2026-06-17', '06:20', DENPASAR, 'Wednesday Kliwon, Tuesday Wage'],
    ['2026-06-17', '06:40', DENPASAR, 'Wednesday Kliwon, Wednesday Kliwon'],
    ['1990-05-10', '05:30', BANGKOK, 'Thursday Pon, Wednesday Paing'],
    ['1990-05-10', '12:00', BANGKOK, 'Thursday Pon, Thursday Pon'],
    ['1990-05-10', '19:00', BANGKOK, 'Friday Wage, Thursday Pon'],
    ['1999-12-31', '23:30', BANGKOK, 'Saturday Legi, Friday Kliwon'],
  ])('%s at %s', (iso, clock, place, want) => {
    expect(said(iso, clock, place)).toBe(want)
    // Bazi's sun time never moves it.
    expect(said(iso, clock, place, true)).toBe(want)
  })

  it('names both days within ten minutes of the change, and only there', () => {
    // Sunset 18:01 in Yogyakarta on 8 January 2026.
    const at = (clock: string) => born('2026-01-08', clock, YOGYA).java
    expect(at('17:55')).toMatchObject({ moved: null, other: { why: 'near' } })
    expect(isoOf(at('17:55').other!.day)).toBe('2026-01-09')
    expect(at('18:05')).toMatchObject({ moved: 'sunset', other: { why: 'near' } })
    expect(isoOf(at('18:05').other!.day)).toBe('2026-01-08')
    expect([at('17:45').other, at('18:20').other, at('12:00').other]).toEqual([undefined, undefined, undefined])
  })
  it('gives the other possible day when the time isn’t known', () => {
    const x = born('1990-05-10', null, BANGKOK)
    expect([isoOf(x.java.day), isoOf(x.java.other!.day), isoOf(x.bali.day), isoOf(x.bali.other!.day)]).toEqual(['1990-05-10', '1990-05-11', '1990-05-10', '1990-05-09'])
    expect([x.java.moved, x.bali.moved, x.java.other!.why]).toEqual([null, null, 'noTime'])
  })
  it('keeps to the sun where it sets after midnight, and to 18:00 and 06:00 where it doesn’t set or there is no place', () => {
    // The sun of 20 June sets at 00:03 on the 21st.
    expect(isoOf(born('2026-06-21', '00:01', REYKJAVIK).java.day)).toBe('2026-06-20')
    expect(isoOf(born('2026-06-21', '00:30', REYKJAVIK).java.day)).toBe('2026-06-21')
    const x = born('2026-06-21', '18:30', TROMSO)
    expect([isoOf(x.java.day), x.java.byClock, isoOf(x.bali.day)]).toEqual(['2026-06-22', true, '2026-06-21'])
    const y = born('2026-01-09', '05:00', ['Asia/Bangkok'])
    expect([isoOf(y.java.day), isoOf(y.bali.day), y.bali.byClock]).toEqual(['2026-01-09', '2026-01-08', true])
  })
  it('gives about half of all births two different days', () => {
    let two = 0
    for (let k = 0; k < 365; k++) {
      const minute = (k * 389) % 1440
      const date = new Date(Date.UTC(1990, 0, 1 + k)).toISOString().slice(0, 10)
      const x = born(date, `${Math.floor(minute / 60)}:${minute % 60}`, BANGKOK)
      if (isoOf(x.java.day) !== isoOf(x.bali.day)) two++
    }
    expect(two / 365).toBeGreaterThan(0.44)
    expect(two / 365).toBeLessThan(0.54)
  })
  it('covers births from 1800 to 2199', () => {
    const at = (year: number) => daysOf(computeChart({ date: { year, month: 5, day: 1 }, time: null, timeZone: 'Asia/Bangkok', gender: 'female', useTrueSolarTime: false, ziHourRule: 'next-day' }))
    expect([!!at(1801), !!at(2198)]).toEqual([true, true])
  })
})
