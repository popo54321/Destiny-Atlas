import { describe, expect, it } from 'vitest'
import { fromDayNumber } from '../../core/lunisolar/index.ts'
import { isoOf } from '../../core/time/index.ts'
import { DAY_LINES, STATIONS, birthStation, kindOf, placeOf, spellOn, stationIndex, stationOn, tieOf } from './sukuyo.ts'

const ymd = (iso: string) => {
  const [year, month, day] = iso.split('-').map(Number)
  return { year, month, day }
}
const s = (k: string) => stationIndex(k)

describe('the station of a date', () => {
  // docs/world-2026/core/japanese.md, "Test cases": each date and its publisher.
  it.each([
    ['1986-10-19', '9/16', '畢'], ['1990-06-15', '5/23', '婁'], ['1990-05-15', '4/21', '危'], ['2000-01-01', '11/25', '心'], ['1995-10-09', 'leap 8/15', '婁'],
    ['2023-04-10', 'leap 2/20', '尾'], ['2011-01-01', '11/27', '箕'], ['2027-02-07', '1/1', '室'], ['2027-04-18', '3/12', '軫'],
  ])('%s is old %s, station %s', (iso, old, station) => {
    const x = birthStation(ymd(iso))
    expect(`${x.lunar.leap ? 'leap ' : ''}${x.lunar.month}/${x.lunar.day}`).toBe(old)
    expect(STATIONS[x.i]).toBe(station)
    expect(x.other).toBeNull()
  })
  it('agrees with the sutra: the full moon of each month is in the station that names it, and the 5th of the 2nd month is 畢', () => {
    const FULL = '翼角氐心箕女室婁昴觜鬼星'
    const seen = new Set<number>()
    for (let n = 20_820; n < 20_820 + 354; n++) {
      const x = stationOn(fromDayNumber(n))
      if (x.lunar.day === 15) {
        expect(STATIONS[x.i]).toBe(FULL[x.lunar.month - 1])
        seen.add(x.lunar.month)
      }
      if (x.lunar.month === 2 && x.lunar.day === 5) expect(STATIONS[x.i]).toBe('畢')
    }
    expect(seen.size).toBe(12)
  })
  it('gives both stations when the month turned within minutes of midnight', () => {
    const x = birthStation(ymd('2012-05-01'))
    expect(x.other).not.toBeNull()
    expect(x.other).not.toBe(x.i)
  })
  it('has 27 stations, each in one of the seven kinds', () => {
    expect(new Set(STATIONS).size).toBe(27)
    for (let i = 0; i < 27; i++) expect(kindOf(i)).toBeTruthy()
    const known = new Set(STATIONS)
    for (const [k, v] of Object.entries(DAY_LINES)) for (const c of (v.good ?? '') + (v.bad ?? '')) expect(known.has(c), `${k} ${c}`).toBe(true)
  })
})

describe('three times nine', () => {
  it('counts as published: 房 is 安 and near to 角, and 角 is 壊 to 房', () => {
    expect(tieOf(s('角'), s('房'))).toEqual({ pair: '安壊', aSees: '安', bSees: '壊', distance: 'near' })
  })
  it('works the example: 参 and 尾 are a far 危成 pair', () => {
    const a = birthStation(ymd('1994-04-15'))
    const b = birthStation(ymd('1988-08-20'))
    expect([STATIONS[a.i], STATIONS[b.i]]).toEqual(['参', '尾'])
    expect(tieOf(a.i, b.i)).toEqual({ pair: '危成', aSees: '危', bSees: '成', distance: 'far' })
  })
  it('pairs up the two sides the same way for all 729 couples', () => {
    const OTHER: Record<string, string> = { 命: '命', 業: '胎', 胎: '業', 栄: '親', 親: '栄', 友: '衰', 衰: '友', 安: '壊', 壊: '安', 危: '成', 成: '危' }
    for (let a = 0; a < 27; a++)
      for (let b = 0; b < 27; b++) {
        const t = tieOf(a, b)
        expect(t.bSees).toBe(OTHER[t.aSees])
        expect(tieOf(b, a).distance).toBe(t.distance)
        expect(tieOf(b, a).pair).toBe(t.pair)
        expect(t.distance === null).toBe(t.pair === '命' || t.pair === '業胎')
      }
  })
  it('finds the day of 22 December 2026: 井, a 栄 day for 参', () => {
    const d = stationOn(ymd('2026-12-22'))
    expect(STATIONS[d.i]).toBe('井')
    expect(placeOf(s('参'), d.i)).toBe('栄')
  })
})

describe('the spells', () => {
  it('are the published ones, 2025 to 2027', () => {
    const out: string[] = []
    let was = ''
    for (let n = 20_089; n < 21_184; n++) {
      const x = spellOn(fromDayNumber(n))
      const k = x ? `${isoOf(fromDayNumber(x.from))} ${isoOf(fromDayNumber(x.to))}` : ''
      if (k && k !== was) out.push(k)
      was = k
    }
    expect(out).toEqual(['2025-07-01 2025-07-24', '2025-08-26 2025-09-21', '2026-06-23 2026-07-19', '2026-12-29 2027-01-07', '2027-01-26 2027-02-06', '2027-02-23 2027-03-21', '2027-04-07 2027-04-18', '2027-09-28 2027-10-24'])
  })
})
