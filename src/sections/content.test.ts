// The data of the list sections (charms, places to pray, signs): every entry is
// written in both languages and names its sources.
import { describe, expect, it } from 'vitest'
import { CHARM_RECIPES, STONES } from './charms/data.ts'
import { PLACES } from './pray/data.ts'
import { PRAY_WISHES } from './pray/types.ts'
import { SIGNS, UNDO_WAYS } from './signs/data.ts'
import { SIGN_TOPICS, TRADITIONS } from './signs/types.ts'
import type { Entry } from './content.types.ts'

const THAI = /[฀-๿]/
const ENTRIES: [string, readonly Entry[]][] = [
  ['stones', STONES],
  ['charm recipes', CHARM_RECIPES],
  ['places', PLACES],
  ['signs', SIGNS],
  ['ways to undo bad luck', UNDO_WAYS],
]

/** Every { en, th } pair inside a value. */
function pairs(v: unknown, out: { en: string; th: string }[] = []): { en: string; th: string }[] {
  if (Array.isArray(v)) for (const x of v) pairs(x, out)
  else if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>
    if (typeof o.en === 'string' && 'th' in o) out.push(o as { en: string; th: string })
    for (const x of Object.values(o)) pairs(x, out)
  }
  return out
}

describe('list section data', () => {
  it.each(ENTRIES)('%s: ids are unique, lower case, with sources', (_, list) => {
    const ids = list.map((e) => e.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const e of list) {
      expect(e.id).toMatch(/^[a-z0-9-]+$/)
      expect(e.sources.length, e.id).toBeGreaterThan(0)
      for (const s of e.sources) expect(s.title, e.id).toBeTruthy()
    }
  })

  it.each(ENTRIES)('%s: every text is in English and Thai', (_, list) => {
    for (const e of list)
      for (const p of pairs(e)) {
        expect(p.en.trim(), e.id).toBeTruthy()
        expect(p.th, `${e.id}: ${p.en}`).toMatch(THAI)
      }
  })

  it('points charm recipes at listed stones', () => {
    for (const r of CHARM_RECIPES) for (const x of r.stones) expect(STONES.map((s) => s.id), r.id).toContain(x.stone)
  })

  it('puts every place on the map', () => {
    for (const p of PLACES) {
      if (!p.at) continue
      expect(Math.abs(p.at.lat), p.id).toBeLessThanOrEqual(90)
      expect(Math.abs(p.at.lng), p.id).toBeLessThanOrEqual(180)
    }
  })

  it('fills the places to pray: Thailand first, then the rest of Asia, every topic covered', () => {
    expect(PLACES.length).toBeGreaterThanOrEqual(130)
    expect(PLACES.filter((p) => p.country === 'thailand').length).toBeGreaterThanOrEqual(90)
    expect(PLACES.filter((p) => p.country !== 'thailand').length).toBeGreaterThanOrEqual(40)
    const firstAbroad = PLACES.findIndex((p) => p.country !== 'thailand')
    expect(PLACES.slice(firstAbroad).every((p) => p.country !== 'thailand')).toBe(true)
    for (const p of PLACES) {
      expect(p.askFor.length, p.id).toBeGreaterThan(0)
      expect(new Set(p.askFor).size, p.id).toBe(p.askFor.length)
      expect(p.names.th, p.id).toMatch(THAI)
      expect(p.names.en, p.id).toMatch(/[A-Za-z]/)
      expect(p.sources.some((s) => s.url?.startsWith('https://')), p.id).toBe(true)
      expect(p.howToPray.length, p.id).toBeGreaterThan(0)
      expect(p.offerings.length, p.id).toBeGreaterThan(0)
      expect(p.etiquette.length, p.id).toBeGreaterThan(0)
      expect(p.visitNote.en, p.id).toMatch(/check/i)
      if (p.address) expect(p.address, p.id).not.toMatch(/unknown/i)
    }
    for (const w of PRAY_WISHES) expect(PLACES.filter((p) => p.askFor.includes(w)).length, w).toBeGreaterThanOrEqual(3)
  })

  it('fills the signs: every topic, readings from several traditions, a source with a link', () => {
    expect(SIGNS.length).toBeGreaterThanOrEqual(30)
    for (const t of SIGN_TOPICS) expect(SIGNS.filter((s) => s.topic === t).length, t).toBeGreaterThanOrEqual(5)
    for (const s of SIGNS) {
      expect(s.readings.length, s.id).toBeGreaterThan(0)
      expect(s.sources.some((x) => x.url?.startsWith('https://')), s.id).toBe(true)
      expect(s.names.th, s.id).toMatch(THAI)
      for (const tb of s.tables ?? []) for (const r of tb.rows) expect(r.cells.length, `${s.id}: ${r.label.en}`).toBe(tb.columns.length)
    }
    // Most signs are read by more than one tradition, side by side.
    expect(SIGNS.filter((s) => new Set(s.readings.map((r) => r.tradition)).size > 1).length).toBeGreaterThanOrEqual(SIGNS.length / 2)
    // Every tradition reads at least three signs, and Thai the most.
    const by = (t: string) => SIGNS.filter((s) => s.readings.some((r) => r.tradition === t)).length
    for (const t of TRADITIONS) expect(by(t), t).toBeGreaterThanOrEqual(3)
    expect(Math.max(...TRADITIONS.map(by))).toBe(by('thai'))
  })

  it('gives ways to undo bad luck for every tradition, each with steps and a linked source', () => {
    for (const t of TRADITIONS) expect(UNDO_WAYS.some((u) => u.tradition === t), t).toBe(true)
    for (const u of UNDO_WAYS) {
      expect(u.how.length, u.id).toBeGreaterThan(0)
      expect(u.sources.some((x) => x.url?.startsWith('https://')), u.id).toBe(true)
    }
  })
})
