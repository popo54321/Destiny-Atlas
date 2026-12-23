// Mahabote's sums against published answers (docs/world-2026/arts/mahabote/calculation.md section 9 and sources.md).
import { describe, expect, it } from 'vitest'
import { computeChart } from '../../chart/engine/chart.ts'
import { addDays, isoOf, type YMD } from '../../core/time/index.ts'
import { HOUSES, chartOf, dayMark, houseOf, mahaboteOf, nagaTail, pairOf, remainderOf, weddingMonth, type House } from './mahabote.ts'

const ymd = (iso: string): YMD => {
  const [year, month, day] = iso.split('-').map(Number)
  return { year, month, day }
}
const BANGKOK = { timeZone: 'Asia/Bangkok', latitude: 13.75, longitude: 100.5 }
const born = (iso: string, at?: string, place: { timeZone: string; latitude: number; longitude: number } = BANGKOK) => {
  const [hour, minute] = at ? at.split(':').map(Number) : []
  return mahaboteOf(computeChart({ date: ymd(iso), time: at ? { hour, minute } : null, ...place, gender: 'female', useTrueSolarTime: false, ziHourRule: 'next-day' }))!
}

describe('the seven houses', () => {
  // As printed by sharingknowledges.com, Nyein Aye Lu and Saya Wayda.
  const TABLE: Record<number, string> = {
    1: 'binga puti thike marana adipati yaza ahtun',
    2: 'ahtun binga puti thike marana adipati yaza',
    3: 'yaza ahtun binga puti thike marana adipati',
    4: 'adipati yaza ahtun binga puti thike marana',
    5: 'marana adipati yaza ahtun binga puti thike',
    6: 'thike marana adipati yaza ahtun binga puti',
    7: 'puti thike marana adipati yaza ahtun binga',
  }
  it('gives all 49 answers of the printed table, and of the short sum', () => {
    const SHORT: House[] = ['binga', 'ahtun', 'yaza', 'adipati', 'marana', 'thike', 'puti']
    for (let my = 1330; my < 1337; my++) {
      const row = Array.from({ length: 7 }, (_, w) => houseOf(my, w))
      expect(row.join(' ')).toBe(TABLE[remainderOf(my)])
      row.forEach((h, w) => expect(h).toBe(SHORT[(my - ((w + 1) % 7) + 7) % 7]))
      expect(Object.keys(chartOf(my))).toEqual([...HOUSES])
    }
  })
  it.each([
    [1342, 1, 'adipati'],
    [1275, 5, 'yaza'],
    [1350, 0, 'thike'],
    [1350, 1, 'marana'],
  ] as const)('year %i, weekday %i: %s, as published', (my, w, house) => expect(houseOf(my, w)).toBe(house))
  it('reads published births', () => {
    const of = (iso: string) => {
      const m = born(iso)
      return `${m.year} ${remainderOf(m.year)} ${m.house}`
    }
    expect(of('1909-01-22')).toBe('1270 3 marana') // U Thant, by Dr Tin Bo Bo
    expect(of('1977-08-03')).toBe('1339 2 thike')
    expect(of('1997-01-01')).toBe('1358 7 adipati')
    const c = chartOf(1346) // De Looff, 20 February 1985: Moon, Jupiter, Sun, Mercury, Saturn, Mars, Venus
    expect(HOUSES.map((h) => c[h])).toEqual([1, 4, 0, 3, 6, 2, 5])
  })
  it('reads a published chart of the running year', () => {
    // Dr Tin Bo Bo, 28 February 2010: remainder 6, Tuesday in Adipati, Sunday in Thike, Thursday in Ahtun.
    const { year } = born('2010-02-28')
    expect([remainderOf(year), houseOf(year, 2), houseOf(year, 0), houseOf(year, 4)]).toEqual([6, 'adipati', 'thike', 'ahtun'])
  })
})

describe('births on an edge', () => {
  const say = (m: ReturnType<typeof born>) => [m.year, m.house, ...m.others.map((o) => `${o.why} ${o.house}`)].join(' ')
  const NEW_YORK = { timeZone: 'America/New_York', latitude: 40.7, longitude: -74 }
  const AUCKLAND = { timeZone: 'Pacific/Auckland', latitude: -36.85, longitude: 174.76 }
  it.each([
    ['1990-04-16', '08:00', BANGKOK, '1351 thike'],
    ['1990-04-16', '10:00', BANGKOK, '1351 thike festival puti'],
    ['1990-04-16', undefined, BANGKOK, '1351 thike festival puti'],
    ['1990-04-17', '00:05', BANGKOK, '1352 thike'],
    ['1990-04-16', '23:30', NEW_YORK, '1351 thike festival puti'],
    ['2000-04-16', '00:10', BANGKOK, '1362 adipati'],
    ['2035-04-17', '12:00', BANGKOK, '1396 binga festival ahtun'],
    ['1995-07-06', '03:00', BANGKOK, '1357 ahtun sunrise yaza'],
    ['1900-01-01', undefined, BANGKOK, '1261 puti'],
    ['2100-12-31', undefined, BANGKOK, '1462 binga'],
  ] as const)('%s %s', (iso, at, place, want) => expect(say(born(iso, at, place))).toBe(want))
  it.each([
    ['New York', NEW_YORK, '05:20', '05:30'], // sunrise 05:25
    ['London', { timeZone: 'Europe/London', latitude: 51.5, longitude: -0.13 }, '04:35', '04:55'], // 04:43
    ['Auckland', AUCKLAND, '07:20', '07:40'], // 07:30
    ['Bangkok', BANGKOK, '05:45', '05:55'], // 05:51
  ])('asks for the sun at the birthplace, in its own time: %s', (_, place, before, after) => {
    const early = (at: string) => born('1990-06-14', at, place).others.map((o) => o.why)
    expect([early(before), early(after), early('09:00'), early('15:00')]).toEqual([['sunrise'], [], [], []])
  })
  it('counts the new year in Auckland before the moment it turned in Burma', () => {
    expect(say(born('2019-04-17', '01:00', AUCKLAND))).toMatch(/^1381 thike festival marana/)
  })
  it('splits Wednesday at noon and keeps its house', () => {
    const wed = (at?: string) => born('1995-07-05', at)
    expect([wed('11:59').days, wed('12:00').days, wed().days]).toEqual([[3], [4], [3, 4]])
    expect([wed('11:59').house, wed('12:00').house, wed().house]).toEqual(['yaza', 'yaza', 'yaza'])
  })
  it('gives nothing outside 1900 to 2100', () => expect(born('1899-12-31')).toBeNull())
})

describe('days', () => {
  it.each([
    ['2026-08-05', 'untilNoon'], // Second Waso, a Wednesday
    ['2023-06-18', 'good'], // First Waso counts as Waso
    ['2023-06-17', null],
    ['2026-12-22', null],
  ] as const)('%s: %s', (iso, want) => expect(dayMark(ymd(iso))).toBe(want))
  it('marks half of all days, as worked out for the design', () => {
    const n = { good: 0, slow: 0, untilNoon: 0, afterNoon: 0, none: 0 }
    for (let d = ymd('2026-01-01'); d.year < 2036; d = addDays(d, 1)) n[dayMark(d) ?? 'none']++
    const total = Object.values(n).reduce((a, b) => a + b)
    expect(Object.fromEntries(Object.entries(n).map(([k, v]) => [k, Math.round((100 * v) / total)]))).toEqual({ good: 21, slow: 25, untilNoon: 3, afterNoon: 1, none: 50 })
  })
  it('holds a day two sources don’t share back: no good day in Tazaungmon, no Thursday in Nayon', () => {
    for (let d = ymd('2027-10-31'); isoOf(d) <= '2027-11-28'; d = addDays(d, 1)) expect(['good', 'untilNoon']).not.toContain(dayMark(d))
    expect(dayMark(ymd('2027-06-10'))).toBeNull()
  })
  it('gives nothing outside its years', () => expect(dayMark(ymd('2101-01-01'))).toBeNull())
  it('knows the wedding months and the seasons of the Naga', () => {
    expect(['2027-05-10', '2027-08-10', '2027-10-10', '2027-10-20', '2027-12-10'].map((x) => weddingMonth(ymd(x)))).toEqual(['good', 'lent', 'lent', 'good', null])
    expect(['2027-04-20', '2027-06-20', '2027-10-01', '2027-12-20'].map((x) => nagaTail(ymd(x)))).toEqual(['east', 'south', 'west', 'north'])
  })
})

describe('two birth days', () => {
  it('has 10 good pairs, 2 mixed, 8 that need patience and 8 with no rule', () => {
    const n: Record<string, number> = {}
    for (let a = 0; a < 8; a++)
      for (let b = a + 1; b < 8; b++) {
        const p = pairOf(a, b)
        expect(pairOf(b, a)).toBe(p)
        n[p] = (n[p] ?? 0) + 1
      }
    expect(n.partners + n.friends + n.element).toBe(10)
    expect(n).toMatchObject({ mixed: 2, patience: 8, none: 8 })
  })
  it('has no rule for two people of one day, nor for the pair with a single source', () => {
    for (let a = 0; a < 8; a++) expect(pairOf(a, a)).toBe('none')
    expect(pairOf(2, 3)).toBe('none')
  })
})
