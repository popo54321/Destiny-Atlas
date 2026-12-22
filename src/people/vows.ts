// A person's vows (บนไว้ / แก้บน, ROADMAP J35): who the vow was made to, where, what was asked,
// what was promised, a day to give thanks by, and whether it is done. Kept in this browser only,
// each vow under the person who made it, and carried in the same file as the people (people.ts).
import { KEYS, createStore, readJson, useStore, writeJson } from '../core/store/index.ts'

export interface Vow {
  id: string
  /** The person (people.ts) who made it. */
  personId: string
  /** Who it was made to: "Ganesha". */
  to: string
  where: string
  asked: string
  promised: string
  /** The day they made it, "2026-12-22", or '' when not given. */
  made: string
  /** The day they want to give thanks by, or '' for no date. */
  due: string
  /** The day it was marked done, or null. */
  done: string | null
  /** When it was last changed, ISO time. */
  updated: string
}

/** What the form fills in. */
export type VowForm = Pick<Vow, 'to' | 'where' | 'asked' | 'promised' | 'made' | 'due'>
export const EMPTY_VOW: VowForm = { to: '', where: '', asked: '', promised: '', made: '', due: '' }

const newId = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4)
const now = () => new Date().toISOString()
const str = (v: unknown): string => (typeof v === 'string' ? v : '')
const day = (v: unknown): string => (/^\d{4}-\d{2}-\d{2}$/.test(str(v)) && !Number.isNaN(Date.parse(str(v))) ? str(v) : '')

/** A vow from storage or a file, with anything missing or odd made safe; null when it isn't one. */
function clean(v: unknown): Vow | null {
  if (!v || typeof v !== 'object') return null
  const o = v as Record<string, unknown>
  if (!str(o.id) || !str(o.personId)) return null
  return { id: str(o.id), personId: str(o.personId), to: str(o.to), where: str(o.where), asked: str(o.asked), promised: str(o.promised), made: day(o.made), due: day(o.due), done: day(o.done) || null, updated: str(o.updated) || now() }
}
export const cleanVows = (list: unknown): Vow[] => (Array.isArray(list) ? list.map(clean).filter((v) => v !== null) : [])

let cache: Vow[] | null = null
const load = (): Vow[] => (cache ??= cleanVows(readJson<unknown>(KEYS.vows, [])))
const store = createStore(load)
function save(list: Vow[]) {
  cache = list
  writeJson(KEYS.vows, list)
  store.notify()
}

export const getVows = (): Vow[] => load()
export const useVows = (): Vow[] => useStore(store)
export const vowsOf = (personId: string, list: Vow[] = load()): Vow[] => list.filter((v) => v.personId === personId)

const tidy = (f: VowForm): VowForm => ({ to: f.to.trim(), where: f.where.trim(), asked: f.asked.trim(), promised: f.promised.trim(), made: day(f.made), due: day(f.due) })

export function addVow(personId: string, form: VowForm): string {
  const v: Vow = { id: newId(), personId, ...tidy(form), done: null, updated: now() }
  save([...load(), v])
  return v.id
}
const change = (id: string, part: Partial<Vow>) => save(load().map((v) => (v.id === id ? { ...v, ...part, updated: now() } : v)))
export const updateVow = (id: string, form: VowForm): void => change(id, tidy(form))
/** Marks a vow done on a day, or not done (null). */
export const setVowDone = (id: string, done: string | null): void => change(id, { done })
export const removeVow = (id: string): void => save(load().filter((v) => v.id !== id))
/** Forgets a person's vows, when the person is removed. */
export function removeVowsOf(personId: string): void {
  if (vowsOf(personId).length) save(load().filter((v) => v.personId !== personId))
}

/** Adds vows from a file: the newer copy of a vow wins, and a vow whose person isn't here is left out. */
export function mergeVows(incoming: Vow[], personIds: readonly string[]): void {
  const byId = new Map(load().filter((v) => personIds.includes(v.personId)).map((v) => [v.id, v]))
  for (const v of incoming) {
    const have = byId.get(v.id)
    if (personIds.includes(v.personId) && (!have || have.updated < v.updated)) byId.set(v.id, v)
  }
  if (byId.size || load().length) save([...byId.values()])
}

// ---------- Days ----------

/** Today on this phone, "2026-12-22". */
export function localToday(d: Date = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
/** Whole days from today to the day of thanks; below zero once it has passed. Null with no date. */
export const daysLeft = (v: Pick<Vow, 'due'>, today: string): number | null => (v.due ? Math.round((Date.parse(v.due) - Date.parse(today)) / 86_400_000) : null)

/** A week ahead is close enough to show on Today. */
const SOON = 7
/** The vows to show on Today: not done, and their day is within a week or has passed. Soonest first. */
export const vowsDue = (list: Vow[], today: string): Vow[] => inOrder(list).filter((v) => !v.done && v.due !== '' && daysLeft(v, today)! <= SOON)
/** Open vows by their day, those with no day after them, then the done ones, newest first. */
export function inOrder(list: Vow[]): Vow[] {
  const rank = (v: Vow) => (v.done ? '2' : v.due ? `0${v.due}` : '1')
  return [...list].sort((a, b) => (a.done && b.done ? b.done.localeCompare(a.done) : rank(a).localeCompare(rank(b))))
}

/** For tests. */
export function _resetVowsCache(): void {
  cache = null
}
