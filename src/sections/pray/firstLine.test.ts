import { describe, expect, it } from 'vitest'
import { PLACES } from './data.ts'
import { THAI_END, firstLine } from './firstLine.ts'
import { FIRST_VISIT, VISIT_KINDS, visitKindOf } from './firstVisit.ts'

describe('the first line of a place, for its card', () => {
  it('is the start of the text, whole and short, in both languages', () => {
    for (const p of PLACES) {
      const { en, th } = firstLine(p)
      expect(p.why.en.startsWith(en), p.id).toBe(true)
      expect(p.why.th.startsWith(th), p.id).toBe(true)
      expect(en, p.id).toMatch(/[.!?][”’)]?$/)
      expect(en.length, `${p.id}: ${en}`).toBeLessThan(230)
      expect(th.length, `${p.id}: ${th}`).toBeLessThan(150)
      expect(th, p.id).not.toMatch(/(และ|หรือ|ซึ่ง|เพราะ|เมื่อ|ชื่อ)$/)
    }
  })
  it('has the ends written down in the text itself', () => {
    for (const [id, end] of Object.entries(THAI_END)) expect(PLACES.find((p) => p.id === id)?.why.th, id).toContain(end)
  })
  it('takes the next sentence along when the first is only a few words', () => {
    const line = (en: string) => firstLine({ id: 'x', why: { en, th: 'ก' } }).en
    expect(line('Rakhang means bell. A bell carries far, so people ask to be well known. And more.')).toBe('Rakhang means bell. A bell carries far, so people ask to be well known.')
    expect(line('People come here to ask for work and for money in business. They bring roses.')).toBe('People come here to ask for work and for money in business.')
    expect(line('Mt. Phousi rises in the middle of the old town by the river. It has steps.')).toBe('Mt. Phousi rises in the middle of the old town by the river.')
  })
  it('no longer repeats what a birth-year tower is', () => {
    expect(PLACES.filter((p) => /12 animal years/.test(p.why.en))).toEqual([])
  })
})

describe('first time at a temple', () => {
  it('has short steps in both languages for every kind, and every kind is used', () => {
    expect(new Set(PLACES.map(visitKindOf).filter(Boolean))).toEqual(new Set(VISIT_KINDS))
    for (const k of VISIT_KINDS) {
      const { steps, sources } = FIRST_VISIT[k]
      expect(steps.length).toBeGreaterThan(3)
      expect(steps.length).toBeLessThan(6)
      for (const s of steps) expect(s.th, s.th).not.toMatch(/[A-Za-z—,]/)
      for (const s of sources) expect(s.url).toMatch(/^https:/)
    }
  })
  it('leaves out the places that have only one of their kind', () => {
    expect(PLACES.filter((p) => !visitKindOf(p)).map((p) => p.id).sort()).toEqual(['golden-temple-amritsar', 'quiapo-church', 'sriracha-shinto-shrine'])
  })
})
