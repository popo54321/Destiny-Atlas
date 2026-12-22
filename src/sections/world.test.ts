// Every entry of the rest of the world (J100), whichever file it stands in: written in both languages, with
// a source, credited to a people beyond the first six, and never in the way of what a Thai reader has.
import { describe, expect, it } from 'vitest'
import { ORIGINS, fromElsewhere, shownWith } from '../systems/regions.ts'
import { CHARMS } from './charms/charmList.ts'
import { STONES } from './charms/data.ts'
import { OTHER_DIRECTIONS } from './compass/elsewhere.ts'
import { DREAMS } from './dreams/data.ts'
import { BAD_DREAM_CUSTOMS } from './dreams/after.ts'
import { CHANTS } from './chants/data.ts'
import { OTHER_CHANTS, OTHER_VOWS } from './chants/others.ts'
import { FESTIVALS, MOVED_FESTIVALS } from './festivals/data.ts'
import { FESTIVAL_YEARS, datesOf } from './festivals/dates.ts'
import type { Festival } from './festivals/types.ts'
import { TIPS } from './house/data.ts'
import { OTHER_NUMBERS } from './names/elsewhere.ts'
import { PLACES } from './pray/data.ts'
import { SIGNS, UNDO_WAYS } from './signs/data.ts'
import type { Source } from './content.types.ts'
import { gatherWorld } from './gatherWorld.ts'
import { peopleOf } from './world.ts'

const FILES = import.meta.glob<Record<string, readonly object[]>>('./*/world.ts', { eager: true, import: 'default' })
const THAI = /[฀-๿]/
type Item = { id?: string; sources?: readonly Source[]; source?: Source; dream?: string; sign?: string }
const LISTS = Object.entries(FILES).flatMap(([file, lists]) => Object.entries(lists).map(([name, entries]) => ({ at: `${file} ${name}`, name, entries: entries as readonly Item[] })))
const entriesOf = (name: string) => LISTS.filter((l) => l.name === name).flatMap((l) => l.entries)

/** The ids the app's own lists have, by the world list that stands beside them. */
const TAKEN: Record<string, readonly string[]> = {
  chants: [...CHANTS, ...OTHER_CHANTS].map((x) => x.id),
  vows: OTHER_VOWS.map((x) => x.id),
  charms: CHARMS.map((x) => x.id),
  stones: STONES.map((x) => x.id),
  customs: BAD_DREAM_CUSTOMS.map((x) => x.id),
  directions: OTHER_DIRECTIONS.map((x) => x.id),
  numbers: OTHER_NUMBERS.map((x) => x.id),
  festivals: [...FESTIVALS.map((x) => x.id), ...Object.keys(MOVED_FESTIVALS)],
  tips: TIPS.map((x) => x.id),
  places: PLACES.map((x) => x.id),
  signs: SIGNS.map((x) => x.id),
  undo: UNDO_WAYS.map((x) => x.id),
}

function pairs(v: unknown, out: { en: string; th: string }[] = []): { en: string; th: string }[] {
  if (Array.isArray(v)) for (const x of v) pairs(x, out)
  else if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>
    if (typeof o.en === 'string' && 'th' in o) out.push(o as { en: string; th: string })
    for (const x of Object.values(o)) pairs(x, out)
  }
  return out
}

/** Whose an entry is; a sign of its own by its readings. */
const people = (e: object) => ('readings' in e ? (e.readings as object[]).flatMap(peopleOf) : peopleOf(e))

describe('the entries of the rest of the world', () => {
  it('has a list for each topic that takes some', () => {
    expect(Object.keys(FILES)).toEqual(expect.arrayContaining(['chants', 'charms', 'compass', 'dreams', 'festivals', 'house', 'names', 'pray', 'signs'].map((t) => `./${t}/world.ts`)))
  })
  it.each(LISTS.map((l) => [l.at, l] as const))('%s: every entry is a new people’s, in both languages, with a source to open', (_, { name, entries }) => {
    const ids = entries.flatMap((e) => e.id ?? [])
    expect(new Set(ids).size).toBe(ids.length)
    for (const e of entries) {
      const at = e.id ?? `${e.dream ?? e.sign}`
      if (e.id) {
        expect(e.id).toMatch(/^[a-z0-9-]+$/)
        expect(TAKEN[name] ?? [], at).not.toContain(e.id)
      }
      // One of the first six belongs in the topic's own files, where its readers find it.
      expect(people(e).length, at).toBeGreaterThan(0)
      for (const o of people(e)) expect(ORIGINS, at).toHaveProperty(o)
      expect(fromElsewhere(people(e)), at).toBe(true)
      expect([...(e.sources ?? []), ...(e.source ? [e.source] : [])].some((s) => s.url?.startsWith('https://')), at).toBe(true)
      for (const p of pairs(e)) {
        expect(p.en.trim(), at).toBeTruthy()
        expect(p.th, `${at}: ${p.en}`).toMatch(THAI)
      }
    }
  })
  it('never shows by itself to someone who follows Asia: a tradition’s own list only grows by its own entries', () => {
    for (const { at, entries } of LISTS) for (const e of entries) for (const o of people(e)) for (const c of shownWith({ origins: [o] })) expect(['thai', 'chinese', 'japanese', 'korean', 'indian'], `${at} ${e.id}`).not.toContain(c)
  })
  it('gives a festival its own easy way in and its own days, inside the year asked for', () => {
    for (const f of entriesOf('festivals') as unknown as readonly Festival[]) {
      expect(f.firstTime, f.id).toBeTruthy()
      for (let y = 2026; y <= Math.min(2030, FESTIVAL_YEARS.to); y++) for (const d of datesOf(f, y)) expect(d.start.year, f.id).toBe(y)
    }
  })
  it('adds a reading only to a dream or a sign the app has, one a people', () => {
    for (const [name, key, ids] of [['readings', 'dream', DREAMS.map((d) => d.id)], ['readings', 'sign', SIGNS.map((s) => s.id)]] as const) {
      const list = (entriesOf(name) as readonly Item[]).filter((r) => r[key])
      for (const r of list) expect(ids).toContain(r[key])
      if (key === 'dream') expect(new Set(list.map((r) => `${r.dream} ${peopleOf(r)[0]}`)).size).toBe(list.length)
    }
  })
  it('puts the files of a folder together in the order of their names', () => {
    expect(gatherWorld<{ a: readonly number[]; b: readonly number[] }>({ './world/west.ts': { a: [3] }, './world/africa.ts': { a: [1, 2], b: [9] } }, { a: [], b: [] })).toEqual({ a: [1, 2, 3], b: [9] })
  })
})
