// What J32 added to the dreams: the choices inside a dream, other countries, and after a bad dream.
import { describe, expect, it } from 'vitest'
import { BAD_DREAM_CUSTOMS, HSE, SANOOK_UNDO, THAI_UNDO } from './after.ts'
import { DREAM_CHOICES } from './choices/index.ts'
import { COUNTRY_READINGS } from './countries.ts'
import { DREAMS } from './data.ts'
import type { Both } from '../content.types.ts'

const ids = new Set(DREAMS.map((d) => d.id))
/** Every text a reader can see, with where it is. */
const texts: [string, Both][] = [
  ...Object.entries(DREAM_CHOICES).flatMap(([id, d]) => d.choices.flatMap((c) => [[`${id} ${c.id}`, c.label] as [string, Both], ...Object.values(c.says).map((r) => [`${id} ${c.id}`, r.says] as [string, Both])])),
  ...Object.entries(COUNTRY_READINGS).flatMap(([id, l]) => l.map((c) => [id, c.says] as [string, Both])),
  ...BAD_DREAM_CUSTOMS.flatMap((c) => [c.names, c.why, ...c.how, ...(c.quote ? [c.quote.means] : [])].map((b) => [c.id, b] as [string, Both])),
  ...Object.entries(THAI_UNDO).map(([id, b]) => [id, b] as [string, Both]),
]

describe('what happened in it?', () => {
  it('belongs to dreams we have, with at least two choices each and no id twice', () => {
    for (const [id, d] of Object.entries(DREAM_CHOICES)) {
      expect(ids.has(id), id).toBe(true)
      expect(d.choices.length, id).toBeGreaterThan(1)
      expect(new Set(d.choices.map((c) => c.id)).size, id).toBe(d.choices.length)
    }
  })
  it('has a reading for every choice, and the book’s own line for every Chinese one', () => {
    for (const [id, d] of Object.entries(DREAM_CHOICES))
      for (const c of d.choices) {
        expect(Object.keys(c.says).length, `${id} ${c.id}`).toBeGreaterThan(0)
        for (const [book, r] of Object.entries(c.says)) {
          if (book === 'chinese') expect(r.lines?.length, `${id} ${c.id}`).toBeGreaterThan(0)
          else expect(r.lines, `${id} ${c.id}`).toBeUndefined()
          for (const l of r.lines ?? []) expect(l).toMatch(/^[\u4e00-\u9fff]{4,9}$/)
        }
      }
  })
  it('names a source for every tradition it quotes', () => {
    for (const [id, d] of Object.entries(DREAM_CHOICES)) {
      const dream = DREAMS.find((x) => x.id === id)!
      const by = [...dream.sources, ...(d.sources ?? []), ...(COUNTRY_READINGS[id]?.flatMap((c) => c.sources) ?? [])].map((s) => s.url ?? '')
      const needs = { chinese: /wikisource/, western: /gutenberg/, thai: /thairath|sanook|amarin|wongnai|pptv|thethaiger|central/, korean: /korea|khan|encykorea/, indian: /wisdomlib/, islamic: /quran/, japanese: /wikipedia/ }
      for (const c of d.choices) for (const book of Object.keys(c.says) as (keyof typeof needs)[]) expect(by.some((u) => needs[book].test(u)), `${id} ${c.id} ${book}`).toBe(true)
    }
  })
})

describe('other countries and after a bad dream', () => {
  it('has a source with a page to open for each', () => {
    for (const [id, l] of Object.entries(COUNTRY_READINGS)) {
      expect(ids.has(id), id).toBe(true)
      expect(new Set(l.map((c) => c.tradition)).size, id).toBe(l.length)
      for (const c of l) expect(c.sources.every((s) => s.url?.startsWith('https://')), id).toBe(true)
    }
    for (const c of BAD_DREAM_CUSTOMS) expect(c.source.url, c.id).toMatch(/^https:/)
    expect(HSE.url).toMatch(/^https:/)
    expect(SANOOK_UNDO.url).toMatch(/^https:/)
    for (const id of Object.keys(THAI_UNDO)) expect(ids.has(id), id).toBe(true)
  })
  it('says something in both languages, with nothing frightening', () => {
    for (const [where, b] of texts) {
      expect(b.en.trim() && b.th.trim(), where).toBeTruthy()
      expect(b.en, where).not.toMatch(/—|will die|fatal|curse|doom/i)
      expect(b.th, where).not.toMatch(/[A-Za-z]|หายนะ|ความตาย|แน่ๆ|จะตาย|หมายถึงตาย| ๆ/)
    }
  })
})
