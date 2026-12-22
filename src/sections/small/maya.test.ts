// The larger Maya day count (ROADMAP J63): the 365-day year against published starts, births after dark,
// the days to look up, and what no text may say. The dates are in docs/world-2026/arts/maya/calculation.md.
import { describe, expect, it } from 'vitest'
import { dayNumber } from '../../core/lunisolar/index.ts'
import type { YMD } from '../../core/time/date.ts'
import { daysFor, proposalDays, PURPOSES, specialDay, specialsAhead, zunilProposal } from './mayaDays.ts'
import { MORE, NUMBER_LINES, SHORT_SIGNS, YEAR_LINES } from './mayaText.ts'
import { bornAfterDark, daysOn, mayaDay, mayaYear, type MayaDay } from './tzolkin.ts'
import { DAY_SIGNS } from './tzolkinText.ts'

const ymd = (iso: string): YMD => {
  const [year, month, day] = iso.split('-').map(Number)
  return { year, month, day }
}
const iso = (d: YMD) => `${d.year}-${String(d.month).padStart(2, '0')}-${String(d.day).padStart(2, '0')}`
const name = (m: MayaDay) => `${m.number} ${DAY_SIGNS[m.sign].kiche}`
const on = (date: string) => name(mayaDay(ymd(date)))
const now = ymd('2026-12-22')

describe('the day', () => {
  it.each([
    ['1722-12-09', '8 Kej'],
    ['1927-06-10', '2 Kawoq'],
    ['1958-04-18', '1 Toj'],
    ['1975-06-22', '9 Aq’ab’al'],
    ['1977-03-15', '4 Tz’ikin'],
    ['1977-03-31', '7 B’atz’'],
    ['2012-12-12', '8 B’atz’'],
    ['2014-02-28', '9 I’x'],
    ['2014-05-15', '7 Tz’i’'],
    ['2015-01-31', '8 B’atz’'],
    ['2015-04-27', '3 No’j'],
    ['2026-01-01', '5 Kawoq'],
    ['2027-01-05', '10 Q’anil'],
    ['2027-03-09', '8 B’atz’'],
  ])('%s was published as %s', (date, expected) => expect(on(date)).toBe(expected))
})

describe('the 365-day year', () => {
  it.each([
    ['1722-05-03', '9 Kej'],
    ['1937-03-12', '3 Iq’'],
    ['1939-03-12', '5 E'],
    ['1947-03-10', '13 E'],
    ['1977-03-02', '4 Iq’'],
    ['1980-03-01', '7 No’j'],
    ['1984-02-29', '11 No’j'],
    ['1985-02-28', '12 Iq’'],
    ['2000-02-25', '1 No’j'],
    ['2012-02-22', '13 No’j'],
    ['2015-02-21', '3 E'],
    ['2016-02-21', '4 No’j'],
    ['2017-02-20', '5 Iq’'],
    ['2026-02-18', '1 Kej'],
  ])('starts on %s with %s', (date, expected) => {
    const y = mayaYear(ymd(date))
    expect([iso(y.start), name(y.first), y.day]).toEqual([date, expected, 0])
    const before = mayaYear(daysOn(ymd(date), -1))
    expect([before.day, iso(before.end)]).toEqual([364, iso(daysOn(ymd(date), -1))])
  })
  it('is only ever named Kej, E, No’j or Iq’, one number on each year', () => {
    let y = mayaYear(ymd('1583-01-01'))
    while (y.start.year < 2199) {
      const n = mayaYear(daysOn(y.end, 1))
      expect(YEAR_LINES[n.first.sign]).toBeTruthy()
      expect(n.first).toEqual({ number: (y.first.number % 13) + 1, sign: (y.first.sign + 5) % 20 })
      y = n
    }
  })
})

describe('a birth after dark', () => {
  const guatemala = { timeZone: 'America/Guatemala', latitude: 14.63, longitude: -90.52 }
  const born = (date: string, time: string | null, place: { timeZone: string; latitude?: number; longitude?: number } = guatemala) => {
    const [hour, minute] = (time ?? '0:0').split(':').map(Number)
    return bornAfterDark({ date: ymd(date), time: time ? { hour, minute } : null, ...place })
  }
  it('is between sunset and midnight at the birth place', () => {
    expect(['00:10', '08:00', '17:30', '19:30', '23:30'].map((t) => born('2026-06-22', t))).toEqual([false, false, false, true, true])
    expect(born('2026-06-22', '08:00', { timeZone: 'Asia/Bangkok', latitude: 13.75, longitude: 100.5 })).toBe(false)
    expect(born('2026-06-22', null)).toBe(false)
  })
  it('names the next day, as Lincoln’s notes of 1939 and 1940 do', () => {
    expect([on('1939-11-26'), name(mayaDay(daysOn(ymd('1939-11-26'), 1)))]).toEqual(['4 B’atz’', '5 E'])
    expect([on('1940-11-25'), name(mayaDay(daysOn(ymd('1940-11-25'), 1)))]).toEqual(['5 Ajmaq', '6 No’j'])
  })
  it('goes by 18:00 with no coordinates, or where the sun doesn’t set', () => {
    expect(['17:59', '18:00'].map((t) => born('2026-06-22', t, { timeZone: 'Asia/Bangkok' }))).toEqual([false, true])
    const tromso = { timeZone: 'Europe/Oslo', latitude: 69.65, longitude: 18.96 }
    expect(['17:59', '18:00'].map((t) => born('2026-06-22', t, tromso))).toEqual([false, true])
  })
  it('never comes where the sun sets after midnight', () => {
    // Fairbanks in June: sunset is about 00:47.
    expect(born('2026-06-21', '23:59', { timeZone: 'America/Anchorage', latitude: 64.84, longitude: -147.72 })).toBe(false)
  })
})

describe('days to look up', () => {
  it('gives the next three for each purpose, in order, with a day name people use', () => {
    for (const p of PURPOSES) {
      const found = daysFor(p, now)
      expect(found).toHaveLength(3)
      const ns = found.map((f) => dayNumber(f.date.year, f.date.month, f.date.day))
      expect([...ns].sort((a, b) => a - b)).toEqual(ns)
      expect(new Set(ns).size).toBe(3)
      for (const f of found) expect([p.signs.includes(f.day.sign), name(f.day)]).toEqual([true, on(iso(f.date))])
    }
  })
  it('counts today', () => {
    const today = ymd('2027-01-05') // 10 Q'anil
    expect(iso(daysFor(PURPOSES.find((p) => p.id === 'sowing')!, today)[0].date)).toBe('2027-01-05')
  })
  it('pairs each proposal with a wedding 40 days on, one number higher', () => {
    const pairs = proposalDays(now, 40)
    for (const { propose, marry } of pairs) {
      expect(iso(marry.date)).toBe(iso(daysOn(propose.date, 40)))
      expect(marry.day).toEqual({ number: (propose.day.number % 13) + 1, sign: propose.day.sign })
      const { number, sign } = propose.day
      expect([2, 10, 12]).toContain(sign) // Aq'ab'al, B'atz', Aj; never Kame
      if (sign === 10) expect(number).toBeLessThanOrEqual(3)
      if (sign === 2) expect(number >= 2 && number <= 9).toBe(true)
    }
    const batz = pairs.filter((p) => p.propose.day.sign === 10).slice(0, 3)
    expect(batz.map((p) => `${iso(p.propose.date)} ${iso(p.marry.date)}`)).toEqual(['2027-02-17 2027-03-29', '2027-03-29 2027-05-08', '2027-05-08 2027-06-17'])
    expect(DAY_SIGNS[zunilProposal(now).day.sign].kiche).toBe('E')
  })
  it('knows the days everyone keeps', () => {
    expect(specialsAhead(now).map((s) => `${s.id} ${iso(s.date)}`)).toEqual(['quiet 2027-02-13', 'year 2027-02-18', 'round 2027-03-09', 'women 2027-04-18', 'children 2027-04-23'])
    expect(['2027-02-12', '2027-02-13', '2027-02-17', '2027-02-18', '2027-02-19', '2027-03-09', '2027-04-18', '2027-04-23'].map((d) => specialDay(ymd(d)))).toEqual([null, 'quiet', 'quiet', 'year', null, 'round', 'women', 'children'])
    expect(iso(specialsAhead(ymd('2027-02-15')).find((s) => s.id === 'quiet')!.date)).toBe('2027-02-15')
    expect(iso(specialsAhead(ymd('2027-02-18')).find((s) => s.id === 'year')!.date)).toBe('2027-02-18')
  })
})

describe('the texts', () => {
  const texts = [...SHORT_SIGNS, ...NUMBER_LINES, ...Object.values(YEAR_LINES), ...PURPOSES.map((p) => p.label), ...MORE.flatMap((m) => Object.values(m))]
  it('covers twenty days and thirteen numbers', () => {
    expect([SHORT_SIGNS.length, MORE.length, NUMBER_LINES.length]).toEqual([20, 20, 13])
  })
  it('keeps the subjects to the days with a source', () => {
    const having = (k: 'love' | 'money' | 'family') => MORE.flatMap((m, i) => (m[k] ? [DAY_SIGNS[i].kiche] : []))
    expect(having('love')).toEqual(['Aq’ab’al', 'B’atz’', 'Aj', 'Tz’ikin'])
    expect(having('money')).toEqual(['Aq’ab’al', 'K’at', 'Kame', 'Toj', 'B’atz’', 'Aj', 'I’x', 'Tz’ikin', 'Ajmaq', 'No’j'])
    expect(having('family')).toEqual(['E', 'Aj', 'Kawoq'])
  })
  it('says nothing about illness, death or crime, and calls no day bad', () => {
    for (const t of texts) {
      expect(t.en).not.toMatch(/\bdeath|\bdie|\bill(ness)?\b|health|accident|suffer|violen|enem|jealous|envy|crime|\bbad day|avoid|unlucky|best day/i)
      expect(t.th.replace('ปู่ย่าตายาย', '')).not.toMatch(/ตาย|เจ็บ|ป่วย|สุขภาพ|อุบัติเหตุ|ศัตรู|วันไม่ดี|ห้าม/)
      expect(t.th).toMatch(/[ก-๙]/)
      expect(t.th).not.toMatch(/[A-Za-z,—]/)
    }
  })
})
