// Good days for two people (ROADMAP J38).
import { describe, expect, it } from 'vitest'
import { computeChart } from '../../chart/engine/chart.ts'
import { BANGKOK } from '../../core/time/index.ts'
import { purposeById } from '../purposes.ts'
import { findDays, type DayResult } from './finder.ts'
import { byPair, fitOf, longest, oneSided, pairDays, rankPairs, sharedHours, type PairDay } from './pair.ts'
import { gdPerson } from './person.ts'
import type { ArtDay, Grade, TimeSlot } from './types.ts'

const day = (iso: string, grade: Grade, score: number, art: Partial<ArtDay> = {}): DayResult => {
  const [year, month, d] = iso.split('-').map(Number)
  return { iso, date: { year, month, day: d }, weekday: 0, arts: [{ art: 'bazi', score, grade, reasons: [], warnings: [], ...art }], agree: 0, against: 0, score, grade }
}
const slot = (from: number, to: number, rating: TimeSlot['rating'] = 'good'): TimeSlot => ({ from: from * 60, to: to * 60, rating, label: '' })

describe('a day read for two', () => {
  it('is only as good as it is for the one it suits less', () => {
    const [d] = pairDays([day('2027-01-01', 'Excellent', 8)], [day('2027-01-01', 'Good', 4)])
    expect(d.grade).toBe('Good')
    expect(d.fit).toBe('both')
    expect(fitOf('Good', 'Fair')).toBe('a')
    expect(fitOf('Avoid', 'Excellent')).toBe('b')
    expect(fitOf('Fair', 'Avoid')).toBe('plain')
    expect(fitOf('Avoid', 'Avoid')).toBe('neither')
  })

  it('never ranks a day one of them should avoid, but says whose day it is', () => {
    const days = pairDays(
      [day('2027-01-01', 'Excellent', 20), day('2027-01-02', 'Good', 3), day('2027-01-03', 'Good', 5)],
      [day('2027-01-01', 'Avoid', -99, { bans: ['clashes with your year'], warnings: ['clashes with your year'] }), day('2027-01-02', 'Good', 3), day('2027-01-03', 'Fair', 1)],
    )
    expect(rankPairs(days).map((d) => d.iso)).toEqual(['2027-01-02', '2027-01-03'])
    expect(oneSided(days).map((d) => [d.iso, d.fit])).toEqual([
      ['2027-01-03', 'a'],
      ['2027-01-01', 'a'],
    ])
    expect(days[0].whyB).toEqual({ art: 'bazi', text: 'clashes with your year' })
  })

  it('names only what is personal, not a rule of the day that holds for both', () => {
    const [d] = pairDays([day('2027-01-01', 'Good', 3, { warnings: ['holy day'] })], [day('2027-01-01', 'Fair', 1, { warnings: ['holy day', 'your unlucky weekday'] })])
    expect(d.whyA).toBeNull()
    expect(d.whyB?.text).toBe('your unlucky weekday')
  })

  it('leaves out a day only one of them can be read for', () => {
    expect(pairDays([day('2027-01-01', 'Good', 3), day('2027-01-02', 'Good', 3)], [day('2027-01-02', 'Good', 3)]).map((d) => d.iso)).toEqual(['2027-01-02'])
  })

  it('puts the day whose weaker side is better first', () => {
    const days = pairDays([day('2027-01-01', 'Good', 9), day('2027-01-02', 'Good', 5)], [day('2027-01-01', 'Good', 3), day('2027-01-02', 'Good', 5)])
    expect([...days].sort(byPair).map((d: PairDay) => d.iso)).toEqual(['2027-01-02', '2027-01-01'])
  })
})

describe('hours good for both', () => {
  it('keeps only the daytime overlap, joining neighbours and dropping slivers', () => {
    const a = [slot(0, 9), slot(9, 11), slot(11, 13, 'poor'), slot(13, 15), slot(20, 24)]
    const b = [slot(8, 10), slot(10, 12), slot(14.75, 17), slot(19, 23)]
    const got = sharedHours(a, b)
    expect(got.map((h) => [h.from / 60, h.to / 60])).toEqual([
      [8, 11],
      [20, 21],
    ])
    expect(longest(got)).toEqual({ from: 480, to: 660 })
    expect(longest([])).toBeUndefined()
  })
})

describe('two real charts', () => {
  const base = { timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, useTrueSolarTime: false, ziHourRule: 'next-day' as const }
  const a = gdPerson(computeChart({ ...base, date: { year: 1991, month: 3, day: 4 }, time: { hour: 8, minute: 0 }, gender: 'male' }), 'A')
  const b = gdPerson(computeChart({ ...base, date: { year: 1993, month: 9, day: 12 }, time: { hour: 15, minute: 0 }, gender: 'female' }), 'B')
  const opts = { purpose: purposeById('wedding')!, from: { year: 2027, month: 1, day: 1 }, days: 90, place: BANGKOK }

  it('gives the same answer whichever of the two comes first', () => {
    for (const art of ['bazi', 'thai', 'vedic'] as const) {
      const A = findDays([art], { ...opts, person: a })
      const B = findDays([art], { ...opts, person: b })
      const one = rankPairs(pairDays(A, B)).map((d) => `${d.iso} ${d.grade}`)
      expect(rankPairs(pairDays(B, A)).map((d) => `${d.iso} ${d.grade}`)).toEqual(one)
      expect(one.length).toBeGreaterThan(0)
      for (const d of pairDays(A, B)) if (d.a.grade === 'Avoid' || d.b.grade === 'Avoid') expect(one.some((x) => x.startsWith(d.iso))).toBe(false)
    }
  })
})
