// The dream diary (ROADMAP J32): what each person wrote about their dreams, kept in this browser.
// PRIVATE: nothing here is sent anywhere, and nothing reads the text except the Dreams page, which
// looks up dreams in the app's own list on the device. The only way out is the file people save
// themselves with "Save people to a file" on Birth details (exportPeople in people.ts).
// people.ts imports this file, so this file must not import people.ts.
import { KEYS, createSaved, isRecord, useStore } from '../core/store/index.ts'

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

function cleanStored(raw: unknown, lost: () => void): Stored {
  const r: { entries?: unknown; drafts?: unknown } = isRecord(raw) ? raw : {}
  const entries = cleanEntries(r.entries)
  if (raw !== undefined && !(Array.isArray(r.entries) && r.entries.length === entries.length)) lost()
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
  return { entries, drafts }
}

const store = createSaved(KEYS.dreamDiary, cleanStored)
const change = (next: (now: Stored) => Partial<Stored>): boolean => store.change((s) => ({ ...s, ...next(s) }))

const without = (drafts: Stored['drafts'], person: string) => Object.fromEntries(Object.entries(drafts).filter(([p]) => p !== person))

export const getDiary = (): DiaryEntry[] => store.get().entries
export const useDiary = (): DiaryEntry[] => useStore(store).entries

/** What this person was writing, if they left without saving. */
export const draftOf = (person: string): DiaryDraft | undefined => store.get().drafts[person]
export const useDraft = (person: string): DiaryDraft | undefined => useStore(store).drafts[person]
export function keepDraft(d: DiaryDraft): void {
  change((s) => ({ drafts: { ...s.drafts, [d.person]: d } }))
}
export function dropDraft(person: string): void {
  if (store.get().drafts[person]) change((s) => ({ drafts: without(s.drafts, person) }))
}

/** One person's entries, the latest night first. */
export const diaryOf = (person: string, entries: DiaryEntry[] = getDiary()): DiaryEntry[] =>
  entries.filter((e) => e.person === person).sort((a, b) => b.date.localeCompare(a.date) || b.updated.localeCompare(a.updated))

/** Adds an entry, or changes the one with this id, and clears the person's draft. False when the browser could not keep it. */
export function saveEntry(e: DiaryDraft): boolean {
  const entry: DiaryEntry = { ...e, id: e.id ?? newId(), updated: new Date().toISOString() }
  return change(({ entries, drafts }) => ({
    entries: entries.some((x) => x.id === entry.id) ? entries.map((x) => (x.id === entry.id ? entry : x)) : [...entries, entry],
    drafts: without(drafts, e.person),
  }))
}

export function deleteEntry(id: string): void {
  change((s) => ({ entries: s.entries.filter((e) => e.id !== id) }))
}

/** A person was removed: their diary goes too. */
export function removeDiaryOf(person: string): void {
  change((s) => ({ entries: s.entries.filter((e) => e.person !== person), drafts: without(s.drafts, person) }))
}

/**
 * The diary from a people file: both sides are kept, and the later change wins for the same entry.
 * An older file has none. False when the browser couldn't keep it.
 */
export function importDiary(raw: unknown, people: string[]): boolean {
  if (raw === undefined) return true
  const mine = (e: DiaryEntry) => people.includes(e.person)
  const incoming = cleanEntries(raw).filter(mine)
  return change((s) => {
    const byId = new Map(s.entries.filter(mine).map((e) => [e.id, e]))
    for (const e of incoming) {
      const old = byId.get(e.id)
      if (!old || e.updated > old.updated) byId.set(e.id, e)
    }
    return { entries: [...byId.values()], drafts: Object.fromEntries(Object.entries(s.drafts).filter(([p]) => people.includes(p))) }
  })
}

/** For tests. */
export function _resetDiaryCache(): void {
  store.forget()
}
