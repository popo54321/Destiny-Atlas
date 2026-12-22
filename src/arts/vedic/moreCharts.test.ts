// The home, children, parents and study charts, and the box about ดวงไทย (ROADMAP J95).
import { describe, expect, it } from 'vitest'
import { thaiIndianSplit } from '../../calendar/gooddays/thaiIndian.ts'
import { MORE_CHARTS, moreBorder, moreSign } from './moreCharts.ts'
import { MORE_CHARTS_WORDS } from './moreChartsWords.ts'
import { THAI_DIFFERS } from './thaiDiffersWords.ts'
import { vedicText } from './reading.ts'
import { vedicChart } from './vedic.ts'

const A = vedicChart({ utcMillis: Date.UTC(1994, 3, 15, 2, 31), timeKnown: true, latitude: 13.75, longitude: 100.5, timeZone: 'Asia/Bangkok', offsetMinutes: 420 })
/** The signs of the parts of a sign, by the middle of each part. */
const row = (chart: (typeof MORE_CHARTS)[number], sign: number, parts: number) => Array.from({ length: parts }, (_, i) => moreSign(chart, sign * 30 + ((i + 0.5) * 30) / parts))

describe('the four further charts follow Parashara', () => {
  it('counts from where the book says', () => {
    // D4: the sign, then the 4th, 7th and 10th from it.
    expect(row('d4', 0, 4)).toEqual([0, 3, 6, 9])
    expect(row('d4', 7, 4)).toEqual([7, 10, 1, 4])
    // D7: Aries (odd) from itself, Taurus (even) from the 7th from it, Scorpio.
    expect(row('d7', 0, 7)).toEqual([0, 1, 2, 3, 4, 5, 6])
    expect(row('d7', 1, 7)).toEqual([7, 8, 9, 10, 11, 0, 1])
    // D12: from the sign itself.
    expect(row('d12', 11, 12)).toEqual([11, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
    // D24: odd signs from Leo, even signs from Cancer, twice round.
    expect(row('d24', 2, 24).slice(0, 13)).toEqual([4, 5, 6, 7, 8, 9, 10, 11, 0, 1, 2, 3, 4])
    expect(row('d24', 3, 24)[0]).toBe(3)
  })
  it('takes the unrounded longitude at an edge', () => {
    expect(moreSign('d4', 7.4999999)).toBe(0)
    expect(moreSign('d4', 7.5)).toBe(3)
    expect(moreSign('d7', 29.9999999)).toBe(6)
    expect(moreSign('d12', 359.9999999)).toBe(10)
    expect(moreSign('d12', 360)).toBe(0)
  })
  it('says what five minutes would change, and nothing without a birth time', () => {
    // A part of D24 is 1.25°, and five minutes move the rising sign by about that: it nearly always changes.
    const { earlier, later } = moreBorder(A, 'd24')
    expect(earlier !== null || later !== null).toBe(true)
    const noTime = vedicChart({ utcMillis: Date.UTC(1994, 3, 15, 5), timeKnown: false, latitude: 13.75, longitude: 100.5, timeZone: 'Asia/Bangkok', offsetMinutes: 420 })
    for (const k of MORE_CHARTS) expect(moreBorder(noTime, k)).toEqual({ earlier: null, later: null })
  })
  it('never says whether or how many children someone will have', () => {
    for (const lang of ['en', 'th'] as const) {
      const w = MORE_CHARTS_WORDS[lang]
      expect([w.about.d7, w.you.d7('x')].join(' ')).not.toMatch(/how many|will have|number of|have a (child|baby)|fertil|pregnan|กี่คน|มีลูก|จำนวน|บุตร|ตั้งครรภ์|มีบุตร/)
    }
    expect(vedicText(A)).toContain('D7 (how they get on with children; it says nothing about having any): Lagna ')
  })
})

describe('beside ดวงไทย', () => {
  it('compares the same things in both languages, with no English letters in the Thai', () => {
    expect(THAI_DIFFERS.th.rows.length).toBe(THAI_DIFFERS.en.rows.length)
    expect(JSON.stringify(Object.values(THAI_DIFFERS.th).flatMap((x) => (Array.isArray(x) ? x.flatMap((r) => Object.values(r)) : [x])))).not.toMatch(/[A-Za-z]/)
  })
  it('explains only a day on which one says good and the other says avoid', () => {
    expect(thaiIndianSplit([{ art: 'thai', grade: 'Good' }, { art: 'vedic', grade: 'Avoid' }], 'en')).toContain('Neither is wrong')
    expect(thaiIndianSplit([{ art: 'thai', grade: 'Avoid' }, { art: 'vedic', grade: 'Excellent' }], 'th')).toContain('ไม่มีดวงไหนผิด')
    expect(thaiIndianSplit([{ art: 'thai', grade: 'Fair' }, { art: 'vedic', grade: 'Avoid' }], 'en')).toBeNull()
    expect(thaiIndianSplit([{ art: 'vedic', grade: 'Avoid' }], 'en')).toBeNull()
  })
})
