import { describe, expect, it } from 'vitest'
import { computeChart } from '../../chart/engine/chart.ts'
import { isoOf } from '../../core/time/index.ts'
import { SMALL_ARTS, smallArtsBeside } from './registry.ts'
import { MONGOLIAN_SEATS, mongolianYear } from './mongolianSeat.ts'

const chart = (year: number, month: number, day: number) => computeChart({ date: { year, month, day }, time: { hour: 12, minute: 0 }, timeZone: 'Asia/Bangkok', gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' })
const NOW = new Date(2026, 11, 22, 9)

describe('the Mongolian seat', () => {
  it('matches the age GoGo.mn publishes: born 1912, 115, Iron on both counts', () => {
    expect(mongolianYear(chart(1912, 6, 1), NOW)).toMatchObject({ age: 115, seat: { man: 'iron', woman: 'iron' } })
  })
  it('turns at Tsagaan Sar, by Mongolia’s calendar and not Tibet’s', () => {
    // 15 February 1984: after the Mongolian New Year, before the Tibetan one.
    const y = mongolianYear(chart(1984, 2, 15), NOW)!
    expect([y.age, y.tibetanDiffers]).toEqual([43, true])
    expect([isoOf(y.from), isoOf(y.to)]).toEqual(['2026-02-18', '2027-02-06'])
    expect(mongolianYear(chart(1990, 6, 1), NOW)!.tibetanDiffers).toBe(false)
    expect(mongolianYear(chart(1899, 6, 1), NOW)).toBeNull()
  })
  it('says one thing for six of the eight seats, and nothing of luck', () => {
    expect(Object.values(MONGOLIAN_SEATS).filter((s) => s.shared)).toHaveLength(6)
  })
  it('stands on Year ahead beside the Tibetan art', () => {
    expect(smallArtsBeside('year', ['tibetan'], false).map((a) => a.id)).toEqual(['mongolian-seat'])
    expect(smallArtsBeside('birth', ['tibetan'], false)).toEqual([])
    expect(SMALL_ARTS.at(-1)!.id).toBe('mongolian-seat')
  })
})
