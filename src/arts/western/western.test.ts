import { describe, expect, it } from 'vitest'
import { computeChart } from '../../chart/engine/chart.ts'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import { westernMatch } from './match.ts'
import { westernText } from './text.ts'
import { moonSigns, returns, solarReturn, transits, westernChart } from './western.ts'
import { westernPerson } from './lucky.ts'
import { westernReading } from './reading.ts'
import { SIGNS, angles, place, pointLon } from '../../astro/ephemeris.ts'

const testPerson = westernChart(Date.UTC(1994, 3, 15, 2, 31), { timeKnown: true, latitude: 13.75, longitude: 100.5 })

describe('western chart', () => {
  it('places the Sun, Moon and rising sign', () => {
    const sun = testPerson.planets[0]
    expect(sun.sign).toBe('Aries')
    expect(sun.degree).toBe(24)
    expect(testPerson.planets[1].sign).toBe('Gemini')
    expect(testPerson.asc!.sign).toBe('Gemini')
    expect(testPerson.mc!.sign).toBe('Pisces')
  })
  it('gives the standard ascendant for Greenwich at J2000', () => {
    const a = angles(new Date(Date.UTC(2000, 0, 1, 12)), 51.4769, 0)
    expect(a.asc).toBeGreaterThan(23.5)
    expect(a.asc).toBeLessThan(25)
  })
  it('marks Jupiter retrograde and Mars at home in Aries', () => {
    expect(testPerson.planets.find((p) => p.key === 'Jupiter')!.retrograde).toBe(true)
    expect(testPerson.planets.find((p) => p.key === 'Mars')!.dignity).toBe('domicile')
  })
  it('finds house cusps that run in order', () => {
    const c = testPerson.cusps!
    for (let i = 0; i < 12; i++) expect(((c[(i + 1) % 12] - c[i] + 360) % 360)).toBeLessThan(90)
  })
  it('writes a full reading', () => {
    const r = westernReading(testPerson, new Date(2026, 11, 15))
    expect(r.headline).toContain('Sun in Aries')
    expect(r.headline).toContain('Gemini rising')
    for (const s of r.sections) for (const p of [...s.paragraphs, ...(s.bullets ?? [])]) expect(p.length).toBeGreaterThan(10)
  })
  it('works without a birth time', () => {
    const c = westernChart(Date.UTC(1994, 3, 15, 5), { timeKnown: false })
    expect(c.asc).toBeNull()
    expect(westernReading(c).sections.length).toBeGreaterThan(5)
  })
})

describe('points and dates that were wrong', () => {
  const at = (y: number, m: number, d: number) => pointLon('Lilith', new Date(Date.UTC(y, m - 1, d, 12)))
  const signAt = (y: number, m: number, d: number) => SIGNS[Math.floor(at(y, m, d) / 30)]
  it('puts Black Moon Lilith at the far point of the Moon’s path', () => {
    // Published spans: Libra to 27 Mar 2025, Scorpio to 20 Dec 2025, Sagittarius to 14 Sep 2026.
    expect(signAt(2024, 10, 1)).toBe('Libra')
    expect(signAt(2025, 6, 1)).toBe('Scorpio')
    expect(signAt(2026, 3, 1)).toBe('Sagittarius')
  })
  it('never prints 30 degrees', () => {
    const p = place(29.9999)
    expect([p.sign, p.degree, p.minute]).toEqual(['Aries', 29, 59])
  })
  it('gives the moment Jupiter and Saturn come back, not the end of a five-day step', () => {
    for (const body of ['Jupiter', 'Saturn'] as const) {
      const target = testPerson.planets.find((p) => p.key === body)!.lon
      const back = returns(testPerson, body, 2000, 2060)
      expect(back.length).toBeGreaterThan(1)
      for (const d of back) expect(Math.abs(((pointLon(body, d) - target + 540) % 360) - 180)).toBeLessThan(0.001)
    }
  })
  it('dates the solar return by the Sun', () => {
    expect(solarReturn(testPerson, 2028).toISOString().slice(0, 10)).toBe('2028-04-14')
    for (let y = 1990; y < 2060; y++) expect(Math.abs(pointLon('Sun', solarReturn(testPerson, y)) - testPerson.planets[0].lon)).toBeLessThan(0.002)
  })
  it('calls it a day birth by the horizon in every house system', () => {
    for (let m = 0; m < 1440; m += 5) {
      const t = Date.UTC(1994, 3, 14, 17, m)
      const all = (['placidus', 'whole', 'equal'] as const).map((houseSystem) => westernChart(t, { timeKnown: true, latitude: 13.75, longitude: 100.5, houseSystem }))
      expect(new Set(all.map((c) => c.dayChart)).size).toBe(1)
      expect(new Set(all.map((c) => c.fortune!.lon)).size).toBe(1)
      expect(new Set(all.map((c) => JSON.stringify(c.hemispheres))).size).toBe(1)
    }
  })
  it('says an even split is even', () => {
    expect(testPerson.hemispheres).toMatchObject({ east: 5, west: 5 })
    const plain = westernReading(testPerson).sections.find((s) => s.id === 'balance')!.plain!.join(' ')
    expect(plain).not.toContain('You grow most through other people')
    expect(plain).toContain('about half and half')
  })
  it('reads the strength of the Sun and the Moon', () => {
    const r = westernReading(testPerson)
    expect(r.sections.find((s) => s.id === 'core')!.paragraphs[0]).toContain('exalted')
    expect(r.sections.find((s) => s.id === 'planets')!.plain!.join(' ')).toContain('core self')
  })
})

describe('a chart with no birth time', () => {
  const c = westernChart(Date.UTC(1994, 3, 15, 5), { timeKnown: false })
  it('leaves the Moon’s links out', () => {
    expect(c.aspects.some((a) => a.a === 'Moon' || a.b === 'Moon')).toBe(false)
    expect(transits(c, new Date('2027-08-07')).some((a) => a.b === 'Moon')).toBe(false)
  })
  it('gives the Moon as a range', () => {
    expect(moonSigns(c)).toEqual(['Gemini'])
    expect(c.moonRange!.from.degree).toBeLessThan(6)
    expect(c.moonRange!.to.degree).toBeGreaterThan(15)
    expect(westernText(c)).toContain('Moon: between')
  })
  it('names both signs on a day the Moon changes sign', () => {
    const two = westernChart(Date.UTC(1994, 3, 17, 5), { timeKnown: false })
    expect(moonSigns(two)).toEqual(['Gemini', 'Cancer'])
    expect(westernReading(two).headline).toContain('Moon in Gemini or Cancer')
    expect(westernReading(two, new Date(), 'th').headline).toContain('หรือ')
    expect(two.planets[1].dignity).toBeNull()
  })
  it('keeps the Moon out of the match score', () => {
    const chart = computeChart({ date: { year: 1994, month: 4, day: 15 }, time: null, timeZone: 'Asia/Bangkok', gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' })
    const known = computeChart({ date: { year: 1987, month: 11, day: 3 }, time: { hour: 22, minute: 10 }, timeZone: 'Europe/London', latitude: 51.5, longitude: -0.13, gender: 'female', useTrueSolarTime: false, ziHourRule: 'next-day' })
    const m = westernMatch(gdPerson(chart, 'A'), gdPerson(known, 'B'), 'love')!
    expect(m.points.filter((p) => /A[’']s Moon/.test(p.text))).toEqual([])
  })
})

describe('planet colours (audit E12, E13)', () => {
  it('gives Venus the colours Lilly gives her, and does not say the art has no numbers at all', () => {
    const b = computeChart({ gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day', date: { year: 1994, month: 4, day: 15 }, time: { hour: 9, minute: 31 }, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75 })
    const luck = westernPerson(gdPerson(b))!
    expect(luck.rows.find((r) => r.occasion.en === 'Love and charm')!.colours!.map((c) => c.name.en)).toEqual(['white', 'light blue', 'green'])
    expect(luck.basis.en).toContain('Most Western astrologers use no lucky numbers')
  })
})
