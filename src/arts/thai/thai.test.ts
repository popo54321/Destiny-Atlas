import { describe, expect, it } from 'vitest'
import { computeChart } from '../../chart/engine/chart.ts'
import { angles, norm, pointLon } from '../../astro/ephemeris.ts'
import { S, rasiSvg, thaiChart } from './thai.ts'
import { thaiReading, thaiText } from './reading.ts'
import { plainProblems } from '../../reading/plainCheck.ts'
import { EN } from './words.ts'
import { TH } from './words.th.ts'

const po = computeChart({
  date: { year: 1994, month: 4, day: 15 },
  time: { hour: 9, minute: 31 },
  timeZone: 'Asia/Bangkok',
  longitude: 100.5,
  latitude: 13.75,
  gender: 'male',
  useTrueSolarTime: false,
  ziHourRule: 'next-day',
})
const today = new Date('2026-12-15T05:00:00Z')

describe('Thai chart', () => {
  const c = thaiChart(po, today)
  it('matches the traditional calculation for a Friday birth in Bangkok', () => {
    expect(c.weekday.planet).toBe(6)
    expect(c.lagna?.sign).toBe(1) // Taurus
    expect(c.planets.find((p) => p.key === 'sun')!.sign).toBe(0)
    expect(c.planets.find((p) => p.key === 'saturn')!.dignities).toContain('kaset')
    expect(c.lunar.label).toBe('ขึ้น 5 ค่ำ เดือน 5')
    expect(c.animal).toBe('จอ')
    expect(rasiSvg(c)).toMatch(/^<svg/)
    expect(c.houses![0].sign).toBe(1)
  })
  it('works out life periods', () => {
    expect(c.maha.lord.planet).toBe(2)
    expect(c.mahaRound).toHaveLength(8)
    expect(c.mahaRound[0].lord).toBe(6)
    expect(c.mahaRound[2].start).toEqual({ year: 2021, month: 4, day: 15 })
  })
  it('writes a full reading', () => {
    const r = thaiReading(c)
    expect(r.sections.map((s) => s.id)).toEqual(expect.arrayContaining(['core', 'lord', 'planets', 'houses', 'taksa', 'periods', 'advice']))
    expect(thaiText(c)).toContain('ลัคนา')
  })
  it('handles an unknown birth time', () => {
    const u = computeChart({ date: { year: 1994, month: 4, day: 15 }, time: null, timeZone: 'Asia/Bangkok', gender: 'female', useTrueSolarTime: false, ziHourRule: 'next-day' })
    const c2 = thaiChart(u, today)
    expect(c2.lagna).toBeUndefined()
    expect(thaiReading(c2).sections.length).toBeGreaterThan(4)
  })
})

describe('Thai reading in Thai', () => {
  // Plain mode should read as everyday Thai: none of the art's own terms.
  const JARGON_TH = ['ลัคนา', 'ภพ', 'เจ้าเรือน', 'ตนุเศษ', 'ทักษา', 'ฤกษ์', 'พักร์', 'อุจ', 'นิจ', 'เกษตร', 'กุม', 'เล็ง', 'ดาวจร', 'ราศี', 'ศุภเคราะห์', 'นิรายนะ']
  const places = [
    { timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75 },
    { timeZone: 'Europe/London', longitude: -0.13, latitude: 51.5 },
    { timeZone: 'Asia/Bangkok' },
  ]
  const inputs: Parameters<typeof computeChart>[0][] = []
  for (let y = 1950; y <= 2015; y += 5)
    for (const [m, h] of [[1, 3], [4, 9], [7, 20], [10, 14]] as const)
      for (const p of places) inputs.push({ date: { year: y, month: m, day: 1 + (y % 27) }, time: { hour: h, minute: 10 }, gender: 'female', useTrueSolarTime: false, ziHourRule: 'next-day', ...p })
  inputs.push({ date: { year: 1994, month: 4, day: 15 }, time: null, timeZone: 'Asia/Bangkok', gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' })

  it('has Thai for every table key', () => {
    const tables = ['planetText', 'dignity', 'weekday', 'taksa', 'letters', 'reuk', 'maha', 'aspect', 'pair', 'direction', 'directionPlain', 'kala', 'plainBody', 'plainDay', 'plainMaha', 'plainReuk'] as const
    for (const t of tables) {
      const en = EN[t] as Record<string, unknown>
      const th = TH[t] as Record<string, unknown>
      for (const k of Object.keys(en)) {
        expect(th[k], `${t}.${k}`).toBeTruthy()
        if (typeof en[k] === 'object') for (const f of Object.keys(en[k] as object)) if (f !== 'hex' && f !== 'good' && f !== 'strength') expect((th[k] as Record<string, string>)[f], `${t}.${k}.${f}`).toBeTruthy()
      }
    }
    for (const t of ['signText', 'houseText', 'plainHouse', 'plainArea'] as const) expect(TH[t]).toHaveLength(EN[t].length)
  })

  it(`reads ${inputs.length} charts in Thai with plain Thai and no English left`, () => {
    for (const input of inputs) {
      const r = thaiReading(thaiChart(computeChart(input), today), 'th')
      expect(plainProblems(r, [], 'th')).toEqual([])
      const plain = [r.plainHeadline!, ...r.sections.flatMap((s) => [s.plainTitle!, ...(s.plain ?? [])])]
      for (const t of plain) for (const j of JARGON_TH) expect(t.includes(j), `"${j}" in ${t}`).toBe(false)
      const all = [r.headline, ...plain, ...r.sections.flatMap((s) => [s.title, s.native ?? '', ...s.paragraphs, ...(s.bullets ?? [])])]
      for (const t of all) expect(t, t).not.toMatch(/[A-Za-z]|undefined|NaN/)
      expect(r.headline).toContain('คนเกิดวัน')
    }
  })

  it('writes years in พ.ศ.', () => {
    const r = thaiReading(thaiChart(po, today), 'th')
    expect(r.sections.find((s) => s.id === 'core')!.paragraphs[0]).toContain('พ.ศ. 2537')
    expect(r.sections.find((s) => s.id === 'periods')!.bullets!.join(' ')).toMatch(/25\d\d/)
  })
})

describe('Rising sign by birth place', () => {
  const born = (over: Partial<Parameters<typeof computeChart>[0]>) =>
    thaiChart(computeChart({ date: { year: 1987, month: 11, day: 3 }, time: { hour: 22, minute: 10 }, timeZone: 'Europe/London', longitude: -0.1278, latitude: 51.5074, gender: 'female', useTrueSolarTime: false, ziHourRule: 'next-day', ...over }), today)

  it("keeps the book's own table in Thailand", () => {
    // The library's plain answer, with no table passed.
    for (const [lat, lon] of [[13.75, 100.5], [18.79, 98.98], [7.88, 98.39], [15.24, 104.85]])
      for (let h = 0; h < 24; h += 3) {
        const c = born({ timeZone: 'Asia/Bangkok', latitude: lat, longitude: lon, time: { hour: h, minute: 10 } })
        const { year, month, day } = S.momentDate(c.at)
        const plain = S.ascendant({ at: c.at, sunrise: S.sunriseMinute({ year, month, day }, lat, lon)! })
        expect(c.lagna!.longitude).toBe(plain)
        expect(c.lagnaTimes).toBe('book')
      }
  })

  it('gives a London birth the sign that was really rising', () => {
    const c = born({})
    expect(c.lagna!.sign).toBe(3) // Cancer; the Thai table gave Gemini
    expect(c.lagnaTimes).toBe('latitude')
  })

  it('gives the sign really rising in far cities, but for the last degree or two at a border', () => {
    const cities = [
      ['Europe/London', 51.5, -0.13], ['America/New_York', 40.71, -74.01], ['Asia/Shanghai', 31.23, 121.47],
      ['Australia/Sydney', -33.87, 151.21], ['Pacific/Auckland', -36.85, 174.76], ['Atlantic/Reykjavik', 64.15, -21.94], ['America/Los_Angeles', 34.05, -118.24],
    ] as const
    for (const [timeZone, latitude, longitude] of cities)
      for (const month of [1, 4, 6, 10])
        for (let hour = 0; hour < 24; hour += 2) {
          const base = computeChart({ date: { year: 1990, month, day: 11 }, time: { hour, minute: 20 }, timeZone, latitude, longitude, gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' })
          const c = thaiChart(base, today)
          const d = new Date(base.utcMillis)
          const zero = pointLon('Sun', d) - c.planets.find((p) => p.key === 'sun')!.longitude / 60
          const real = norm(angles(d, latitude, longitude).asc - zero)
          const border = Math.min(real % 30, 30 - (real % 30))
          if (border > 2) expect(c.lagna!.sign, `${timeZone} ${month} ${hour}`).toBe(Math.floor(real / 30))
        }
  })

  it('says so when a pole is too near for a rising sign', () => {
    const c = born({ timeZone: 'Europe/Oslo', latitude: 69.65, longitude: 18.96, date: { year: 1987, month: 3, day: 21 } })
    expect(c.lagna).toBeUndefined()
    expect(thaiReading(c).sections[0].plain!.join(' ')).toContain('near a pole')
  })

  it('warns when ten minutes would change the rising sign', () => {
    const c = thaiChart(po, today) // Taurus 28°
    expect(c.lagnaNear).toMatchObject({ sign: 2, when: 'later' })
    expect(thaiReading(c).sections[0].plain!.join(' ')).toContain('Check your exact birth time')
    expect(thaiReading(c, 'th').sections[0].plain!.join(' ')).toContain('เช็กเวลาเกิด')
    const mid = born({ timeZone: 'Asia/Bangkok', latitude: 13.75, longitude: 100.5, date: { year: 1994, month: 4, day: 15 }, time: { hour: 8, minute: 40 } })
    expect(mid.lagnaNear).toBeUndefined()
  })
})

describe('Thai wheel, star number and inner planet', () => {
  it('reads a year that lands on the centre as Jupiter', () => {
    const c = thaiChart(po, new Date('2032-06-01T05:00:00Z'))
    expect(c.taksaYear.landed).toBe(9)
    const p = thaiReading(c).sections.find((s) => s.id === 'periods')!
    expect(p.paragraphs[2]).toContain('Jupiter')
    expect(p.plain![2]).toContain('growth, learning, mentors')
  })
  it('counts the 27 birth stars from 1', () => {
    const c = thaiChart(po, today)
    expect(thaiReading(c).sections.find((s) => s.id === 'moon')!.paragraphs[0]).toContain('lunar mansion 4 of 27')
    expect(thaiReading(c, 'th').sections.find((s) => s.id === 'moon')!.paragraphs[0]).toContain('ฤกษ์ที่ 4 ใน 27')
  })
  it('reads ตนุเศษ as the inner self, not health', () => {
    const s = thaiReading(thaiChart(po, today)).sections.find((x) => x.id === 'tanusesh')!
    expect(s.plainTitle).toBe('What you want deep down')
    expect([...s.paragraphs, ...s.plain!].join(' ')).not.toMatch(/body|health|well\b|wellbeing/)
  })
})

describe('Thai wording of the weak planets (J37)', () => {
  it('never doubles เรื่อง, whichever planet is weak', () => {
    const keys = ['sun', 'moon', 'mars', 'mercury', 'jupiter', 'venus', 'saturn', 'rahu', 'ketu', 'uranus'] as const
    for (const k of keys) {
      for (const line of [TH.strength.plainWeak([k], k), TH.strength.plainStrong([k], k), TH.planets.plainBack([k])]) expect(line, k).not.toMatch(/เรื่องเรื่อง|undefined/)
    }
    expect(TH.strength.plainWeak(['venus'], 'venus')).toMatch(/^เรื่องความรักต้อง/)
  })
})
