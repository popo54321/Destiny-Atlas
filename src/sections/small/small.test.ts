// The small arts (ROADMAP J44): เลข ๗ ตัว against its book's worked examples, and the Maya day against
// dates others have published.
import { describe, expect, it } from 'vitest'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { chartFor } from '../../people/personChart.ts'
import { nextMayaDay, mayaDay, sameMayaDay, EIGHT_BATZ } from './tzolkin.ts'
import { DAY_SIGNS, TZOLKIN_SOURCES } from './tzolkinText.ts'
import { monthNumber, nineRows, sevenGrid, sevenLines, sevenOf, yearNumber } from './sevenNumbers.ts'
import { LATE_PLACES, PLACES, SEVEN_SOURCES, SUMS } from './sevenText.ts'

const d = (year: number, month: number, day: number) => ({ year, month, day })
const n = (s: string) => [...s].map(Number)

describe('เลข ๗ ตัว', () => {
  it('sets the three rows as the book’s examples do', () => {
    // Sunday, month 2, ขาล; Monday, month 5, ชวด; Thursday, month 9, กุน.
    expect(sevenGrid(1, 2, 3)).toEqual({ day: n('1234567'), month: n('2345671'), year: n('3456712'), sums: [6, 9, 12, 15, 18, 14, 10] })
    // The second example prints 12 for its fifth column, a slip: 6 + 2 + 5 is 13, and the seven always add up to 84.
    expect(sevenGrid(2, 5, 1)).toEqual({ day: n('2345671'), month: n('5671234'), year: n('1234567'), sums: [8, 11, 14, 10, 13, 16, 12] })
    expect(sevenGrid(5, 9, 12)).toEqual({ day: n('5671234'), month: n('2345671'), year: n('5671234'), sums: [12, 15, 18, 7, 10, 13, 9] })
  })
  it('starts months 8 to 12 and the animals from มะแม again at 1', () => {
    expect([7, 8, 9, 10, 11, 12].map(monthNumber)).toEqual([7, 1, 2, 3, 4, 5])
    expect([7, 8, 9, 10, 11, 12].map(yearNumber)).toEqual([7, 1, 2, 3, 4, 5])
  })
  it('reads a number across the rows as the book’s first example does', () => {
    // "เลข 1 ฐานวันตก อัตตะ ฐานเดือนตก ปัตนิ ฐานปีตก ทาสี".
    const [one, two] = sevenLines(sevenGrid(1, 2, 3))
    expect(one.places.map((p) => p.term)).toEqual(['อัตตะ', 'ปัตนิ', 'ทาสี'])
    expect(one.tone).toBe('good')
    expect(two.places.map((p) => p.term)).toEqual(['หินะ', 'ตนุ', 'ทาสา'])
    expect(two.tone).toBe('mostly')
  })
  it('places every number once in each row, for every birth', () => {
    for (let w = 1; w <= 7; w++)
      for (let m = 1; m <= 12; m++)
        for (let a = 1; a <= 12; a++) {
          const lines = sevenLines(sevenGrid(w, m, a))
          expect(lines.flatMap((l) => l.places).filter((p) => p.care)).toHaveLength(4)
          for (const l of lines) expect(l.places.every(Boolean)).toBe(true)
        }
  })
  it('counts the day from 06:00, the month from the new moon and the year from month 5', () => {
    const at = (date: string, time?: string) => sevenOf(chartFor({ ...DEFAULT_FORM, date, time: time ?? '12:00', timeUnknown: !time }).chart!)
    const day = at('1994-04-15', '09:31')
    expect([day.weekday, day.lunar.month, day.animal, day.dayBefore]).toEqual([6, 5, 11, false])
    expect([at('1994-04-15', '05:59').weekday, at('1994-04-15', '05:59').dayBefore]).toEqual([5, true])
    expect(at('1994-04-15').weekday).toBe(6)
    // The animal changes with ขึ้น 1 ค่ำ เดือน 5, 11 April in 1994, and not at Songkran.
    expect(at('1994-04-10').animal).toBe(10)
    expect(at('1994-04-11').animal).toBe(11)
  })
  it('sets all nine rows as the published example does (J79)', () => {
    // 26 February 2520, 22:49: Saturday, month 4, มะโรง (7dara, "เลข 7 ตัว 9 ฐาน").
    const me = sevenOf(chartFor({ ...DEFAULT_FORM, date: '1977-02-26', time: '22:49', timeUnknown: false }).chart!)
    expect(nineRows(me.grid)).toEqual([n('7123456'), n('4567123'), n('5671234'), [16, 12, 15, 11, 7, 10, 13], n('2514736'), n('4321765'), n('1642753'), n('2753164'), n('5724613')])
  })
  it('has each number once in rows 8 and 9, and words for every total, for every birth', () => {
    for (let w = 1; w <= 7; w++)
      for (let m = 1; m <= 7; m++)
        for (let a = 1; a <= 7; a++) {
          const rows = nineRows(sevenGrid(w, m, a))
          for (const i of [7, 8]) expect([...rows[i]].sort()).toEqual([1, 2, 3, 4, 5, 6, 7])
          for (const s of rows[3]) expect(SUMS[s], String(s)).toBeTruthy()
        }
    expect(Object.entries(SUMS).filter(([, s]) => s.care).map(([k]) => Number(k))).toEqual([3, 7, 8, 10, 12, 20])
    for (const x of [...Object.values(SUMS).map((s) => s.says.th), ...Object.values(LATE_PLACES).flat().map((p) => p.area.th)]) expect(x).not.toMatch(/[A-Za-z,—]|ตาย|เจ็บ|ป่วย|คดี|อุบัติเหตุ/)
  })
  it('has 21 places in both languages, four of them asking for care', () => {
    const all = Object.values(PLACES).flat()
    expect(all).toHaveLength(21)
    expect(all.filter((p) => p.care).map((p) => p.term)).toEqual(['หินะ', 'อริ', 'มรณะ', 'พยายะ'])
    for (const p of all) {
      expect(`${p.area.th}${p.tip.th}`).not.toMatch(/[A-Za-z,—]|ตาย/)
      expect(p.tip.en).toMatch(/\.$/)
    }
  })
})

describe('the Maya day', () => {
  const name = (y: number, m: number, day: number) => {
    const x = mayaDay(d(y, m, day))
    return `${x.number} ${DAY_SIGNS[x.sign].yucatec}`
  }
  it('gives the published dates', () => {
    expect(name(2012, 12, 21)).toBe('4 Ajaw') // 13.0.0.0.0
    expect(name(-3113, 8, 11)).toBe('4 Ajaw') // 11 August 3114 BC, the start of the count
    expect(name(2026, 12, 21)).toBe('8 B’en') // 13.0.14.3.13, as Wikipedia gives it for the day
    expect(name(2025, 1, 18)).toBe('8 Chuwen') // Waqxaqib' B'atz', Guatemala's state news agency
    expect(name(2025, 10, 5)).toBe('8 Chuwen') // the next two, as the daykeepers' group Saq' B'e lists them
    expect(name(2026, 6, 22)).toBe('8 Chuwen')
  })
  it('comes round after 260 days', () => {
    expect(nextMayaDay(EIGHT_BATZ, d(2025, 1, 18))).toEqual(d(2025, 10, 5))
    expect(nextMayaDay(EIGHT_BATZ, d(2026, 12, 22))).toEqual(d(2027, 3, 9))
    const born = mayaDay(d(1994, 4, 15))
    expect(mayaDay(nextMayaDay(born, d(2026, 12, 22)))).toEqual(born)
  })
  it('knows the day itself, and the days beside it (J74)', () => {
    const born = mayaDay(d(1994, 4, 15))
    expect([11, 12, 13].map((day) => sameMayaDay(born, mayaDay(d(2027, 1, day))))).toEqual([false, true, false])
    expect(nextMayaDay(born, d(2027, 1, 12))).toEqual(d(2027, 9, 29))
    expect(sameMayaDay(EIGHT_BATZ, mayaDay(d(2027, 3, 9)))).toBe(true)
  })
  it('has twenty signs in both languages', () => {
    expect(new Set(DAY_SIGNS.map((s) => s.kiche)).size).toBe(20)
    expect(new Set(DAY_SIGNS.map((s) => s.thai)).size).toBe(20)
    for (const s of DAY_SIGNS) {
      expect(`${s.thai}${s.sign.th}${s.day.th}${s.born.th}`, s.kiche).not.toMatch(/[A-Za-z,—]/)
      expect(`${s.day.en}${s.born.en}`, s.kiche).not.toMatch(/\bdeath|suffer|evil\b|\bill(ness)?\b|health|accident/i)
      expect(`${s.day.th}${s.born.th}`, s.kiche).not.toMatch(/เจ็บ|ป่วย|สุขภาพ|อุบัติเหตุ|เดินทางปลอดภัย/)
    }
  })
  it('names its sources', () => {
    for (const s of [...TZOLKIN_SOURCES, ...SEVEN_SOURCES]) expect(s.url).toMatch(/^https?:\/\//)
  })
})
