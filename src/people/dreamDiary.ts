// The dream diary (ROADMAP J32): what each person wrote about their dreams, kept in this browser.
// PRIVATE: nothing here is sent anywhere, and nothing reads the text except the Dreams page, which
// looks up dreams in the app's own list on the device. The only way out is the file people save
// themselves with "Save people to a file" on Birth details (exportPeople in people.ts).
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

/** What someone was writing and has not saved: kept so that leaving the page or closing the app loses nothing. */
export type DiaryDraft = Omit<DiaryEntry, 'id' | 'updated'> & { /** The entry being changed; none for a new one. */ id?: string }

interface Stored {
  entries: DiaryEntry[]
  /** At most one for each person, by the person's id. Never in the people file. */
  drafts: Record<string, DiaryDraft>
}

function cleanStored(raw: unknown): Stored {
  const r = raw && typeof raw === 'object' ? (raw as { entries?: unknown; drafts?: unknown }) : {}
  const drafts: Record<string, DiaryDraft> = {}
  if (r.drafts && typeof r.drafts === 'object')
    for (const [person, d] of Object.entries(r.drafts as Record<string, Partial<DiaryDraft> | null>))
      // The date may be empty while someone is still choosing it.
      if (d && typeof d.text === 'string')
        drafts[person] = {
          person,
          date: typeof d.date === 'string' ? d.date : '',
          text: d.text,
          dreams: Array.isArray(d.dreams) ? d.dreams.filter((x) => typeof x === 'string') : [],
          ...(typeof d.id === 'string' ? { id: d.id } : {}),
        }
  return { entries: cleanEntries(r.entries), drafts }
}

let cache: Stored | null = null
const load = (): Stored => (cache ??= cleanStored(readJson<unknown>(KEYS.dreamDiary, null)))
const store = createStore(load)

/** Saves, and says whether the browser really kept it: storage can be full or blocked. */
function save(change: Partial<Stored>): boolean {
  cache = { ...load(), ...change }
  writeJson(KEYS.dreamDiary, cache)
  store.notify()
  return read(KEYS.dreamDiary) === JSON.stringify(cache)
}

const without = (person: string) => Object.fromEntries(Object.entries(load().drafts).filter(([p]) => p !== person))

export const getDiary = (): DiaryEntry[] => load().entries
export const useDiary = (): DiaryEntry[] => useStore(store).entries

/** What this person was writing, if they left without saving. */
export const draftOf = (person: string): DiaryDraft | undefined => load().drafts[person]
export const useDraft = (person: string): DiaryDraft | undefined => useStore(store).drafts[person]
export function keepDraft(d: DiaryDraft): void {
  save({ drafts: { ...load().drafts, [d.person]: d } })
}
export function dropDraft(person: string): void {
  if (load().drafts[person]) save({ drafts: without(person) })
}

/** One person's entries, the latest night first. */
export const diaryOf = (person: string, entries: DiaryEntry[] = getDiary()): DiaryEntry[] =>
  entries.filter((e) => e.person === person).sort((a, b) => b.date.localeCompare(a.date) || b.updated.localeCompare(a.updated))

/** Adds an entry, or changes the one with this id, and clears the person's draft. False when the browser could not keep it. */
export function saveEntry(e: DiaryDraft): boolean {
  const entry: DiaryEntry = { ...e, id: e.id ?? newId(), updated: new Date().toISOString() }
  const s = getDiary()
  const entries = s.some((x) => x.id === entry.id) ? s.map((x) => (x.id === entry.id ? entry : x)) : [...s, entry]
  return save({ entries, drafts: without(e.person) })
}

export function deleteEntry(id: string): void {
  save({ entries: getDiary().filter((e) => e.id !== id) })
}

/** A person was removed: their diary goes too. */
export function removeDiaryOf(person: string): void {
  if (draftOf(person) || getDiary().some((e) => e.person === person)) save({ entries: getDiary().filter((e) => e.person !== person), drafts: without(person) })
}

/**
 * The diary from a people file. Merging keeps both sides, and the later change wins for the same
 * entry. Replacing takes the file's diary; an older file without one leaves the entries of the
 * people who are still there.
 */
export function importDiary(raw: unknown, people: string[], mode: 'merge' | 'replace'): void {
  const here = getDiary()
  if (raw === undefined && mode === 'merge') return
  const incoming = cleanEntries(raw).filter((e) => people.includes(e.person))
  const byId = new Map((mode === 'merge' || raw === undefined ? here.filter((e) => people.includes(e.person)) : []).map((e) => [e.id, e]))
  for (const e of incoming) {
    const old = byId.get(e.id)
    if (!old || e.updated > old.updated) byId.set(e.id, e)
  }
  save({ entries: [...byId.values()], drafts: Object.fromEntries(Object.entries(load().drafts).filter(([p]) => people.includes(p))) })
}

/** For tests. */
export function _resetDiaryCache(): void {
  cache = null
}
