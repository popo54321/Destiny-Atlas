// Saved people: birth details for one or more people, kept in this browser and
// downloadable as a file. Every reading system works from the active person.
import { normaliseGender } from '../chart/engine/chart.ts'
import type { Given } from '../chart/BirthFields.tsx'
import { DEFAULT_FORM, NEW_FORM, guessedTime, type FormState } from '../chart/formState.ts'
import { tr, type Lang } from '../i18n/lang.ts'
import { download } from '../core/text/index.ts'
import { latestIso, todayIso } from '../core/time/index.ts'
import { KEYS, createStore, read, remove, useStore, writeJson } from '../core/store/index.ts'
import { getDiary, importDiary, removeDiaryOf } from './dreamDiary.ts'
import { cleanVows, getVows, mergeVows, removeVowsOf } from './vows.ts'

export interface Person {
  id: string
  form: FormState
  /** When it was last changed, ISO time. */
  updated: string
  /** Locked people cannot be edited or removed until unlocked. */
  locked?: boolean
  /** The details are right as they stand, though they equal the example the form opened with until J117. */
  confirmed?: boolean
  /**
   * Only the birth date was asked for, on Home (ROADMAP J76), so the place and sex are the form's own.
   * True while nobody gave either; the one still missing once the other is given (J117).
   */
  dateOnly?: true | Given
}

export interface PeopleState {
  people: Person[]
  activeId: string | null
  /** The person the calendar and good-day finder treat as "me". */
  meId: string | null
}

let cache: PeopleState | null = null

/** Fills in fields added since the data was saved. Old 'unspecified' or missing gender becomes male. */
export function normaliseForm(f: Partial<FormState> | null | undefined): FormState {
  return { ...DEFAULT_FORM, ...f, gender: normaliseGender(f?.gender) }
}

/** A person as saved. A guessed time used to put `dateOnly` by, inside the guess (until J117). */
function readPerson(p: Person): Person {
  const form = normaliseForm(p.form)
  return guessedTime(form) && form.timeGuess?.dateOnly ? { ...p, form: { ...form, timeGuess: { time: form.time } }, dateOnly: true } : { ...p, form }
}

const newId = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4)
const now = () => new Date().toISOString()

function load(): PeopleState {
  if (cache) return cache
  // The per-person gender choice the Flying Stars tab used to keep for people saved without a gender. No longer used.
  remove(KEYS.oldFlyingStarsGender)
  try {
    const raw = read(KEYS.people)
    if (raw) {
      const s = JSON.parse(raw) as PeopleState
      const people = Array.isArray(s?.people) ? s.people.filter((p) => p && typeof p === 'object' && typeof p.id === 'string') : []
      if (people.length) {
        cache = { ...s, people: people.map(readPerson) }
        return cache
      }
    }
  } catch {
    /* fall through */
  }
  // First run: carry over the single chart form the app used to keep.
  let form = NEW_FORM
  try {
    const old = read(KEYS.oldChartForm)
    if (old) form = normaliseForm(JSON.parse(old))
  } catch {
    /* ignore */
  }
  const first: Person = { id: newId(), form, updated: now() }
  cache = { people: [first], activeId: first.id, meId: null }
  return cache
}

const store = createStore(load)

function save(s: PeopleState) {
  cache = s
  writeJson(KEYS.people, s)
  store.notify()
}

export function getPeople(): PeopleState {
  return load()
}

export function usePeople(): PeopleState {
  return useStore(store)
}

export function activePerson(s: PeopleState = load()): Person {
  return s.people.find((p) => p.id === s.activeId) ?? s.people[0]
}

/** The person's name, or "Person 2" when none was given. English by default, so the text for an AI chat stays English. */
export function personLabel(p: Person, i?: number, lang: Lang = 'en'): string {
  const n = i !== undefined ? ` ${i + 1}` : ''
  return p.form.name.trim() || (lang === 'th' ? (n ? `คนที่${n}` : 'ไม่มีชื่อ') : `Person${n}`)
}

/**
 * The example the form opened with until J117: a nameless man born on 1 January 1990 at noon in
 * Bangkok. Phones still hold it for people nobody has filled in.
 */
function isExample(f: FormState): boolean {
  const d = DEFAULT_FORM
  return !f.name.trim() && f.date === d.date && f.time === d.time && !f.timeUnknown && f.gender === d.gender && f.place?.name === d.place?.name
}

/**
 * True until there is a real person here: a birth date somebody gave, and not one still to come
 * (saved before the form refused those). No page reads such a person as real (ROADMAP J22); each
 * asks for the birth date instead.
 */
export function isUnfilled({ form, confirmed }: Pick<Person, 'form' | 'confirmed'>): boolean {
  return !form.date || form.date > latestIso() || (!confirmed && isExample(form))
}

/** The details as the birth form shows them: the old example's date and time are nobody's, so their boxes are empty. */
export const formShown = (p: Person): FormState => (!p.confirmed && isExample(p.form) ? NEW_FORM : p.form)

/** "Yes, these are the right details", for the few whose birth really equals the example. */
export function confirmPerson(id: string): void {
  const s = load()
  save({ ...s, people: s.people.map((p) => (p.id === id ? { ...p, confirmed: true, dateOnly: undefined } : p)) })
}

/**
 * Which of two charts fits a birth on a border (J85); null takes the choice back. The birth details
 * themselves stay as they are, so a locked person can choose too.
 */
export function chooseChart(id: string, pick: FormState['borderPick'] | null): void {
  const s = load()
  save({ ...s, people: s.people.map((p) => (p.id === id ? { ...p, form: { ...p.form, borderPick: pick ?? undefined }, updated: now() } : p)) })
}

/** Keeps an hour as the person's guess, for someone whose birth time is unknown (J82). A locked person stays as they are. */
export function guessTime(id: string, time: string): void {
  const s = load()
  save({ ...s, people: s.people.map((p) => (p.id === id && !p.locked && p.form.timeUnknown ? { ...p, form: { ...p.form, time, timeUnknown: false, timeGuess: { time } }, updated: now() } : p)) })
}

/** What becomes of the guess: the time is right after all, or it is unknown again. */
export function settleGuess(id: string, right: boolean): void {
  const s = load()
  save({
    ...s,
    people: s.people.map((p) => {
      if (p.id !== id || p.locked || !guessedTime(p.form)) return p
      const { timeGuess: _, ...form } = p.form
      return right ? { ...p, form, updated: now() } : { ...p, form: { ...form, time: '', timeUnknown: true }, updated: now() }
    }),
  })
}

/** `given`: what the person has just said, which can be what the form already held. */
export function updatePerson(id: string, form: FormState, given?: Given): void {
  const s = load()
  save({
    ...s,
    people: s.people.map((p) => {
      if (p.id !== id || p.locked) return p
      const sex = given === 'sex' || form.gender !== p.form.gender
      const place = given === 'place' || (!!form.place && !!p.form.place && form.place.name !== p.form.place.name)
      return { ...p, form, updated: now(), dateOnly: stillAssumed(p.dateOnly, sex, place), ...(isExample(form) ? { confirmed: true } : {}) }
    }),
  })
}

/** What is still assumed once the sex or the place is given. */
function stillAssumed(was: Person['dateOnly'], sexGiven: boolean, placeGiven: boolean): Person['dateOnly'] {
  const sex = (was === true || was === 'sex') && !sexGiven
  const place = (was === true || was === 'place') && !placeGiven
  return sex && place ? true : sex ? 'sex' : place ? 'place' : undefined
}

/**
 * Someone new who gave only their birth date (ROADMAP J76). They take the place of a person nobody
 * has filled in, with whatever else was typed for them; anyone real, or locked, is left as they are.
 */
export function startWithDate(date: string, thaiYearChecked = false): void {
  const s = load()
  const p = activePerson(s)
  const fill = isUnfilled(p) && !p.locked
  const base = fill ? formShown(p) : NEW_FORM
  const dateOnly = stillAssumed(true, base.gender !== NEW_FORM.gender, base.place?.name !== NEW_FORM.place?.name)
  const mine = { form: { ...base, date, ...(thaiYearChecked ? { thaiYearChecked } : {}) }, updated: now(), dateOnly }
  if (fill) save({ ...s, people: s.people.map((x) => (x.id === p.id ? { ...x, ...mine } : x)) })
  else {
    const id = newId()
    save({ ...s, people: [...s.people, { id, ...mine }], activeId: id })
  }
}

export function addPerson(form: FormState = NEW_FORM): string {
  const s = load()
  const p: Person = { id: newId(), form, updated: now() }
  save({ ...s, people: [...s.people, p], activeId: p.id })
  return p.id
}

export function setLocked(id: string, locked: boolean): void {
  const s = load()
  save({ ...s, people: s.people.map((p) => (p.id === id ? { ...p, locked } : p)) })
}

export function removePerson(id: string): void {
  const s = load()
  if (s.people.find((p) => p.id === id)?.locked) return
  removeVowsOf(id)
  const people = s.people.filter((p) => p.id !== id)
  if (!people.length) people.push({ id: newId(), form: NEW_FORM, updated: now() })
  save({
    people,
    activeId: s.activeId === id ? people[0].id : s.activeId,
    meId: s.meId === id ? null : s.meId,
  })
  removeDiaryOf(id)
}

export function setActive(id: string): void {
  save({ ...load(), activeId: id })
}

export function setMe(id: string | null): void {
  save({ ...load(), meId: id })
}

// ---------- Download and load ----------

const FILE_KIND = 'bazi-iching-people'

/** The people, with the dream diary (J32) and the vows (J35) of each when there are any. The version stays 1: an older app reads the people and leaves the rest. */
export function exportPeople(s: PeopleState = load()): string {
  const ids = new Set(s.people.map((p) => p.id))
  const dreamDiary = getDiary().filter((e) => ids.has(e.person))
  return JSON.stringify({ kind: FILE_KIND, version: 1, exported: now(), ...s, ...(dreamDiary.length ? { dreamDiary } : {}), vows: getVows() }, null, 2)
}

/** Reads a downloaded file. Returns how many people were added or updated. */
export function importPeople(text: string, mode: 'merge' | 'replace' = 'merge'): number {
  let data
  try {
    data = JSON.parse(text)
  } catch {
    /* Not even a data file: the same answer as for any other wrong file. */
  }
  if (!data || data.kind !== FILE_KIND || !Array.isArray(data.people)) throw new Error(tr({ en: 'This is not a people file from this app.', th: 'ไฟล์นี้ไม่ใช่ไฟล์รายชื่อจากแอปนี้' }))
  const incoming: Person[] = data.people
    .filter((p: Person) => p && p.form && typeof p.form.date === 'string')
    .map(readPerson)
    .map((p: Person): Person => ({ id: typeof p.id === 'string' ? p.id : newId(), form: p.form, updated: p.updated ?? now(), ...(p.locked ? { locked: true } : {}), ...(p.confirmed ? { confirmed: true } : {}), ...(p.dateOnly ? { dateOnly: p.dateOnly } : {}) }))
  if (!incoming.length) throw new Error(tr({ en: 'The file has no people in it.', th: 'ในไฟล์ไม่มีรายชื่อใครเลย' }))
  const s = load()
  if (mode === 'replace') {
    save({ people: incoming, activeId: incoming[0].id, meId: incoming.some((p) => p.id === data.meId) ? data.meId : null })
    importDiary(data.dreamDiary, incoming.map((p) => p.id), 'replace')
    mergeVows(cleanVows(data.vows), incoming.map((p) => p.id))
    return incoming.length
  }
  const byId = new Map(s.people.map((p) => [p.id, p]))
  // A locked person in this browser is never overwritten by a file.
  for (const p of incoming) if (!byId.get(p.id)?.locked) byId.set(p.id, p)
  save({ ...s, people: [...byId.values()], meId: s.meId ?? (incoming.some((p) => p.id === data.meId) ? data.meId : null) })
  importDiary(data.dreamDiary, [...byId.keys()], 'merge')
  mergeVows(cleanVows(data.vows), [...byId.keys()])
  return incoming.length
}

export function downloadPeople(): void {
  download(`bazi-people-${todayIso()}.json`, exportPeople(), 'application/json')
}

/** For tests. */
export function _resetPeopleCache(): void {
  cache = null
}
