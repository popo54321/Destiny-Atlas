// The published and worked examples from docs/world-2026/arts/yearlord/calculation.md, by number
// (P published, M made up; the gaps in M7 and M8 and the extra night case are from sources.md).
import { describe, expect, it } from 'vitest'
import { SIGNS, type HouseSystem, type Sign } from '../../astro/ephemeris.ts'
import { computeChart, type ChartInput } from '../../chart/engine/chart.ts'
import type { YMD } from '../../core/time/index.ts'
import { lotsOf, RULER, westernChart, type WesternChart } from './western.ts'
import { helpers, lordSigns, LORDS, lots, wholeHouse, yearLordOn, yearSpans } from './yearLord.ts'

const BKK = { timeKnown: true, latitude: 13.7563, longitude: 100.5018 }
const bkk = (y: number, m: number, d: number, h: number, min: number, houseSystem?: HouseSystem) => westernChart(Date.UTC(y, m - 1, d, h - 7, min), { ...BKK, houseSystem, birth: { year: y, month: m, day: d } })
const day = (year: number, month: number, d: number): YMD => ({ year, month, day: d })
const today = day(2026, 12, 22)
const at = (p: { degree: number; minute: number; sign: string } | null) => `${p!.degree}°${String(p!.minute).padStart(2, '0')}′ ${p!.sign}`

/** A real chart with another rising sign: the count needs only that. */
const risingIn = (sign: Sign): WesternChart => {
  const c = bkk(1950, 6, 1, 12, 0)
  return { ...c, asc: { ...c.asc!, sign, lon: SIGNS.indexOf(sign) * 30 + 15 } }
}

describe('the count of years, by sign', () => {
  it.each([
    ['P1', 'Virgo', 34, 11, 'Cancer', 'Moon'],
    ['P2', 'Libra', 27, 4, 'Capricorn', 'Saturn'],
    ['P3', 'Aries', 50, 3, 'Gemini', 'Mercury'],
    ['P4', 'Virgo', 30, 7, 'Pisces', 'Jupiter'],
  ] as const)('%s', (_, rising, age, house, sign, lord) => {
    expect(yearLordOn(risingIn(rising), day(1950 + age, 6, 1))).toMatchObject({ age, house, sign, lord })
  })
})

describe('the lots, by sign', () => {
  const by = (isDay: boolean, asc: Sign, sun: Sign, moon: Sign) => {
    const l = lotsOf(isDay, ...([asc, sun, moon].map((s) => SIGNS.indexOf(s) * 30) as [number, number, number]))
    return [SIGNS[l.fortune / 30], SIGNS[l.spirit / 30]]
  }
  it('P5', () => expect(by(true, 'Taurus', 'Capricorn', 'Sagittarius')).toEqual(['Aries', 'Gemini']))
  it('P6', () => expect(by(true, 'Libra', 'Cancer', 'Taurus')).toEqual(['Leo', 'Sagittarius']))
  it('P7', () => expect(by(false, 'Libra', 'Capricorn', 'Sagittarius')[0]).toBe('Scorpio'))
  it('P8', () => expect(by(false, 'Pisces', 'Cancer', 'Pisces')[1]).toBe('Scorpio'))
  it('the night case named in full', () => expect(by(false, 'Libra', 'Scorpio', 'Cancer')[0]).toBe('Aquarius'))
})

describe('whole published charts', () => {
  const pub = (utc: number, latitude: number, longitude: number, birth: YMD) => westernChart(utc, { timeKnown: true, latitude, longitude, birth })
  const on = (c: WesternChart, age: number) => yearLordOn(c, day(c.birth!.year + age, c.birth!.month, c.birth!.day))!
  it('P9', () => {
    const c = pub(Date.UTC(1968, 1, 1, 23, 1), 35.1495, -90.049, day(1968, 2, 1))
    expect(at(c.asc)).toBe('7°33′ Leo')
    expect(on(c, 25)).toMatchObject({ house: 2, sign: 'Virgo', lord: 'Mercury', at: { house: 8 }, here: ['Jupiter'] })
    expect(c.dayChart).toBe(true)
    expect(at(c.fortune)).toBe('17°15′ Virgo')
  })
  it('P10', () => {
    const c = pub(Date.UTC(1925, 10, 20, 20, 11), 42.3317, -71.1212, day(1925, 11, 20))
    expect(at(c.asc)).toBe('5°53′ Taurus')
    expect(on(c, 38)).toMatchObject({ house: 3, sign: 'Cancer', lord: 'Moon', at: { house: 9 } })
    expect(c.planets.find((p) => p.key === 'Moon')!.house).toBe(10)
    expect(at(c.fortune)).toBe('6°19′ Cancer')
  })
  it('P11', () => {
    const c = pub(Date.UTC(1965, 1, 18, 18, 56), 33.8958, -118.2201, day(1965, 2, 18))
    expect(at(c.asc)).toBe('0°52′ Gemini')
    expect(on(c, 49)).toMatchObject({ house: 2, sign: 'Cancer', lord: 'Moon', at: { house: 5 } })
    expect(c.risingEdge).toBe(true)
    expect(at(c.fortune)).toBe('8°03′ Capricorn')
  })
  it('P12: the wheel would give another house', () => {
    const c = pub(Date.UTC(1950, 7, 11, 16, 45), 37.3382, -121.8863, day(1950, 8, 11))
    expect(at(c.asc)).toBe('29°08′ Virgo')
    expect(on(c, 25)).toMatchObject({ house: 2, sign: 'Libra', lord: 'Venus', at: { house: 11 } })
    expect(c.planets.find((p) => p.key === 'Venus')!.house).toBe(10)
  })
  it('P13', () => {
    const c = pub(Date.UTC(1963, 2, 18, 16, 26), 41.785, -73.69, day(1963, 3, 18))
    expect(at(c.asc)).toBe('9°50′ Cancer')
    expect(on(c, 20)).toMatchObject({ house: 9, sign: 'Pisces', lord: 'Jupiter' })
    expect(on(c, 21)).toMatchObject({ house: 10, sign: 'Aries', lord: 'Mars' })
    expect(helpers(c)).toMatchObject({ day: true, helper: 'Jupiter', patience: 'Mars' })
  })
  it('P14', () => {
    const c = pub(Date.UTC(1965, 8, 4, 2, 48), 40.7128, -74.006, day(1965, 9, 3))
    expect(at(c.asc)).toBe('1°56′ Gemini')
    const y = on(c, 45)
    expect(y).toMatchObject({ house: 10, sign: 'Pisces', lord: 'Jupiter' })
    expect(y.here).toContain('Saturn')
    expect(helpers(c)).toMatchObject({ day: false, patience: 'Saturn' })
  })
  it('P15', () => {
    const c = pub(Date.UTC(1944, 4, 14, 12, 40), 37.6391, -120.997, day(1944, 5, 14))
    expect(at(c.asc)).toBe('17°13′ Taurus')
    expect(on(c, 18)).toMatchObject({ house: 7, sign: 'Scorpio', lord: 'Mars' })
    expect([c.dayChart, c.dayEdge]).toEqual([false, null])
  })
})

describe('made-up births in Bangkok', () => {
  it.each([
    ['M1', bkk(1990, 6, 15, 10, 0), '19°57′ Leo', true, null, 36, 1, 'Leo', 'Sun', 11, [], '6°33′ Taurus', 10, '3°21′ Sagittarius', 5],
    ['M2', bkk(1990, 6, 15, 22, 0), '12°21′ Aquarius', false, null, 36, 1, 'Aquarius', 'Saturn', 12, [], '19°34′ Taurus', 4, '5°08′ Scorpio', 10],
    ['M3', bkk(2000, 2, 29, 6, 20), '4°15′ Pisces', false, 'sunrise', 26, 3, 'Taurus', 'Venus', 12, ['Jupiter', 'Saturn'], '14°38′ Taurus', 3, '23°53′ Sagittarius', 10],
    ['M4', bkk(2000, 2, 29, 6, 45), '11°40′ Pisces', true, null, 26, 3, 'Taurus', 'Venus', 12, ['Jupiter', 'Saturn'], '1°29′ Capricorn', 11, '21°51′ Taurus', 3],
    ['M5', bkk(1985, 3, 10, 18, 20), '18°46′ Virgo', true, null, 41, 6, 'Aquarius', 'Saturn', 3, ['Jupiter'], '6°02′ Taurus', 9, '1°30′ Aquarius', 6],
    ['M6', bkk(1985, 3, 10, 18, 40), '23°41′ Virgo', false, null, 41, 6, 'Aquarius', 'Saturn', 3, ['Jupiter'], '6°14′ Aquarius', 6, '11°09′ Taurus', 9],
    ['M7', bkk(1992, 11, 5, 7, 31), '29°48′ Scorpio', true, null, 34, 11, 'Virgo', 'Mercury', 2, [], '28°30′ Pisces', 5, '1°06′ Leo', 10],
    ['M8', bkk(1992, 11, 5, 7, 32), '0°01′ Sagittarius', true, null, 34, 11, 'Libra', 'Venus', 1, ['Jupiter'], '28°44′ Pisces', 4, '1°19′ Leo', 9],
  ] as const)('%s', (_, c, rising, isDay, edge, age, house, sign, lord, lordHouse, here, fortune, fHouse, spirit, sHouse) => {
    expect([at(c.asc), c.dayChart, c.dayEdge]).toEqual([rising, isDay, edge])
    expect(yearLordOn(c, today)).toMatchObject({ age, house, sign, lord, at: { house: lordHouse }, here })
    expect([at(c.fortune), at(c.spirit)]).toEqual([fortune, spirit])
    expect([lots(c)!.fortune.house, lots(c)!.spirit.house]).toEqual([fHouse, sHouse])
  })
  it('M2 has signs of ease and of care together', () => {
    const s = lordSigns(bkk(1990, 6, 15, 22, 0), 'Saturn')!
    expect(s.ease).toEqual(['own sign'])
    expect(s.care).toEqual(['retrograde', 'wrong time of day', 'quiet house'])
  })
  it('M7 and M8 are close to the edge of a rising sign', () => {
    expect([bkk(1992, 11, 5, 7, 31).risingEdge, bkk(1992, 11, 5, 7, 32).risingEdge, bkk(1990, 6, 15, 10, 0).risingEdge]).toEqual([true, true, false])
  })
  it('M9: a birthday on 29 February', () => {
    const c = bkk(2000, 2, 29, 10, 0)
    const h = (y: number, m: number, d: number) => {
      const r = yearLordOn(c, day(y, m, d))!
      return [r.age, r.house]
    }
    expect([h(2027, 2, 28), h(2027, 3, 1), h(2028, 2, 28), h(2028, 2, 29)]).toEqual([[26, 3], [27, 4], [27, 4], [28, 5]])
  })
  it('M10: nothing without a time, or without a place', () => {
    for (const c of [westernChart(0, { ...BKK, timeKnown: false, birth: day(1970, 1, 1) }), westernChart(0, { timeKnown: true, birth: day(1970, 1, 1) })]) {
      expect([yearLordOn(c, today), helpers(c), lots(c), lordSigns(c, 'Sun'), wholeHouse(c, 10), c.spirit, c.dayEdge, c.risingEdge]).toEqual([null, null, null, null, null, null, null, false])
      expect(yearSpans(c, today, day(2027, 11, 30))).toEqual([])
    }
  })
})

describe('rules that hold for any chart', () => {
  const births = Array.from({ length: 240 }, (_, i) => ({ year: 1940 + (i * 7) % 80, month: (i * 5) % 12 + 1, day: (i * 11) % 28 + 1, h: (i * 13) % 24, m: (i * 17) % 60 }))
  it('keeps to them over 240 births and three house systems', () => {
    for (const b of births) {
      const [c, whole, equal] = (['placidus', 'whole', 'equal'] as const).map((s) => bkk(b.year, b.month, b.day, b.h, b.m, s))
      const all = (x: WesternChart) => [yearLordOn(x, today), helpers(x), lots(x)]
      expect(all(whole)).toEqual(all(c))
      expect(all(equal)).toEqual(all(c))
      for (const age of [0, 12, 24, 60]) expect(yearLordOn(c, day(b.year + age, b.month, b.day))).toMatchObject({ house: 1, lord: c.chartRuler })
      expect(LORDS).toContain(yearLordOn(c, today)!.lord)
      const off = (c.fortune!.lon + c.spirit!.lon - 2 * c.asc!.lon + 1080) % 360
      expect(Math.min(off, 360 - off)).toBeLessThan(1e-6)
      expect(yearLordOn(c, day(b.year - 1, 1, 1))).toBeNull()
      const spans = yearSpans(c, today, day(2027, 12, 21))
      expect(spans.length).toBe(b.month === 12 && b.day === 22 ? 1 : 2)
      if (spans[1]) expect(spans[1].house).toBe((spans[0].house % 12) + 1)
    }
  })
  it('has old rulers only', () => {
    for (const s of SIGNS) expect(LORDS).toContain(RULER[s].traditional)
  })
})

describe('the chart a page makes', () => {
  it('carries the birth date as typed, not the date in UTC', async () => {
    const { westernFromChart } = await import('./western.ts')
    const input = { date: day(1990, 6, 15), time: { hour: 3, minute: 0 }, timeZone: 'Asia/Bangkok', latitude: 13.75, longitude: 100.5, gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' } as ChartInput
    const c = westernFromChart(computeChart(input))
    expect(c.birth).toEqual(day(1990, 6, 15))
    expect(c.utc.getUTCDate()).toBe(14)
  })
  it('is made by westernFromChart everywhere outside the art and the tests', async () => {
    const { readdirSync, readFileSync } = await import('node:fs')
    const files = readdirSync('src', { recursive: true, encoding: 'utf8' }).filter((f) => /\.tsx?$/.test(f) && !/\.test\.|arts\/western\/western\.ts$/.test(f))
    expect(files.filter((f) => /\bwesternChart\(/.test(readFileSync(`src/${f}`, 'utf8')))).toEqual([])
    expect(files.filter((f) => /\bwesternFromChart\(/.test(readFileSync(`src/${f}`, 'utf8'))).sort()).toEqual(
      ['arts/western/WesternCalendar.tsx', 'arts/western/WesternView.tsx', 'arts/western/export.ts', 'arts/western/lifePeriods.ts', 'calendar/gooddays/person.ts', 'systems/context.ts'].sort(),
    )
  })
})
