import { describe, expect, it } from 'vitest'
import { ZORO_DAYS, zoroDay, type ZoroCalendar } from './zoroastrian.ts'

const on = (iso: string, c: ZoroCalendar) => {
  const [year, month, day] = iso.split('-').map(Number)
  const z = zoroDay({ year, month, day }, c)
  return [z.day, z.month]
}

describe('the Zoroastrian days', () => {
  it('gives the published Fasli dates', () => {
    // Avesta.org's tables for 2024 and 2025, and its yearly page.
    expect(on('2024-01-01', 'fasli')).toEqual([17, 10])
    expect(on('2024-02-29', 'fasli')).toEqual([16, 12])
    expect(on('2024-03-14', 'fasli')).toEqual([30, 12])
    expect(on('2024-03-15', 'fasli')).toEqual([1, 0])
    expect(on('2024-03-20', 'fasli')).toEqual([6, 0]) // the leap day
    expect(on('2024-03-21', 'fasli')).toEqual([1, 1])
    expect(on('2025-01-01', 'fasli')).toEqual([17, 10])
    expect(on('2015-03-26', 'fasli')).toEqual([6, 1])
    expect(on('2026-12-22', 'fasli')).toEqual([7, 10])
  })
  it('gives the published Shahanshahi dates', () => {
    expect(on('2020-06-03', 'shahanshahi')).toEqual([22, 10])
    expect(on('2023-05-13', 'shahanshahi')).toEqual([1, 10])
    expect(on('2024-04-20', 'shahanshahi')).toEqual([9, 9])
    expect(on('2025-04-19', 'shahanshahi')).toEqual([8, 9])
    expect(on('1995-08-23', 'shahanshahi')).toEqual([1, 1])
  })
  it('keeps Qadimi thirty days ahead', () => {
    expect(on('2021-07-17', 'qadimi')).toEqual([1, 1])
    expect(on('2020-06-03', 'qadimi')).toEqual([22, 11])
  })
  it('names thirty days, four of them after the Creator, and says nothing unkind', () => {
    expect(ZORO_DAYS).toHaveLength(30)
    expect(ZORO_DAYS.flatMap((d, i) => (d.stands.en.includes('Creator') ? [i + 1] : []))).toEqual([1, 8, 15, 23])
    expect(JSON.stringify(ZORO_DAYS)).not.toMatch(/unlucky|guardian|medicine|wine|born/i)
  })
})
