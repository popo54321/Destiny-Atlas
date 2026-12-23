// @vitest-environment happy-dom
// Damage by chance to what is saved (J125): with a fixed seed, so every run tries the same cases. No
// stored text, whatever is in it, may stop the app or a page from opening, and people the damage
// didn't touch are still there.
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../App.tsx'
import { loadHomes } from '../arts/flyingstars/home.ts'
import { DEFAULT_FORM } from '../chart/formState.ts'
import { ALL_KEYS, KEYS, dropUnread, savedMonth, type StorageKey } from '../core/store/index.ts'
import { _resetLensCache } from '../shared/lens/lens.ts'
import { chartFor } from './personChart.ts'
import { _resetDiaryCache, getDiary } from './dreamDiary.ts'
import { _resetPeopleCache, exportPeople, getPeople, importPeople } from './people.ts'
import { _resetVowsCache, getVows } from './vows.ts'

/** Numbers by chance, the same ones every run (mulberry32). */
function dice(seed: number) {
  let a = seed
  return (n: number) => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return Math.floor((((t ^ (t >>> 14)) >>> 0) / 4294967296) * n)
  }
}

const JUNK: unknown[] = [null, true, 0, -1, 13, 1e21, '', 'x', '99999-01-01', '2023-02-30', '99:99', '__proto__', '\u0000\n\u202e', [], [null], {}, { year: 99999, month: 0 }, { a: { b: [1] } }]
const person = (id: string, name: string, date: string) => ({ id, form: { ...DEFAULT_FORM, name, date, time: '09:31', timeGuess: { time: '09:31' }, borderPick: { at: 'x', hour: '辰' } }, updated: '2026-12-01T00:00:00.000Z', confirmed: true })
const healthy = (): Partial<Record<StorageKey, unknown>> => ({
  [KEYS.people]: { people: [person('a', 'Ann', '1994-04-15'), person('b', 'Nid', '1996-08-02'), person('c', 'Lek', '1970-01-31')], activeId: 'a', meId: 'a' },
  [KEYS.vows]: [{ id: 'v', personId: 'a', to: 'Rahu', where: '', asked: '', promised: '', made: '2026-12-01', due: '2026-12-24', done: null, updated: '2026-12-01T00:00:00.000Z' }],
  [KEYS.dreamDiary]: { entries: [{ id: 'e', person: 'a', date: '2026-12-20', text: 'A snake', dreams: ['snake'], updated: '' }], drafts: { a: { person: 'a', date: '', text: 'half', dreams: [] } } },
  [KEYS.numerologyNames]: { a: { birth: 'Ann', y: 'auto' } },
  [KEYS.numberLists]: { a: { phone: '0812345678' } },
  [KEYS.flyingstarsHomes]: { a: [{ id: 'h', name: 'Home', facing: 180, period: 9, beds: { N: { id: 'b', name: 'Nid', kua: 3 } }, rooms: { N: ['bed'] } }] },
  [KEYS.calendarSettings]: { year: 2026, month: 12, utcOffset: 7, chart: '' },
})

/** One part of a value, anywhere inside it, replaced with junk. */
function spoil(v: unknown, roll: (n: number) => number): unknown {
  if (typeof v !== 'object' || v === null || roll(4) === 0) return JUNK[roll(JUNK.length)]
  const copy = (Array.isArray(v) ? [...v] : { ...v }) as Record<string, unknown>
  const keys = Object.keys(copy)
  if (!keys.length) return JUNK[roll(JUNK.length)]
  const k = keys[roll(keys.length)]
  copy[k] = spoil(copy[k], roll)
  return copy
}
/** The text of a value cut short, or with a piece missing. */
function tear(text: string, roll: (n: number) => number): string {
  const at = roll(text.length)
  return roll(2) ? text.slice(0, at) : text.slice(0, at) + text.slice(at + 1 + roll(20))
}

const forget = () => { _resetPeopleCache(); _resetVowsCache(); _resetDiaryCache(); _resetLensCache(); dropUnread() }
beforeEach(() => {
  localStorage.clear()
  forget()
})

const isText = (x: unknown) => typeof x === 'string'
function sound() {
  const s = getPeople()
  expect(s.people.length).toBeGreaterThan(0)
  expect(s.people.some((p) => p.id === s.activeId)).toBe(true)
  for (const { form: f, id, updated } of s.people) {
    expect([id, updated, f.name, f.date, f.time, f.manualZone, f.manualLongitude, f.manualLatitude].every(isText)).toBe(true)
    expect(f.date).toMatch(/^((1[89]|2[0-2])\d\d-\d\d-\d\d)?$/)
    expect(f.place === null || (isText(f.place.name) && Math.abs(f.place.latitude) <= 90 && Math.abs(f.place.longitude) <= 180)).toBe(true)
    chartFor(f)
  }
  for (const v of getVows()) expect(Object.values(v).every((x) => isText(x) || x === null)).toBe(true)
  for (const e of getDiary()) expect(isText(e.text) && isText(e.date)).toBe(true)
  for (const h of loadHomes('a')) expect(isText(h.name) && h.facing >= 0).toBe(true)
  const m = savedMonth(KEYS.calendarSettings)
  expect(m.month >= 1 && m.month <= 12 && m.year >= 1583 && m.year <= 9999).toBe(true)
}

describe('damage by chance', () => {
  it('to what is saved: everything read back is sound, and it opens again from its own file', () => {
    for (let seed = 1; seed <= 400; seed++) {
      const roll = dice(seed)
      localStorage.clear()
      forget()
      for (const [k, v] of Object.entries(healthy())) {
        const text = JSON.stringify(roll(3) ? spoil(v, roll) : v)
        localStorage.setItem(k, roll(6) ? text : tear(text, roll))
      }
      try {
        sound()
        const out = exportPeople()
        localStorage.clear()
        forget()
        importPeople(out)
        sound()
      } catch (e) {
        throw new Error(`seed ${seed}`, { cause: e })
      }
    }
  })

  it('to one person in storage or in a file: the others are untouched', () => {
    for (let seed = 1; seed <= 300; seed++) {
      const roll = dice(seed)
      const s = healthy()[KEYS.people] as { people: unknown[] }
      const bad = roll(3)
      const good = s.people.filter((_, i) => i !== bad)
      const text = JSON.stringify({ kind: 'bazi-iching-people', ...s, people: s.people.map((p, i) => (i === bad ? spoil(p, roll) : p)) })
      localStorage.clear()
      forget()
      if (seed % 2) localStorage.setItem(KEYS.people, text)
      else expect(importPeople(text).left).toBeLessThanOrEqual(1)
      expect(getPeople().people, `seed ${seed}`).toEqual(expect.arrayContaining(good))
    }
  })

  it('to any key: the app still opens on Birth details and Home', async () => {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
    const noise = vi.spyOn(console, 'error').mockImplementation(() => {})
    for (let seed = 1; seed <= 24; seed++) {
      const roll = dice(seed)
      localStorage.clear()
      forget()
      const whole = healthy()
      for (const k of ALL_KEYS) localStorage.setItem(k, roll(2) ? JSON.stringify(spoil(whole[k] ?? {}, roll)) : String(JUNK[roll(JUNK.length)]))
      localStorage.setItem(KEYS.lang, seed % 2 ? 'en' : 'th')
      location.hash = seed % 3 ? '#people' : '#home'
      const box = document.createElement('div')
      const root = createRoot(box)
      await act(async () => root.render(<App />))
      for (let i = 0; i < 60 && box.querySelector('.moo-loading'); i++) await act(() => new Promise((r) => setTimeout(r, 20)))
      expect(box.querySelector('.moo-loading'), `seed ${seed}`).toBeNull()
      expect(box.querySelector('.page-guard')?.textContent ?? '', `seed ${seed}`).toBe('')
      expect(box.querySelector('main')!.textContent!.length, `seed ${seed}`).toBeGreaterThan(100)
      act(() => root.unmount())
    }
    noise.mockRestore()
    vi.unstubAllGlobals()
  })
})
