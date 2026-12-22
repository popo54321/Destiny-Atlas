// The Indian special days (ROADMAP J95), against the dates Prokerala prints for Ujjain (opened 22 December 2026).
import { describe, expect, it } from 'vitest'
import { findDays } from '../../calendar/gooddays/finder.ts'
import { purposeById } from '../../calendar/purposes.ts'
import { BANGKOK, panchangMonth, type Place } from './panchang.ts'
import { specialFor, specialRuns, type SpecialKind } from './specialDays.ts'

const UJJAIN: Place = { name: 'Ujjain', latitude: 23.1793, longitude: 75.7849, timeZone: 'Asia/Kolkata' }
const ist = (s: string) => Date.parse(`${s}:00+05:30`)
/** Every run of some kinds in a month there. */
const runs = (year: number, month: number, kinds: SpecialKind[]) =>
  panchangMonth(year, month, UJJAIN).flatMap((d) => specialRuns(d).filter((r) => [r.kind, ...r.also].some((k) => kinds.includes(k))))
/** Prokerala's sunrise counts the Sun's centre, so an end at sunrise can differ by five minutes. */
const same = (got: { from: number; to: number }[], want: [string, string][]) => {
  expect(got.map((r) => new Date(r.from).toISOString()).length).toBe(want.length)
  got.forEach((r, i) => {
    expect(Math.abs(r.from - ist(want[i][0])), want[i][0]).toBeLessThan(6 * 60_000)
    expect(Math.abs(r.to - ist(want[i][1])), want[i][1]).toBeLessThan(6 * 60_000)
  })
}

describe('special days', () => {
  it('finds the Sarvartha Siddhi and Amrita Siddhi times of December 2026', () => {
    same(runs(2026, 12, ['sarvartha']), [
      ['2026-12-05T11:48', '2026-12-06T06:58'],
      ['2026-12-07T15:48', '2026-12-08T06:59'],
      // Printed under 12 December, the Indian day it falls in, as the 1:47 of the 25th is under the 24th.
      ['2026-12-13T06:12', '2026-12-13T07:03'],
      ['2026-12-14T07:03', '2026-12-14T09:12'],
      ['2026-12-18T16:10', '2026-12-19T07:06'],
      ['2026-12-20T07:07', '2026-12-20T14:55'],
      ['2026-12-22T07:08', '2026-12-22T10:45'],
      ['2026-12-23T07:08', '2026-12-23T07:56'],
      ['2026-12-23T07:56', '2026-12-24T04:53'],
      ['2026-12-25T01:47', '2026-12-25T07:09'],
      ['2026-12-25T07:09', '2026-12-25T22:50'],
      ['2026-12-30T15:36', '2026-12-31T07:11'],
    ])
    same(runs(2026, 12, ['amrita']), [['2026-12-18T16:10', '2026-12-19T07:06']])
  })
  it('finds the twofold and threefold times', () => {
    same(runs(2026, 1, ['twofold']), [['2026-01-20T13:06', '2026-01-21T02:43']])
    same(runs(2026, 8, ['twofold']), [['2026-08-09T11:05', '2026-08-09T14:43']])
    same(runs(2026, 12, ['twofold']), [['2026-12-05T06:57', '2026-12-05T11:48']])
    same(runs(2026, 6, ['threefold']), [['2026-06-16T16:12', '2026-06-17T00:52'], ['2026-06-21T09:31', '2026-06-21T15:21']])
    same(runs(2026, 10, ['threefold']), [['2026-10-27T15:39', '2026-10-28T04:07'], ['2026-10-31T16:57', '2026-11-01T05:39']])
    same(runs(2026, 12, ['threefold']), [['2026-12-29T15:43', '2026-12-30T07:11']])
  })
  it('finds the gold days of 2027', () => {
    const pushya = (kind: SpecialKind) => Array.from({ length: 12 }, (_, m) => panchangMonth(2027, m + 1, UJJAIN)).flat().filter((d) => specialRuns(d).some((r) => r.kind === kind)).map((d) => d.iso)
    // The dates AstroMedha gives from Drik Panchang; an early morning belongs to the Indian day before it.
    expect(pushya('guruPushya')).toEqual(['2027-02-18', '2027-03-18', '2027-04-15', '2027-11-18', '2027-12-16'])
    expect(pushya('raviPushya')).toEqual(['2027-08-01', '2027-08-29', '2027-09-26'])
  })
  it('keeps the exceptions', () => {
    const run = (kind: SpecialKind) => ({ kind, also: [], from: 0, to: 1 })
    expect(specialFor(run('sarvartha'), 2, 'car', 'property', true)).toBe(0)
    expect(specialFor(run('amrita'), 2, 'housewarming', 'move', true)).toBe(0)
    expect(specialFor(run('amrita'), 6, 'flight', 'travel', true)).toBe(0)
    expect(specialFor(run('guruPushya'), 4, 'wedding', 'wedding', true)).toBe(0)
    expect(specialFor(run('threefold'), 0, 'gold', 'money', true)).toBe(1)
    expect(specialFor(run('threefold'), 0, 'loan', 'contract', true)).toBe(-1)
    expect(specialFor(run('twofold'), 0, 'any', 'any', true)).toBe(0)
  })
  it('lifts a gold day by its own hours, and never a house-warming out of its closed season', () => {
    const read = (purpose: string, month: number, day: number) => findDays(['vedic'], { purpose: purposeById(purpose)!, from: { year: 2027, month, day }, days: 1, person: null, place: BANGKOK, daytimeOnly: true })[0].arts[0]
    const gold = read('gold', 3, 18)
    expect(gold.reasons.join()).toContain('Guru Pushya')
    expect(['Good', 'Excellent']).toContain(gold.grade)
    for (let day = 1; day <= 30; day++) expect(['Fair', 'Avoid'], `${day}`).toContain(read('housewarming', 9, day).grade)
  })
})
