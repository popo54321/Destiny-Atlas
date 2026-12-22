// The dream diary (ROADMAP J32): what each person wrote about their dreams, kept in this browser.
// PRIVATE: nothing here is sent anywhere, and nothing reads the text except the Dreams page, which
// looks up dreams in the app's own list on the device. The only way out is the file people save
// themselves with "Download all" on Birth details (exportPeople in people.ts).
// people.ts imports this file, so this file must not import people.ts.
import { KEYS, createStore, read, readJson, useStore, writeJson } from '../core/store/index.ts'

export interface DiaryEntry {
  id: string
  /** The person it belongs to (Person.id). */
  person: string
  /** The night's date, YYYY-MM-DD. */
  date: string
  text: string
  /** Ids of the dreams it is linked to (src/sections/dreams). */
  dreams: string[]
  /** When it was last changed, ISO time. */
  updated: string
}

const newId = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4)

/** Keeps what is a diary entry and drops anything else: the file or the storage may be damaged. */
export function cleanEntries(raw: unknown): DiaryEntry[] {
  if (!Array.isArray(raw)) return []
  return raw
    .filter((e) => !!e && typeof e === 'object' && typeof e.person === 'string' && typeof e.text === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(e.date) && !Number.isNaN(Date.parse(e.date)))
    .map((e) => ({
      id: typeof e.id === 'string' ? e.id : newId(),
      person: e.person,
      date: e.date,
      text: e.text,
      dreams: Array.isArray(e.dreams) ? e.dreams.filter((d: unknown) => typeof d === 'string') : [],
      updated: typeof e.updated === 'string' ? e.updated : '',
    }))
}

let cache: DiaryEntry[] | null = null
const load = (): DiaryEntry[] => (cache ??= cleanEntries(readJson<unknown>(KEYS.dreamDiary, [])))
const store = createStore(load)

/** Saves, and says whether the browser really kept it: storage can be full or blocked. */
function save(entries: DiaryEntry[]): boolean {
  cache = entries
  writeJson(KEYS.dreamDiary, entries)
  store.notify()
  return read(KEYS.dreamDiary) === JSON.stringify(entries)
}

export const getDiary = (): DiaryEntry[] => load()
export const useDiary = (): DiaryEntry[] => useStore(store)

/** One person's entries, the latest night first. */
export const diaryOf = (person: string, entries: DiaryEntry[] = load()): DiaryEntry[] =>
  entries.filter((e) => e.person === person).sort((a, b) => b.date.localeCompare(a.date) || b.updated.localeCompare(a.updated))

/** Adds an entry, or changes the one with this id. False when the browser could not keep it. */
export function saveEntry(e: Omit<DiaryEntry, 'id' | 'updated'> & { id?: string }): boolean {
  const entry: DiaryEntry = { ...e, id: e.id ?? newId(), updated: new Date().toISOString() }
  const s = load()
  return save(s.some((x) => x.id === entry.id) ? s.map((x) => (x.id === entry.id ? entry : x)) : [...s, entry])
}

export function deleteEntry(id: string): void {
  save(load().filter((e) => e.id !== id))
}

/** A person was removed: their diary goes too. */
export function removeDiaryOf(person: string): void {
  if (load().some((e) => e.person === person)) save(load().filter((e) => e.person !== person))
}

/**
 * The diary from a people file. Merging keeps both sides, and the later change wins for the same
 * entry. Replacing takes the file's diary; an older file without one leaves the entries of the
 * people who are still there.
 */
export function importDiary(raw: unknown, people: string[], mode: 'merge' | 'replace'): void {
  const here = load()
  if (raw === undefined && mode === 'merge') return
  const incoming = cleanEntries(raw).filter((e) => people.includes(e.person))
  const byId = new Map((mode === 'merge' || raw === undefined ? here.filter((e) => people.includes(e.person)) : []).map((e) => [e.id, e]))
  for (const e of incoming) {
    const old = byId.get(e.id)
    if (!old || e.updated > old.updated) byId.set(e.id, e)
  }
  save([...byId.values()])
}

/** For tests. */
export function _resetDiaryCache(): void {
  cache = null
}
