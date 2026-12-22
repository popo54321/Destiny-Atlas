import { describe, expect, it } from 'vitest'
import { addDays, type YMD } from '../../core/time/date.ts'
import { HAWAIIAN_NIGHTS, hawaiianNight, prayerNight } from './hawaii.ts'

const ymd = (iso: string): YMD => {
  const [year, month, day] = iso.split('-').map(Number)
  return { year, month, day }
}
const on = (iso: string) => hawaiianNight(ymd(iso)).n

// The first nights printed in the Council's Hawaiʻi lunar calendars for 2023, 2024 and 2026.
const STARTS =
  '2023-01-22 2023-02-20 2023-03-22 2023-04-20 2023-05-20 2023-06-18 2023-07-18 2023-08-17 2023-09-15 2023-10-15 2023-11-14 2023-12-13 2024-01-12 2024-02-10 2024-03-10 2024-04-09 2024-05-08 2024-06-07 2024-07-06 2024-08-05 2024-09-04 2024-10-03 2024-11-02 2024-12-02 2024-12-31 2026-01-19 2026-02-18 2026-03-19 2026-04-18 2026-05-17 2026-06-15 2026-07-14 2026-08-13 2026-09-12 2026-10-11 2026-11-10 2026-12-10 2027-01-08'.split(' ')

describe('the nights of the moon in Hawaiʻi', () => {
  it('begins the month with the printed calendars, but for two that it begins a day late', () => {
    const off = STARTS.filter((s) => on(s) !== 1)
    expect(off).toEqual(['2024-10-03', '2026-10-11'])
    for (const s of off) expect(hawaiianNight(addDays(ymd(s), 1)).n).toBe(1)
  })
  it('puts Hoku on 24 February 2024, as the 2024 calendar does', () => {
    expect(HAWAIIAN_NIGHTS[on('2024-02-24') - 1].name).toBe('Hoku')
  })
  it('leaves out Mauli in a month of 29 nights and keeps Muku last', () => {
    // 10 February to 9 March 2024 has 29 nights; 10 March to 8 April has 30.
    expect([on('2024-03-08'), on('2024-03-09'), on('2024-03-10')]).toEqual([28, 30, 1])
    expect([on('2024-04-07'), on('2024-04-08')]).toEqual([29, 30])
    expect(hawaiianNight(ymd('2024-03-09')).edge).toBe(true)
    expect(hawaiianNight(ymd('2024-03-05')).edge).toBe(false)
  })
  it('has thirty nights and Malo’s nights of prayer', () => {
    expect(HAWAIIAN_NIGHTS).toHaveLength(30)
    expect(HAWAIIAN_NIGHTS.map((_, i) => prayerNight(i + 1)?.en ?? '').join()).toMatch(/^Kū,Kū,Kū,,+Kanaloa,Kanaloa,,,Kāne,Kāne,,$/)
  })
})
