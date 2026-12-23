// The vows (ROADMAP J35): kept per person, carried in the people file, and never lost by loading one.
import { beforeEach, describe, expect, it } from 'vitest'
import { todayIso } from '../core/time/index.ts'
import { DEFAULT_FORM } from '../chart/formState.ts'
import { _resetPeopleCache, addPerson, exportPeople, getPeople, importPeople, removePerson } from './people.ts'
import { EMPTY_VOW, _resetVowsCache, addVow, daysLeft, getVows, inOrder, removeVow, setVowDone, updateVow, vowsDue, vowsOf, type Vow } from './vows.ts'

const store: Record<string, string> = {}
beforeEach(() => {
  for (const k of Object.keys(store)) delete store[k]
  ;(globalThis as { localStorage?: Storage }).localStorage = {
    getItem: (k: string) => store[k] ?? null,
    setItem: (k: string, v: string) => { store[k] = v },
    removeItem: (k: string) => { delete store[k] },
  } as Storage
  _resetPeopleCache()
  _resetVowsCache()
})
const vow = (part: Partial<Vow>): Vow => ({ id: 'v', personId: 'p', ...EMPTY_VOW, done: null, updated: '2026-12-01T00:00:00Z', ...part })

describe('the vows of a person', () => {
  it('adds, changes, marks done and removes, and keeps each under its person', () => {
    const me = getPeople().people[0].id
    const other = addPerson({ ...DEFAULT_FORM, name: 'Nid' })
    const id = addVow(me, { ...EMPTY_VOW, to: ' Ganesha ', promised: '9 garlands', due: '2027-01-05' })
    addVow(other, { ...EMPTY_VOW, to: 'Brahma' })
    expect(vowsOf(me)).toMatchObject([{ to: 'Ganesha', due: '2027-01-05', done: null }])
    updateVow(id, { ...EMPTY_VOW, to: 'Ganesha', due: 'soon' })
    expect(vowsOf(me)[0].due).toBe('')
    setVowDone(id, '2026-12-22')
    expect(vowsOf(me)[0].done).toBe('2026-12-22')
    _resetVowsCache()
    expect(getVows()).toHaveLength(2)
    removePerson(other)
    expect(getVows().map((v) => v.to)).toEqual(['Ganesha'])
    removeVow(id)
    expect(getVows()).toEqual([])
  })
  it('reads broken storage as nothing, and skips what isn’t a vow', () => {
    store['bazi.vows.v1'] = '{oops'
    expect(getVows()).toEqual([])
    _resetVowsCache()
    store['bazi.vows.v1'] = JSON.stringify([null, { id: 'a' }, { id: 'a', personId: 'p', to: 5, due: '2027-13-99' }])
    expect(getVows()).toMatchObject([{ id: 'a', to: '', due: '' }])
  })
})

describe('the people file', () => {
  it('carries the vows to another phone', () => {
    const me = getPeople().people[0].id
    addVow(me, { ...EMPTY_VOW, to: 'Rahu' })
    const file = exportPeople()
    for (const k of Object.keys(store)) delete store[k]
    _resetPeopleCache()
    _resetVowsCache()
    expect(getVows()).toEqual([])
    expect(importPeople(file).loaded).toBe(1)
    expect(vowsOf(me)).toMatchObject([{ to: 'Rahu' }])
  })
  it('keeps the vows here when the file has none, and the newer copy when both have one', () => {
    const me = getPeople().people[0].id
    const id = addVow(me, { ...EMPTY_VOW, to: 'Rahu' })
    const data = JSON.parse(exportPeople())
    const { vows: _v, ...old } = data
    importPeople(JSON.stringify(old))
    expect(getVows()).toHaveLength(1)
    const at = (updated: string, to: string) => importPeople(JSON.stringify({ ...data, vows: [{ ...data.vows[0], updated, to }] }))
    at('2000-01-01T00:00:00Z', 'Old')
    expect(getVows()).toMatchObject([{ id, to: 'Rahu' }])
    at('2999-01-01T00:00:00Z', 'New')
    expect(getVows()).toMatchObject([{ id, to: 'New' }])
  })
  it('leaves out a vow whose person isn’t in the file or here, and junk', () => {
    const data = JSON.parse(exportPeople())
    importPeople(JSON.stringify({ ...data, vows: [vow({ personId: 'nobody' }), 'junk', null] }))
    expect(getVows()).toEqual([])
    importPeople(JSON.stringify({ ...data, vows: 'junk' }))
    expect(getVows()).toEqual([])
  })
})

describe('the days', () => {
  it('counts to the day across a month and a year', () => {
    expect(daysLeft(vow({ due: '2027-01-02' }), '2026-12-31')).toBe(2)
    expect(daysLeft(vow({ due: '2026-12-22' }), '2026-12-22')).toBe(0)
    expect(daysLeft(vow({ due: '2026-12-20' }), '2026-12-22')).toBe(-2)
    expect(daysLeft(vow({}), '2026-12-22')).toBeNull()
    expect(todayIso(new Date(2026, 0, 5, 23, 30))).toBe('2026-01-05')
  })
  const list = [vow({ id: 'none' }), vow({ id: 'far', due: '2027-03-01' }), vow({ id: 'week', due: '2026-12-29' }), vow({ id: 'late', due: '2026-12-01' }), vow({ id: 'kept', due: '2026-12-23', done: '2026-12-10' })]
  it('shows on Today what is due within a week or has passed, not the rest', () => {
    expect(vowsDue(list, '2026-12-22').map((v) => v.id)).toEqual(['late', 'week'])
    expect(vowsDue(list, '2026-12-21').map((v) => v.id)).toEqual(['late'])
  })
  it('lists the nearest day first, no date after, kept ones last', () => {
    expect(inOrder(list).map((v) => v.id)).toEqual(['late', 'week', 'far', 'none', 'kept'])
  })
})
