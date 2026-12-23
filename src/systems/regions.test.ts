import { describe, expect, it } from 'vitest'
import { FAMILIES, GROUPS } from './groups.ts'
import { GROUPS_TH } from './groups.th.ts'
import { OLD_FAMILIES, ORIGINS, ORIGIN_NAMES, REGIONS, originRank, originsIn, regionsWith, shownWith, type OriginId } from './regions.ts'

const IDS = Object.keys(ORIGINS) as OriginId[]

describe('peoples and regions', () => {
  it('names the cultures with an art as the rest of the app does', () => {
    for (const g of GROUPS) expect(ORIGINS[g.id]).toMatchObject({ name: { en: g.name, th: GROUPS_TH[g.id].name }, native: g.native })
  })
  it('finds every people under one region, and leaves an empty region out', () => {
    const shown = regionsWith(IDS)
    expect(shown.flatMap((r) => r.origins).sort()).toEqual([...IDS].sort())
    expect(shown.map((r) => r.region.id)).toEqual(['east', 'southseasia', 'highasia', 'mideastafrica', 'west', 'americaspacific'])
    expect(regionsWith(GROUPS.map((g) => g.id)).map((r) => r.region.id)).toEqual(['east', 'southseasia', 'highasia', 'west'])
    expect(new Set(REGIONS.map((r) => r.id)).size).toBe(6)
  })
  it('lists the peoples of a page once each, the first six before any other', () => {
    expect(IDS.slice(0, 6)).toEqual(['thai', 'chinese', 'japanese', 'korean', 'indian', 'western'])
    expect(originsIn(['maya', 'western', 'thai', 'western'])).toEqual(['thai', 'western', 'maya'])
    expect(originRank('maya')).toBeGreaterThan(originRank('western'))
    expect(originRank('martian' as OriginId)).toBe(IDS.length)
    expect([ORIGIN_NAMES.en.maya, ORIGIN_NAMES.th.maya]).toEqual(['Maya', 'ชาวมายา'])
  })
  it('shows an entry with its peoples, the cultures they come under and any it names itself', () => {
    expect(shownWith({ origins: ['lithuanian'] })).toEqual(['lithuanian', 'western'])
    expect(shownWith({ origins: ['turkish'] })).toEqual(['turkish'])
    expect(shownWith({ origins: ['turkish'], withCultures: ['western'] })).toEqual(['turkish', 'western'])
  })
  it('never loses or renames an id: saved choices and links may hold one', () => {
    expect(IDS).toEqual(expect.arrayContaining(['thai', 'chinese', 'japanese', 'korean', 'indian', 'western', 'burmese', 'javanese', 'balinese', 'tibetan', 'mongolian', 'lithuanian', 'latvian', 'ancient-greek', 'medieval-europe', 'maya', 'turkish', 'greek', 'iranian']))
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
