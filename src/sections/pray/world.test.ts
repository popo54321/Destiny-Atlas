// The places of the rest of the world and the lucky spots (J102).
import { describe, expect, it } from 'vitest'
import { searchPlaces } from '../../pages/pray/search.ts'
import { filterPlaces, mapLink } from '../../pages/pray/filters.ts'
import { FIRST_SIX } from '../../systems/regions.ts'
import { COUNTRIES, COUNTRY_TABLE } from './countries.ts'
import { PLACES } from './data.ts'
import { firstLine } from './firstLine.ts'
import { visitKindOf } from './firstVisit.ts'
import { OVERSEAS_PLACES } from './overseas.ts'
import { thanksOf } from './thanks.ts'
import { traditionsOfPlace } from './traditions.ts'
import type { Both } from '../content.types.ts'
import type { Place } from './types.ts'
import WORLD from './world.ts'

const NEW: readonly Place[] = [...OVERSEAS_PLACES, ...WORLD.places]
const texts = (p: Place): Both[] => [p.names, p.region, p.deity, p.why, p.hours, p.fee, p.getThere, p.visitNote, ...p.howToPray, ...p.offerings, ...p.etiquette, ...(p.dont ?? []), ...(p.thanks ?? [])].filter((x): x is Both => !!x)

describe('places round the world', () => {
  it('has places from every part of the world, each known for a wish, with a way to do it and how to behave', () => {
    expect(WORLD.places.length).toBeGreaterThanOrEqual(25)
    for (const p of NEW) {
      expect(p.askFor.length, p.id).toBeGreaterThan(0)
      expect(new Set(p.askFor).size, p.id).toBe(p.askFor.length)
      expect(p.howToPray.length, p.id).toBeGreaterThan(0)
      expect(p.etiquette.length, p.id).toBeGreaterThan(0)
      expect(mapLink(p), p.id).toMatch(/query=\S+$/)
      const keys = [...p.sources, ...thanksOf(p).sources].map((s) => s.title + (s.by ?? ''))
      expect(new Set(keys).size, p.id).toBe(keys.length)
      for (const s of p.sources) expect(s.url, p.id).toMatch(/^https:\/\//)
    }
  })
  it('makes no promise about illness or having a baby in a new place', () => {
    for (const p of NEW) for (const w of ['health', 'children'] as const) expect(p.askFor, p.id).not.toContain(w)
  })
  it('is in Thai letters throughout, with no dash or comma', () => {
    for (const p of NEW) for (const x of texts(p)) expect(x.th.replace(/\d,\d/g, ''), p.id).not.toMatch(/[A-Za-z—,;]/)
  })
  it('gives each card a whole short line in both languages', () => {
    for (const p of NEW) {
      const { en, th } = firstLine(p)
      expect(en.length, `${p.id}: ${en}`).toBeLessThan(230)
      expect(th.length, `${p.id}: ${th}`).toBeLessThan(150)
      expect(th, p.id).not.toMatch(/(และ|หรือ|ซึ่ง|เพราะ|เมื่อ|ชื่อ|ถ้า)$/)
    }
  })
  it('offers no gods, first-visit steps or advice on vows at a lucky spot or a sacred rock', () => {
    const spots = NEW.filter((p) => p.kind === 'folk-spot' || p.kind === 'sacred-nature')
    expect(spots.length).toBeGreaterThan(15)
    for (const p of spots) {
      expect(visitKindOf(p), p.id).toBeNull()
      expect(thanksOf(p).common, p.id).toBe(false)
    }
    // Iemanjá's house is no Buddhist temple either.
    expect(visitKindOf(NEW.find((p) => p.id === 'casa-de-iemanja')!)).toBeNull()
  })
})

describe('the countries', () => {
  it('each have a name in both languages and words to search by, and at least one place but the Philippines', () => {
    const all = [...PLACES, ...WORLD.places]
    for (const c of COUNTRIES) {
      expect(COUNTRY_TABLE[c].th, c).toMatch(/^[฀-๿\s]+$/)
      const { found } = searchPlaces(all, COUNTRY_TABLE[c].en)
      if (c === 'philippines') expect(found).toEqual([])
      else expect(found.some((p) => p.country === c), c).toBe(true)
    }
  })
})

describe('whose a place is', () => {
  it('is known for every place, so that none is left out of both the list and the fold', () => {
    expect([...PLACES, ...WORLD.places].filter((p) => !traditionsOfPlace(p).length && p.id !== 'sriracha-shinto-shrine').map((p) => p.id)).toEqual([])
  })
  it('puts Shwedagon and its like in the rest of the world, and keeps Pashupatinath and Besakih with India too', () => {
    const of = (id: string) => traditionsOfPlace(PLACES.find((p) => p.id === id)!)
    expect(of('shwedagon-pagoda')).toEqual(['burmese'])
    expect(of('kyaiktiyo-golden-rock')).toEqual(['burmese', 'mon'])
    expect(of('chimi-lhakhang')).toEqual(['bhutanese'])
    expect(of('pashupatinath')).toContain('indian')
    expect(of('pura-besakih')).toEqual(expect.arrayContaining(['indian', 'balinese']))
    for (const p of OVERSEAS_PLACES) expect(traditionsOfPlace(p).every((o) => FIRST_SIX.includes(o)), p.id).toBe(true)
  })
})

describe('ask for anything', () => {
  it('has places in Thailand, Asia and further away, and is found by its words', () => {
    const all = filterPlaces([...PLACES, ...WORLD.places], null, 'anything')
    for (const id of ['wat-phothi-somphon', 'pura-besakih', 'eej-khad', 'miracle-tile-vilnius']) expect(all.map((p) => p.id)).toContain(id)
    for (const q of ['ขอได้ทุกเรื่อง', 'ขออะไรก็ได้', 'ask for anything']) expect(searchPlaces(PLACES, q).found.every((p) => p.askFor.includes('anything')), q).toBe(true)
  })
})

describe('the search in the rest of the world', () => {
  it('finds each place by its names in both languages', () => {
    for (const p of WORLD.places) for (const q of [p.names.en, p.names.th]) expect(searchPlaces(WORLD.places, q).found.map((x) => x.id), q).toContain(p.id)
  })
  it.each([['น้ำพุเทรวี่', 'trevi-fountain'], ['สอบ เยอรมนี', 'munich-lions'], ['bull', 'charging-bull'], ['ยืมเงินเจ้าแม่', 'ba-chua-kho-bac-ninh'], ['mongolia', 'eej-khad']])('%s', (q, id) => {
    expect(searchPlaces(WORLD.places, q).found.map((x) => x.id)).toContain(id)
  })
})
