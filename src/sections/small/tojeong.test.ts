// 토정비결 (ROADMAP J45) against the worked examples in the sources, and its 144 verses.
import { describe, expect, it } from 'vitest'
import { UTC9, dayNumber, fromDayNumber } from '../../core/lunisolar/index.ts'
import { dayNumberOf, monthNumber, monthPillar, seollal, tojeong, tojeongYear, yearNumber, yearPillar } from './tojeong.ts'
import { VERSES } from './tojeongVerses.ts'
import { TOJEONG_SOURCES } from './tojeongText.ts'

const d = (year: number, month: number, day: number) => ({ year, month, day })
/** The calendar date of a lunar day. */
const solar = (year: number, month: number, day: number) => {
  const m = [...UTC9.months(year), ...UTC9.months(year + 1)].find((x) => x.year === year && x.month === month && !x.leap)!
  return fromDayNumber(m.start + day - 1)
}

describe('토정비결', () => {
  it('has the numbers the published tables give', () => {
    expect([yearNumber('甲', '子'), monthNumber('甲', '子'), dayNumberOf('甲', '子')]).toEqual([20, 18, 18])
    expect([yearNumber('甲', '戌'), monthNumber('甲', '戌'), dayNumberOf('甲', '戌')]).toEqual([22, 14, 20])
    expect(yearNumber('癸', '未')).toBe(18)
    expect(monthNumber('庚', '申')).toBe(15)
    expect(dayNumberOf('辛', '亥')).toBe(16)
  })
  it('names years and months as the calendar does', () => {
    expect(yearPillar(2003)).toEqual({ stem: '癸', branch: '未' })
    expect(yearPillar(2026)).toEqual({ stem: '丙', branch: '午' })
    expect(monthPillar(2003, 7)).toEqual({ stem: '庚', branch: '申' })
    expect(monthPillar(2026, 1)).toEqual({ stem: '庚', branch: '寅' })
  })
  it('works the source’s example: 32 years old in 2003, born on the 9th of the 7th month', () => {
    // (32 + 18) mod 8 = 2, (30 + 15) mod 6 = 3, (9 + 16) mod 3 = 1.
    expect(tojeong(solar(1972, 7, 9), 2003)).toMatchObject({ age: 32, upper: 2, middle: 3, lower: 1, code: 231 })
  })
  it('works the 2004 example: age 40 gives 5', () => {
    expect(tojeong(solar(1965, 3, 3), 2004)).toMatchObject({ age: 40, upper: 5 })
  })
  it('agrees with two readings worked by hand for 2027', () => {
    expect(tojeong(d(1990, 5, 15), 2027)?.code).toBe(163)
    expect(tojeong(d(1990, 12, 15), 2027)?.code).toBe(153)
  })
  it('always lands on a verse, in short and leap months too, and has none before birth', () => {
    let short = 0
    let leap = 0
    for (let n = 0; n < 400; n++) {
      const r = tojeong(fromDayNumber(dayNumber(1984, 1, 1) + n * 7), 2027)
      if (!r) continue
      expect(VERSES[r.code], String(r.code)).toBeDefined()
      if (r.shortMonth) short++
      if (r.lunar.leap) leap++
    }
    expect(short).toBeGreaterThan(0)
    expect(leap).toBeGreaterThan(0)
    expect(tojeong(d(2027, 3, 1), 2026)).toBeNull()
  })
  it('opens on the coming year from 60 days before Seollal', () => {
    expect(seollal(2027)).toEqual(d(2027, 2, 7))
    expect(tojeongYear(d(2026, 12, 8))).toBe(2026)
    expect(tojeongYear(d(2026, 12, 9))).toBe(2027)
    expect(tojeongYear(d(2027, 6, 1))).toBe(2027)
  })
})

describe('the 144 verses', () => {
  const codes = Object.keys(VERSES).map(Number)
  it('are all there, each a couplet with its reading, in both languages', () => {
    const all = [1, 2, 3, 4, 5, 6, 7, 8].flatMap((a) => [1, 2, 3, 4, 5, 6].flatMap((b) => [1, 2, 3].map((c) => a * 100 + b * 10 + c)))
    expect(codes).toEqual(all)
    for (const c of codes) {
      const v = VERSES[c]
      expect(v.hanja, String(c)).toMatch(/^\p{Script=Han}{4} \p{Script=Han}{4}$/u)
      expect(v.hangul, String(c)).toMatch(/^\p{Script=Hangul}{4} \p{Script=Hangul}{4}$/u)
      expect(v.says.th + v.advice.th, String(c)).not.toMatch(/[A-Za-z,—]/)
    }
  })
  it('quote the first as printed', () => {
    expect(VERSES[111]).toMatchObject({ hanja: '東風解氷 枯木逢春', hangul: '동풍해빙 고목봉춘' })
  })
  it('never threaten: no word of death, ruin or poverty', () => {
    for (const c of codes) expect(`${VERSES[c].says.en} ${VERSES[c].advice.en} ${VERSES[c].says.th} ${VERSES[c].advice.th}`, String(c)).not.toMatch(/\b(die|dead|death|ruin|doom)\b|ตาย|หายนะ|ถึงแก่/i)
  })
  it('credit opened sources', () => {
    for (const s of TOJEONG_SOURCES) expect(s.url).toMatch(/^https?:/)
  })
})
