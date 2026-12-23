// The Tibetan calendar against published dates (docs/world-2026/arts/tibetan/calculation.md, sections 12 and 16).
import { describe, expect, it } from 'vitest'
import { addDays, isoOf, type YMD } from '../time/date.ts'
import { fullMoon, monthStart, newYear, tibetanDate, tibetanDay, yearFromMonth11, yearOn } from './calendar.ts'

const d = (iso: string): YMD => {
  const [year, month, day] = iso.split('-').map(Number)
  return { year, month, day }
}
const mmdd = (x: YMD) => isoOf(x).slice(5).replace('-', '')

// Losar by the Phugpa calendar, 1900 to 2049: Janson's table 1 (1927 to 2046) and Henning's calendars.
const LOSAR = `0302 0220 0209 0228 0217 0205 0224 0213 0303 0221 0210 0301 0219 0207 0225 0215 0204 0222 0212 0303
0220 0208 0227 0216 0205 0223 0213 0304 0222 0210 0301 0218 0207 0225 0214 0204 0223 0212 0303 0220
0209 0226 0216 0205 0224 0213 0304 0221 0210 0228 0217 0207 0226 0214 0204 0223 0212 0302 0219 0208
0227 0216 0205 0224 0214 0304 0221 0210 0229 0217 0207 0226 0215 0305 0222 0211 0301 0219 0208 0227
0217 0205 0224 0213 0303 0220 0209 0228 0218 0207 0226 0215 0305 0222 0211 0302 0219 0208 0227 0217
0206 0224 0213 0303 0221 0209 0228 0218 0207 0225 0214 0305 0222 0211 0302 0219 0209 0227 0216 0205
0224 0212 0303 0221 0210 0228 0218 0207 0226 0214 0305 0222 0212 0302 0219 0209 0227 0215 0306 0223
0213 0303 0221 0210 0229 0217 0206 0225 0214 0304`.split(/\s+/)
// The first of the 11th month that opens each of those years by the astrologers' rule; 12xx is the December before.
const ELEVENTH = `1203 1222 1211 1230 1219 1207 1227 1216 1206 1224 1213 0101 1221 1209 1228 1217 1207 1225 1215 0103
1223 1211 1230 1219 1208 1227 1216 1206 1224 1212 1231 1220 1210 1228 1218 1207 1226 1214 0102 1222
1211 1229 1219 1208 1228 1216 1205 1224 1213 1231 1220 1210 1229 1217 1207 1226 1215 0101 1222 1211
1230 1219 1208 1227 1216 1204 1223 1212 1231 1220 1210 1229 1218 1206 1225 1214 0102 1221 1211 1230
1220 1208 1227 1216 0104 1223 1212 0101 1221 1210 1228 1217 1206 1224 1214 0102 1222 1211 1230 1219
1208 1226 1215 0103 1224 1212 0101 1221 1210 1228 1217 1206 1225 1214 0102 1222 1212 1230 1219 1208
1227 1215 0103 1224 1213 1231 1220 1209 1228 1216 1206 1225 1215 0102 1222 1211 1230 1218 1207 1226
1216 0103 1224 1213 0101 1220 1209 1228 1217 0104`.split(/\s+/)

describe('the Tibetan year', () => {
  it('begins on the published day in every year from 1900 to 2049', () => {
    expect(LOSAR).toHaveLength(150)
    expect(LOSAR.map((_, i) => mmdd(newYear(1900 + i)))).toEqual(LOSAR)
  })
  it('begins its 11th month on the published day', () => {
    expect(ELEVENTH).toHaveLength(150)
    expect(ELEVENTH.map((_, i) => mmdd(monthStart(1899 + i, 11)))).toEqual(ELEVENTH)
  })
  it('differs from the Tsurphu and Mongolian calendars as Janson’s table 9 says', () => {
    const three = (y: number) => (['phugpa', 'tsurphu', 'mongolian'] as const).map((c) => isoOf(newYear(y, c)))
    expect(three(2025)).toEqual(['2025-02-28', '2025-03-01', '2025-03-01'])
    expect(three(2022)).toEqual(['2022-03-03', '2022-02-02', '2022-02-02'])
    expect(three(2026)).toEqual(['2026-02-18', '2026-02-18', '2026-02-18'])
    expect(three(2027)).toEqual(['2027-02-07', '2027-02-07', '2027-02-07'])
  })
  it('gives a day its year, by New Year and by the 11th month', () => {
    expect(['1978-02-07', '1978-02-08', '1990-01-15', '2026-12-22'].map((x) => yearOn(d(x)))).toEqual([1977, 1978, 1989, 2026])
    // Published: the Fire Ox year of 1997 begins on 11 December 1996 for the astrologers.
    expect(['1996-12-10', '1996-12-11', '1990-01-15', '2026-12-22', '1984-01-03', '1984-01-04'].map((x) => yearFromMonth11(d(x)))).toEqual([1996, 1997, 1990, 2027, 1983, 1984])
    expect([yearOn(d('1984-02-15')), yearOn(d('1984-02-15'), 'tsurphu')]).toEqual([1983, 1984])
  })
  it('starts a day at 5 in the morning, and takes a date with no time as it is', () => {
    const born = (time: { hour: number } | null) => yearOn(tibetanDate(d('2025-02-28'), time))
    expect([born({ hour: 4 }), born({ hour: 5 }), born(null)]).toEqual([2024, 2025, 2025])
  })
})

describe('Tibetan days', () => {
  // date | month (L for the first of a doubled one) | day | twice | next number skipped | Moon place
  it.each([
    ['2000-02-06', 'L1', 1, null, false, 21],
    ['2012-02-26', '1', 5, 1, false, 26],
    ['2012-02-27', '1', 5, 2, false, 0],
    ['2025-11-19', '9', 29, 2, false, 14],
    ['2026-02-11', '12', 25, 1, false, 15],
    ['2026-02-12', '12', 25, 2, false, 16],
    ['2026-02-18', '1', 1, null, false, 22],
    ['2026-02-23', '1', 6, null, true, 0],
    ['2026-02-24', '1', 8, null, false, 1],
    ['2026-03-03', '1', 15, null, false, 9],
  ] as const)('%s, as Henning, Janson and Rabten print it', (iso, month, day, twice, skipsNext, place) => {
    const t = tibetanDay(d(iso))
    expect([`${t.leapMonth ? 'L' : ''}${t.month}`, t.day, t.twice, t.skipsNext, t.place]).toEqual([month, day, twice, skipsNext, place])
  })
  it('keeps the Moon on the right side of a boundary', () => expect(tibetanDay(d('2027-10-08')).place).toBe(19))
  it('knows the day’s animal', () => expect([tibetanDay(d('2026-02-18')).animal, tibetanDay(d('2026-03-03')).animal]).toEqual([11, 0]))
  it('runs on without a break from 1900 to 2049, with the doubled and skipped numbers it says', () => {
    let last = tibetanDay(d('1899-12-31'))
    let twice = 0
    let skipped = 0
    for (let x = d('1900-01-01'); x.year < 2050; x = addDays(x, 1)) {
      const t = tibetanDay(x)
      const step = last.twice === 1 ? 0 : last.skipsNext ? 2 : 1
      if (t.day !== ((last.day + step - 1) % 30) + 1 || (last.twice === 1) !== (t.twice === 2)) throw new Error(`${isoOf(x)}: ${JSON.stringify(last)} then ${JSON.stringify(t)}`)
      if (t.twice === 1) twice++
      if (t.skipsNext) skipped++
      last = t
    }
    // Henning's lists skip 2,107 numbers from 1899 to 2049.
    expect(skipped).toBeGreaterThan(2080)
    expect(skipped).toBeLessThanOrEqual(2107)
    expect(twice / 150).toBeCloseTo(8.6, 0)
  })
  it('puts the 15th on the full moon day', () => {
    for (let y = 1950; y < 2049; y++) {
      const t = tibetanDay(fullMoon(y, 4))
      expect([t.year, t.month]).toEqual([y, 4])
      expect([15, 16]).toContain(t.day)
    }
    expect(isoOf(fullMoon(2027, 4))).toBe('2027-06-18')
  })
})
