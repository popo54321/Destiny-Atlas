// The dream diary: kept per person, carried by the people file, and never sent anywhere.
import { beforeEach, describe, expect, it } from 'vitest'
import { DEFAULT_FORM } from '../chart/formState.ts'
import { _resetDiaryCache, cleanEntries, deleteEntry, diaryOf, draftOf, dropDraft, getDiary, keepDraft, saveEntry } from './dreamDiary.ts'
import { _resetPeopleCache, addPerson, exportPeople, getPeople, importPeople, removePerson, setLocked } from './people.ts'

const store: Record<string, string> = {}
let room = true
const reload = () => { _resetPeopleCache(); _resetDiaryCache() }
beforeEach(() => {
  for (const k of Object.keys(store)) delete store[k]
  room = true
  ;(globalThis as { localStorage?: Storage }).localStorage = {
    getItem: (k: string) => store[k] ?? null,
    setItem: (k: string, v: string) => {
      if (!room) throw new Error('full')
      store[k] = v
    },
    removeItem: (k: string) => { delete store[k] },
  } as Storage
  reload()
})
const wipe = () => { for (const k of Object.keys(store)) delete store[k]; reload() }
const KEY = 'bazi.dreamDiary.v1'

describe('dream diary', () => {
  it('saves, edits, sorts by night and deletes, and is still there after a restart', () => {
    const me = getPeople().people[0].id
    expect(saveEntry({ person: me, date: '2026-12-20', text: 'A snake', dreams: ['snake'] })).toBe(true)
    saveEntry({ person: me, date: '2026-12-22', text: 'My teeth', dreams: [] })
    reload()
    const [last, first] = diaryOf(me)
    expect([last.text, first.text]).toEqual(['My teeth', 'A snake'])
    saveEntry({ ...first, text: 'A green snake' })
    expect(diaryOf(me).map((e) => e.text)).toEqual(['My teeth', 'A green snake'])
    deleteEntry(last.id)
    expect(JSON.parse(store[KEY]).entries).toHaveLength(1)
  })
  it('keeps each person’s dreams apart, and removes them with the person', () => {
    const me = getPeople().people[0].id
    const other = addPerson({ ...DEFAULT_FORM, name: 'Other' })
    saveEntry({ person: me, date: '2026-12-20', text: 'mine', dreams: [] })
    saveEntry({ person: other, date: '2026-12-20', text: 'theirs', dreams: [] })
    expect(diaryOf(other).map((e) => e.text)).toEqual(['theirs'])
    setLocked(other, true)
    removePerson(other)
    expect(diaryOf(other)).toHaveLength(1)
    setLocked(other, false)
    removePerson(other)
    expect(getDiary().map((e) => e.text)).toEqual(['mine'])
  })
  it('says so when the browser has no room, and keeps the text on the page', () => {
    const me = getPeople().people[0].id
    room = false
    expect(saveEntry({ person: me, date: '2026-12-20', text: 'long', dreams: [] })).toBe(false)
    expect(diaryOf(me)).toHaveLength(1)
  })
  it('drops what is not an entry', () => {
    expect(cleanEntries('x')).toEqual([])
    expect(cleanEntries([null, 3, { person: 'a', text: 'no date' }, { person: 'a', date: '2026-99-99', text: '' }, { person: 'a', date: '2026-01-02', text: 'ok', dreams: [1, 'snake'] }])).toMatchObject([{ text: 'ok', dreams: ['snake'] }])
    store[KEY] = 'not json'
    reload()
    expect(getDiary()).toEqual([])
  })
})

describe('a draft', () => {
  it('is kept for each person through a restart, and goes on save, on discard and with the person', () => {
    const me = getPeople().people[0].id
    const other = addPerson({ ...DEFAULT_FORM, name: 'Other' })
    keepDraft({ person: me, date: '', text: 'half', dreams: ['snake'] })
    keepDraft({ person: other, date: '2026-12-20', text: 'theirs', dreams: [] })
    reload()
    expect(draftOf(me)).toEqual({ person: me, date: '', text: 'half', dreams: ['snake'] })
    expect(getDiary()).toEqual([])
    saveEntry({ person: me, date: '2026-12-20', text: 'half and the rest', dreams: [] })
    reload()
    expect(draftOf(me)).toBeUndefined()
    expect(draftOf(other)?.text).toBe('theirs')
    keepDraft({ person: me, date: '2026-12-20', text: 'again', dreams: [] })
    dropDraft(me)
    removePerson(other)
    reload()
    expect([draftOf(me), draftOf(other)]).toEqual([undefined, undefined])
  })
  it('stays on the device: never in the people file, and still there after loading one', () => {
    const me = getPeople().people[0].id
    keepDraft({ person: me, date: '2026-12-20', text: 'unsaved secret', dreams: [] })
    const file = exportPeople()
    expect(file).not.toContain('unsaved secret')
    importPeople(file, 'replace')
    expect(draftOf(me)?.text).toBe('unsaved secret')
  })
})

describe('the diary in the people file', () => {
  it('moves to another device with the people', () => {
    const me = getPeople().people[0].id
    saveEntry({ person: me, date: '2026-12-20', text: 'A snake', dreams: ['snake'] })
    const file = exportPeople()
    for (const mode of ['merge', 'replace'] as const) {
      wipe()
      importPeople(file, mode)
      expect(diaryOf(me)).toMatchObject([{ date: '2026-12-20', text: 'A snake', dreams: ['snake'] }])
    }
  })
  it('merges: both sides stay, and the later change wins', () => {
    const me = getPeople().people[0].id
    saveEntry({ person: me, date: '2026-12-20', text: 'old', dreams: [] })
    const file = JSON.parse(exportPeople())
    file.dreamDiary[0].updated = '2020-01-01T00:00:00Z'
    file.dreamDiary[0].text = 'older'
    file.dreamDiary.push({ id: 'new', person: me, date: '2026-12-21', text: 'from the file', dreams: [], updated: '2026-12-21T00:00:00Z' })
    file.dreamDiary.push({ id: 'stray', person: 'nobody', date: '2026-12-21', text: 'stray', dreams: [], updated: '2026-12-21T00:00:00Z' })
    importPeople(JSON.stringify(file))
    expect(diaryOf(me).map((e) => e.text)).toEqual(['from the file', 'old'])
    expect(getDiary()).toHaveLength(2)
    file.dreamDiary[0].updated = '2099-01-01T00:00:00Z'
    importPeople(JSON.stringify(file))
    expect(diaryOf(me).map((e) => e.text)).toEqual(['from the file', 'older'])
  })
  it('an older file with no diary loads, and leaves the diary alone', () => {
    const me = getPeople().people[0].id
    const file = exportPeople()
    expect(file).not.toContain('dreamDiary')
    saveEntry({ person: me, date: '2026-12-20', text: 'keep me', dreams: [] })
    importPeople(file)
    importPeople(file, 'replace')
    expect(diaryOf(me).map((e) => e.text)).toEqual(['keep me'])
  })
})

describe('privacy', () => {
  const files = import.meta.glob<string>('../**/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true })
  const uses = Object.entries(files).filter(([f, t]) => !/\.test\.tsx?$/.test(f) && /dreamDiary\.ts'/.test(t)).map(([f]) => f)
  it('only the people file and the Dreams page touch the diary', () => {
    expect(uses.sort()).toEqual(['../pages/dreams/Diary.tsx', './people.ts'])
  })
  it('nothing in the diary’s files goes to the network', () => {
    for (const f of ['./dreamDiary.ts', '../pages/dreams/Diary.tsx', '../pages/dreams/suggest.ts', '../pages/dreams/filters.ts', '../pages/dreams/near.ts', '../core/text/search.ts'])
      expect(files[f], f).not.toMatch(/fetch\(|XMLHttpRequest|sendBeacon|WebSocket|https?:\/\//)
  })
})
