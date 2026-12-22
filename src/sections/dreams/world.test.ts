// The dreams of the rest of the world (J104): calm, said in both languages, with their place and time, and only one note on numbers.
import { describe, expect, it } from 'vitest'
import type { Both } from '../content.types.ts'
import { DREAMS } from './data.ts'
import WORLD from './world.ts'

const said: [string, Both][] = [
  ...WORLD.readings.map((r) => [`${r.dream} ${r.tradition}`, r.says] as [string, Both]),
  ...WORLD.dreams.flatMap((d) => [[d.id, d.calm], ...d.readings.map((r) => [`${d.id} ${r.tradition}`, r.says])] as [string, Both][]),
  ...WORLD.shared.map((s) => [`shared ${s.dream}`, s.says] as [string, Both]),
  ...WORLD.notes.map((n) => [n.id, n.says] as [string, Both]),
]

describe('dreams of the rest of the world', () => {
  it('frightens nobody and keeps English letters out of the Thai', () => {
    expect(said.length).toBeGreaterThan(100)
    for (const [at, b] of said) {
      expect(b.en, at).not.toMatch(/—|\bdeath|\bdie\b|\bdying|illness|\bsick|disease|accident|\bblood|prison|\bcurse|\bwar\b/i)
      expect(b.th, at).not.toMatch(/[A-Za-z]|ความตาย|จะตาย|ป่วย|อุบัติเหตุ|เลือด|ติดคุก| ๆ|—/)
    }
  })
  it('says where and when each reading comes from, so an old book never reads as what a people says today', () => {
    for (const r of [...WORLD.readings, ...WORLD.dreams.flatMap((d) => d.readings)]) expect(r.where?.en, `${r.tradition} ${r.says.en}`).toBeTruthy()
  })
  it('compares only dreams that have the readings it names', () => {
    for (const s of WORLD.shared) for (const o of s.origins) expect(WORLD.readings.some((r) => r.dream === s.dream && r.tradition === o), `${s.dream} ${o}`).toBe(true)
  })
  it('has no dream of the app’s own twice, and a reading for each new one', () => {
    for (const d of WORLD.dreams) {
      expect(DREAMS.map((x) => x.id)).not.toContain(d.id)
      expect(d.readings.length, d.id).toBeGreaterThan(0)
      expect(d.names.en && d.names.th && d.calm.th).toBeTruthy()
    }
  })
  it('gives no lucky number but in the one note on Naples', () => {
    expect(WORLD.notes.filter((n) => /number/.test(n.id)).map((n) => n.id)).toEqual(['naples-numbers'])
    for (const [at, b] of said) if (at !== 'naples-numbers') expect(b.en, at).not.toMatch(/number|lottery/i)
  })
})
