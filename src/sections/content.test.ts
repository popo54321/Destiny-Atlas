// The data of the list sections (charms, places to pray, dream meanings, signs): every entry is
// written in both languages and names its sources.
import { describe, expect, it } from 'vitest'
import { CHARM_RECIPES, STONES } from './charms/data.ts'
import { CHARM_WISHES, STONE_COLOURS } from './charms/types.ts'
import { BRACELET_SRC, MAKING_SOURCES, WRIST_WAYS } from './charms/braceletGuide.ts'
import { CHARMS } from './charms/charmList.ts'
import { PLACES } from './pray/data.ts'
import { PRAY_WISHES } from './pray/types.ts'
import { TIPS } from './house/data.ts'
import houseWorld from './house/world.ts'
import { HOUSE_TOPICS } from './house/types.ts'
import { purposeById } from '../calendar/purposes.ts'
import { DREAMS, DREAM_TIMING } from './dreams/data.ts'
import { DREAM_THEMES } from './dreams/types.ts'
import { MILLER, ZHOU } from './dreams/sources.ts'
import { SIGNS, UNDO_WAYS } from './signs/data.ts'
import { SIGN_TOPICS } from './signs/types.ts'
import type { Entry } from './content.types.ts'

/** Places people visit to pay respects; nobody goes there to ask for one thing. */
const PILGRIMAGE = ['kashi-vishwanath', 'mahabodhi-bodh-gaya', 'sarnath', 'kushinagar', 'lumbini-maya-devi', 'boudhanath', 'temple-of-the-tooth-kandy', 'mahamuni-mandalay']
const THAI = /[฀-๿]/
const ENTRIES: [string, readonly Entry[]][] = [
  ['stones', STONES],
  ['charms', CHARMS],
  ['charm recipes', CHARM_RECIPES],
  ['places', PLACES],
  ['home tips', TIPS],
  ['dreams', DREAMS],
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

/** The traditions the app began with, which every topic must cover. A people that comes later may have a single entry. */
const SIX = ['thai', 'chinese', 'japanese', 'korean', 'indian', 'western'] as const
/** The four with home beliefs, in the order the tips stand in. */
const HOUSE_ORDER: readonly string[] = ['thai', 'chinese', 'indian', 'japanese', 'korean']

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

  it('gives each tradition\'s wrist custom for the bracelet in both languages, with a linked source', () => {
    expect(WRIST_WAYS.map((w) => w.culture)).toEqual(['chinese', 'japanese', 'thai', 'indian', 'western'])
    for (const w of WRIST_WAYS) {
      expect(w.sources.length, w.culture).toBeGreaterThan(0)
      for (const src of w.sources) expect(src.url, w.culture).toMatch(/^https:\/\//)
      expect(w.detail.length, w.culture).toBeGreaterThan(0)
      for (const p of pairs(w)) {
        expect(p.en.trim(), w.culture).toBeTruthy()
        expect(p.th, `${w.culture}: ${p.en}`).toMatch(THAI)
      }
    }
    for (const src of [...MAKING_SOURCES, ...Object.values(BRACELET_SRC)]) expect(src.url, src.title).toMatch(/^https:\/\//)
  })

  it('points charm recipes at listed stones', () => {
    for (const r of CHARM_RECIPES) for (const x of r.stones) expect(STONES.map((s) => s.id), r.id).toContain(x.stone)
  })

  it('fills the stones: every one with a belief, care, cleansing and a linked source', () => {
    expect(STONES.length).toBeGreaterThanOrEqual(34)
    for (const s of STONES) {
      expect(s.colours.length, s.id).toBeGreaterThan(0)
      for (const c of s.colours) expect(STONE_COLOURS, s.id).toContain(c)
      expect(s.wishes.length, s.id).toBeGreaterThan(0)
      expect(new Set(s.wishes).size, s.id).toBe(s.wishes.length)
      // One belief notice on the page, not one per stone (Po, 22 December 2026; it was the other way round).
      expect(s.saidToHelp.en + s.saidToHelp.th, s.id).not.toMatch(/scientific proof|หลักฐานทางวิทยาศาสตร์/i)
      expect(s.whatItIs, s.id).toBeTruthy()
      expect(s.wear.length, s.id).toBeGreaterThan(0)
      expect(s.care.length, s.id).toBeGreaterThan(0)
      expect(s.cleanse?.length, s.id).toBeGreaterThan(0)
      expect(s.sources.some((x) => x.url?.startsWith('https://')), s.id).toBe(true)
      const keys = s.sources.map((x) => x.title + (x.by ?? ''))
      expect(new Set(keys).size, s.id).toBe(keys.length)
    }
    for (const w of CHARM_WISHES) expect(STONES.filter((s) => s.wishes.includes(w)).length, w).toBeGreaterThanOrEqual(2)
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
      // A place of pilgrimage has none: people go to pay respects, not to ask for something (J43).
      if (!PILGRIMAGE.includes(p.id)) expect(p.askFor.length, p.id).toBeGreaterThan(0)
      expect(new Set(p.askFor).size, p.id).toBe(p.askFor.length)
      expect(p.names.th, p.id).toMatch(THAI)
      expect(p.names.en, p.id).toMatch(/[A-Za-z]/)
      expect(p.sources.some((s) => s.url?.startsWith('https://')), p.id).toBe(true)
      expect(p.howToPray.length, p.id).toBeGreaterThan(0)
      expect(p.offerings.length, p.id).toBeGreaterThan(0)
      expect(p.etiquette.length, p.id).toBeGreaterThan(0)
      // "Check the opening hours" is said once on the page, not on every place (J43). This test
      // used to ask for it in each note.
      for (const note of [p.visitNote, p.hours, p.fee, p.getThere]) {
        expect(note?.en ?? '', p.id).not.toMatch(/check (?:the |its )?(?:opening )?(?:hours|times)|check .*before you go/i)
        expect(note?.th ?? '', p.id).not.toMatch(/เช็ก[^ ]*(?:เวลา|ก่อนไป)/)
      }
      if (p.address) expect(p.address, p.id).not.toMatch(/unknown/i)
    }
    for (const w of PRAY_WISHES) expect(PLACES.filter((p) => p.askFor.includes(w)).length, w).toBeGreaterThanOrEqual(3)
  })

  it('fills Lucky home: every tradition, every part of the home, something to do and a source to check', () => {
    expect(TIPS.length).toBeGreaterThanOrEqual(20)
    // Indian Vastu and Japanese home lore (J42) are smaller, and shown only when chosen.
    for (const x of HOUSE_ORDER) expect(TIPS.filter((t) => t.tradition === x).length, x).toBeGreaterThanOrEqual(x === 'thai' || x === 'chinese' ? 8 : x === 'korean' ? 1 : 3)
    for (const x of HOUSE_TOPICS) expect([...TIPS, ...houseWorld.tips].some((t) => t.topic === x), x).toBe(true)
    // Tradition by tradition, in the order of the filter.
    expect(TIPS.map((t) => HOUSE_ORDER.indexOf(t.tradition))).toEqual(TIPS.map((t) => HOUSE_ORDER.indexOf(t.tradition)).sort())
    for (const t of TIPS) {
      expect(t.doThis.length, t.id).toBeGreaterThan(0)
      expect(t.sources.some((s) => s.url?.startsWith('https://')), t.id).toBe(true)
      if (t.goodDay) expect(purposeById(t.goodDay), t.id).toBeTruthy()
    }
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
    for (const t of SIX) expect(by(t), t).toBeGreaterThanOrEqual(3)
    expect(Math.max(...SIX.map(by))).toBe(by('thai'))
  })

  it('gives ways to undo bad luck for every tradition, each with steps and a linked source', () => {
    for (const t of SIX) expect(UNDO_WAYS.some((u) => u.tradition === t), t).toBe(true)
    for (const u of UNDO_WAYS) {
      expect(u.how.length, u.id).toBeGreaterThan(0)
      expect(u.sources.some((x) => x.url?.startsWith('https://')), u.id).toBe(true)
    }
  })
})

describe('dream meanings', () => {
  it('fills the dreams: enough of them, every group, every dream read by at least one book', () => {
    expect(DREAMS.length).toBeGreaterThanOrEqual(110)
    for (const t of DREAM_THEMES) expect(DREAMS.filter((d) => d.theme === t).length, t).toBeGreaterThanOrEqual(3)
    for (const d of DREAMS) {
      // One book is enough since J31: people search for trains and celebrities, and only Miller has them. The page says so for the others.
      expect([d.thai, d.chinese, d.western].filter(Boolean).length, d.id).toBeGreaterThanOrEqual(1)
      expect(d.calm.th, d.id).toMatch(THAI)
      expect(d.icon, d.id).toBeTruthy()
      expect(d.sources.every((s) => s.url?.startsWith('https://')), d.id).toBe(true)
    }
  })
  it('gives the Chinese book’s own lines and the Thai lucky numbers with where they come from', () => {
    for (const d of DREAMS) {
      if (d.chinese) {
        expect(d.chinese.lines.length, d.id).toBeGreaterThan(0)
        for (const l of d.chinese.lines) expect(l, d.id).toMatch(/^[\u4e00-\u9fff]{4,9}$/)
        expect(d.sources, d.id).toContain(ZHOU)
      }
      if (d.western) expect(d.sources, d.id).toContain(MILLER)
      for (const n of d.thai?.numbers ?? []) {
        expect(n.digits.length, d.id).toBeGreaterThan(0)
        for (const x of n.digits) expect(x, d.id).toMatch(/^\d{1,3}$/)
        expect(n.from.th, d.id).toMatch(THAI)
      }
    }
  })
  it('says what the time of night means, with a source', () => {
    expect(DREAM_TIMING.watches.length).toBeGreaterThanOrEqual(3)
    expect(DREAM_TIMING.source.url).toMatch(/^https:\/\//)
  })
})
