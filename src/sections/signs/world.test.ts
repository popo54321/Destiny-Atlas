// The signs of the rest of the world (J104): kind, in both languages, findable, and with nothing twice.
import { describe, expect, it } from 'vitest'
import { searchSigns, withReadings } from '../../pages/signs/filters.ts'
import type { Both } from '../content.types.ts'
import { SIGNS } from './data.ts'
import { MOLES } from './moles.ts'
import WORLD from './world.ts'

const THAI = /[฀-๿]/
const said: [string, Both][] = [
  ...WORLD.readings.map((r) => [`${r.sign} ${r.tradition}`, r.meaning] as [string, Both]),
  ...WORLD.signs.flatMap((s) => [[s.id, s.names], ...(s.known ? [[s.id, s.known]] : []), ...s.readings.map((r) => [`${s.id} ${r.tradition}`, r.meaning])] as [string, Both][]),
  ...WORLD.undo.flatMap((u) => [u.names, u.what, ...u.how].map((b) => [u.id, b] as [string, Both])),
  ...WORLD.moles.map((m) => [`mole ${m.place}`, m.text] as [string, Both]),
]

describe('signs of the rest of the world', () => {
  it('frightens nobody and keeps English letters out of the Thai', () => {
    expect(said.length).toBeGreaterThan(100)
    for (const [at, b] of said) {
      expect(b.en, at).not.toMatch(/—|\bdeath|\bdie\b|\bdying|illness|\bsick|disease|\bblood\b|\bcurse|lazy|glutton|steal/i)
      expect(b.th, at).not.toMatch(/[A-Za-z]|ความตาย|จะตาย|ป่วย|อุบัติเหตุ|ขี้เกียจ| ๆ|—/)
    }
  })
  it('adds one reading a people to a sign the app has', () => {
    const keys = WORLD.readings.map((r) => `${r.sign} ${r.tradition}`)
    expect(keys.filter((k, i) => keys.indexOf(k) !== i)).toEqual([])
    for (const s of WORLD.signs) expect(new Set(s.readings.map((r) => r.tradition)).size, s.id).toBe(s.readings.length)
  })
  it('names each source once on a sign', () => {
    for (const s of [...withReadings(SIGNS, WORLD.readings), ...WORLD.signs]) expect(new Set(s.sources.map((x) => x.title + (x.by ?? ''))).size, s.id).toBe(s.sources.length)
  })
  it('is found by its own words in both languages', () => {
    for (const s of WORLD.signs) {
      const words = s.search ?? []
      expect(words.some((w) => THAI.test(w)) && words.some((w) => /[a-z]/.test(w)), s.id).toBe(true)
      for (const w of [words.find((x) => /[a-z]/.test(x))!, words.find((x) => THAI.test(x))!]) expect(searchSigns(WORLD.signs, w).found.map((x) => x.id), w).toContain(s.id)
    }
  })
  it('puts a mole reading only on a place the drawing has, once', () => {
    const places = WORLD.moles.map((m) => m.place)
    for (const p of places) expect(MOLES.map((m) => m.id)).toContain(p)
    expect(new Set(places).size).toBe(places.length)
  })
})
