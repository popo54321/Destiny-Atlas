import { describe, expect, it } from 'vitest'
import { FAMILIES, GROUPS } from './groups.ts'
import { GROUPS_TH } from './groups.th.ts'
import { OLD_FAMILIES, ORIGINS, REGIONS, regionsWith, type OriginId } from './regions.ts'

const IDS = Object.keys(ORIGINS) as OriginId[]

describe('peoples and regions', () => {
  it('names the six cultures as the rest of the app does', () => {
    for (const g of GROUPS) expect(ORIGINS[g.id]).toMatchObject({ name: { en: g.name, th: GROUPS_TH[g.id].name }, native: g.native })
  })
  it('finds every people under one region, and leaves an empty region out', () => {
    const shown = regionsWith(IDS)
    expect(shown.flatMap((r) => r.origins).sort()).toEqual([...IDS].sort())
    expect(shown.map((r) => r.region.id)).toEqual(['east', 'southseasia', 'highasia', 'west', 'americaspacific'])
    expect(regionsWith(GROUPS.map((g) => g.id)).map((r) => r.region.id)).toEqual(['east', 'southseasia', 'west'])
    expect(new Set(REGIONS.map((r) => r.id)).size).toBe(6)
  })
  it('has every name in both languages, and shows a people only with real cultures', () => {
    for (const x of [...REGIONS, ...Object.values(ORIGINS)]) for (const s of [x.name.en, x.name.th]) expect(s.trim()).not.toBe('')
    for (const o of Object.values(ORIGINS)) for (const c of o.withCultures) expect(GROUPS.some((g) => g.id === c)).toBe(true)
  })
  it('keeps what an old saved family meant, for good', () => {
    for (const f of FAMILIES) if (OLD_FAMILIES[f.id]) expect(f.groups).toEqual(OLD_FAMILIES[f.id])
    expect(OLD_FAMILIES).toEqual({ east: ['chinese', 'korean', 'japanese'], south: ['indian', 'thai'], west: ['western'] })
  })
})
