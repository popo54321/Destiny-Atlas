// Tibetan elements against published cases (docs/world-2026/arts/tibetan/calculation.md, section 12).
import { describe, expect, it } from 'vitest'
import { computeChart } from '../../chart/engine/chart.ts'
import { addDays, isoOf, type YMD } from '../../core/time/index.ts'
import { ELEMENTS, FORCES, PAIR_POINTS, RESULTS, SEATS, carefulYear, countedAge, dayPair, meet, meetYear, seatDirections, seatOf, tibetanOf, weekdaysOf, yearForces, yearNow, yearOpening, type Dir, type El } from './tibetan.ts'

const d = (iso: string): YMD => {
  const [year, month, day] = iso.split('-').map(Number)
  return { year, month, day }
}
const born = (iso: string, hour: number | null = 12, gender: 'male' | 'female' = 'male') =>
  tibetanOf(computeChart({ date: d(iso), time: hour === null ? null : { hour, minute: 0 }, timeZone: 'Asia/Bangkok', latitude: 13.75, longitude: 100.5, gender, useTrueSolarTime: false, ziHourRule: 'next-day' }))!

// Janson's table 23, the sixty years from Wood Mouse (1984): power, vitality, body, luck, spirit.
const SIXTY = ('WAIWI WEIAF FWFIA FWFFA EEWWF EFWAW IFEIW IEEFF AIIWE AIIAE WEFIF WAFFI FAAWI FEAAF EWEIA EWEFA IEIWF IFIAW AFWIW AEWFF ' +
  'WIAWE WIAAE FEEIF FAEFI EAFWI EEFAF IWWIA IWWFA AEAWF AFAAW WFIIW WEIFF FIFWE FIFAE EEWIF EAWFI IAEWI IEEAF AWIIA AWIFA ' +
  'WEFWF WFFAW FFAIW FEAFF EIEWE EIEAE IEIIF IAIFI AAWWI AEWAF WWAIA WWAFA FEEWF FFEAW EFFIW EEFFF IIWWE IIWAE AEAIF AAAFI').split(' ')
const LETTER: Record<El, string> = { wood: 'W', fire: 'F', earth: 'E', iron: 'I', water: 'A' }

describe('the five forces', () => {
  it('match all sixty years of Janson’s table', () => {
    expect(SIXTY).toHaveLength(60)
    for (const from of [1924, 1984])
      expect(SIXTY.map((_, i) => ((f) => (['power', 'vitality', 'body', 'luck', 'spirit'] as const).map((k) => LETTER[f[k]]).join(''))(yearForces(from + i)))).toEqual(SIXTY)
  })
  it('meet a year as the grid says, for all 25 pairs', () => {
    const grid = ELEMENTS.map((mine) => ELEMENTS.map((year) => meet(mine, year)))
    expect(grid).toEqual([
      ['bumps', 'even', 'good', 'gently', 'strong'],
      ['strong', 'bumps', 'even', 'good', 'gently'],
      ['gently', 'strong', 'well', 'even', 'good'],
      ['good', 'gently', 'strong', 'bumps', 'even'],
      ['even', 'good', 'gently', 'strong', 'well'],
    ])
  })
  it('give the published example: Earth Horse, 1978, in the Wood Snake year of 2025', () => {
    expect(meetYear(1978, 2025)).toEqual({ vitality: 'bumps', body: 'bumps', power: 'gently', luck: 'even', spirit: 'bumps' })
    // Luck of the Water Ox of 1973 in 2015: "a very good position".
    expect(meetYear(1973, 2015).luck).toBe('good')
    expect(meetYear(1990, 2026)).toEqual({ vitality: 'bumps', body: 'good', power: 'gently', luck: 'bumps', spirit: 'bumps' })
  })
  it('open a year without a count, and never with energy or rest as the only thing to go gently with', () => {
    // Fire Monkey, 1956 and 2016: no white result at all in 2026.
    for (const y of [1956, 2016]) {
      expect(FORCES.every((f) => ['bumps', 'gently'].includes(meetYear(y, 2026)[f]))).toBe(true)
      expect(yearOpening(meetYear(y, 2026))).toEqual({ best: [], gently: [], small: true })
    }
    for (let a = 1984; a < 2044; a++)
      for (let b = 1984; b < 2044; b++) {
        const r = meetYear(a, b)
        const o = yearOpening(r)
        expect(o.small).toBe(o.best.length === 0)
        if (o.gently.length) expect(o.gently.some((f) => f !== 'vitality' && f !== 'body')).toBe(true)
        for (const f of o.best) expect(RESULTS.indexOf(r[f])).toBeLessThan(3)
      }
  })
})

describe('the person', () => {
  it('belongs to a year by Losar, and hears of the other counts', () => {
    // Published: born in January 1978, a Fire Snake (Bhuchung Tsering).
    expect(born('1978-01-25')).toMatchObject({ year: 1977, animal: 5, element: 'fire' })
    expect(born('1990-01-15')).toMatchObject({ year: 1989, animal: 5, element: 'earth', number: 2, others: [{ why: 'astrologers', year: 1990 }] })
    expect(born('1984-02-15')).toMatchObject({ year: 1983, animal: 11, element: 'water', others: [{ why: 'calendar', year: 1984 }, { why: 'astrologers', year: 1984 }] })
    expect(born('1941-07-18')).toMatchObject({ number: 5, others: [] })
  })
  it('begins the day at 5 in the morning, and says so when New Year’s Day has no time', () => {
    expect(born('2025-02-28', 4).year).toBe(2024)
    expect(born('2025-02-28', 5)).toMatchObject({ year: 2025, others: [{ why: 'calendar', year: 2024 }] })
    expect(born('2025-02-28', null).others[0]).toEqual({ why: 'dawn', year: 2024 })
  })
  it('stops outside the years that were checked', () => {
    expect(tibetanOf(computeChart({ date: d('1899-06-01'), time: null, timeZone: 'Asia/Bangkok', gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' }))).toBeNull()
    expect(born('1900-01-01').year).toBe(1899)
  })
  it('knows the year running now', () => {
    expect(yearNow(new Date(2026, 11, 22, 9))).toBe(2026)
    expect([yearNow(new Date(2027, 1, 7, 4, 59)), yearNow(new Date(2027, 1, 7, 5))]).toEqual([2026, 2027])
  })
  it('has careful years twice in twelve, and never the birth year', () => {
    const years = Array.from({ length: 30 }, (_, i) => 1990 + i).filter((y) => carefulYear(1990, y))
    expect(years.map((y) => countedAge(1990, y))).toEqual([7, 13, 19, 25])
    expect(carefulYear(1990, 2026)).toBe('own')
    expect(carefulYear(2026, 2026)).toBeNull()
  })
})

describe('the seat of the year', () => {
  it('goes forward for a man’s count and back for a woman’s, and meets at iron and wood', () => {
    const run = (c: 'man' | 'woman') => Array.from({ length: 8 }, (_, i) => seatOf(i + 1, c))
    expect(run('man')).toEqual([...SEATS])
    expect(run('woman')).toEqual(['water', 'sky', 'iron', 'earth', 'fire', 'wind', 'wood', 'mountain'])
    // Published: counted age 115 is iron (GoGo.mn). Counted age 48 in 1988, born 1941 (Erlewine).
    expect([seatOf(115, 'man'), seatOf(115, 'woman'), countedAge(1941, 1988)]).toEqual(['iron', 'iron', 48])
    expect([seatOf(37, 'man'), seatOf(37, 'woman')]).toEqual(['water', 'fire'])
  })
  it('has directions that read the same from either side, as Erlewine’s diagram does', () => {
    // A direction stands for the sign that sits there; two signs give each other the same use.
    const at: Record<Dir, (typeof SEATS)[number]> = { s: 'fire', sw: 'earth', w: 'iron', nw: 'sky', n: 'water', ne: 'mountain', e: 'wood', se: 'wind' }
    for (const a of SEATS) {
      const { good, less } = seatDirections(a)
      expect(new Set([...Object.values(good), ...less]).size).toBe(8)
      for (const [use, dir] of Object.entries(good)) if (use !== 'travel') expect(seatDirections(at[dir]).good[use as 'best']).toBe(Object.entries(at).find(([, x]) => x === a)![0])
      expect(at[good.travel]).toBe(a)
    }
  })
})

describe('days', () => {
  it('have the published weekdays for each animal', () => {
    expect([0, 5, 6, 8, 10].map((a) => Object.values(weekdaysOf(a)))).toEqual([[3, 2, 6], [2, 5, 3], [2, 5, 3], [5, 4, 2], [1, 3, 4]])
  })
  it('have the published pair of elements (Henning)', () => {
    expect(dayPair(d('2026-02-18'))).toEqual({ pair: 'people', weekday: 'water', moon: 'water' })
    expect(dayPair(d('2026-03-03'))).toEqual({ pair: 'grow', weekday: 'fire', moon: 'fire' })
    // Rabten's calendar: 15 April 2026, earth and water.
    expect(new Set([dayPair(d('2026-04-15')).weekday, dayPair(d('2026-04-15')).moon])).toEqual(new Set(['water', 'earth']))
  })
  it('fall in the source’s four groups about as often as Henning’s lists have them, 1940 to 2049', () => {
    const n: Record<string, number> = {}
    let all = 0
    for (let x = d('1940-01-01'); x.year < 2050; x = addDays(x, 1), all++) n[PAIR_POINTS[dayPair(x).pair]] = (n[PAIR_POINTS[dayPair(x).pair]] ?? 0) + 1
    expect([2, 1, -1, -2].map((k) => Math.round((1000 * n[k]) / all) / 10)).toEqual([27.5, 22.2, 35.5, 14.8])
    expect(isoOf(d('2049-12-31'))).toBe('2049-12-31')
  })
})
