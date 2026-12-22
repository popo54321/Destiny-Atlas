// The charms, stones and home customs of the rest of the world (J103): what sections/world.test.ts can't
// know. Thai lines stay in Thai letters, every charm can be used by someone who knows nothing of it, and
// nothing sends a reader to buy a part of an animal, coral or a wild plant.
import { describe, expect, it } from 'vitest'
import { ORIGINS } from '../systems/regions.ts'
import charms from './charms/world.ts'
import house from './house/world.ts'
import type { Both } from './content.types.ts'

function texts(v: unknown, out: Both[] = []): Both[] {
  if (Array.isArray(v)) for (const x of v) texts(x, out)
  else if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>
    if (typeof o.en === 'string' && typeof o.th === 'string') out.push(o as unknown as Both)
    for (const [k, x] of Object.entries(o)) if (k !== 'sources') texts(x, out)
  }
  return out
}

describe('the world’s charms, stones and home customs', () => {
  const all = [...charms.charms, ...charms.stones, ...house.tips]
  it('covers every region', () => {
    const regions = (os: string[]) => [...new Set(os.map((o) => ORIGINS[o as keyof typeof ORIGINS].region))].sort()
    expect(regions(charms.charms.map((c) => c.origins[0]))).toEqual(['americaspacific', 'highasia', 'mideastafrica', 'southseasia', 'west'])
    expect(regions(house.tips.map((t) => t.tradition))).toEqual(['americaspacific', 'highasia', 'mideastafrica', 'southseasia', 'west'])
  })
  it('has no English letters in a Thai line, AD and never CE, and no Thai full stop or dash', () => {
    for (const e of all) for (const t of texts(e)) {
      expect(t.th, e.id).not.toMatch(/[A-Za-z]|—/)
      expect(t.en, e.id).not.toMatch(/\b(CE|BCE)\b/)
    }
  })
  it('says how to start and look after each charm, and gives words to find it by in both languages', () => {
    for (const c of charms.charms) {
      for (const part of [c.place, c.firstUse, c.care]) expect(part.length, c.id).toBeGreaterThan(0)
      expect(new Set(c.uses).size, c.id).toBe(c.uses.length)
      expect(c.search?.some((x) => /[a-z]/.test(x)) && c.search.some((x) => /[฀-๿]/.test(x)), c.id).toBe(true)
    }
  })
  it('names coral, ivory and the wild plants only to say leave them', () => {
    for (const c of [...charms.charms, ...charms.stones]) for (const l of texts(c)) {
      expect(l.en, c.id).not.toMatch(/ivory|\b(tooth|teeth|claws?|fur|feathers?|horn|bones?|tortoiseshell)\b/i)
      if (/coral|wild/i.test(l.en)) expect(l.en, c.id).toMatch(/never pick it|leave (the coral ones|wild ones)/i)
    }
  })
})
