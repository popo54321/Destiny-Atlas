// Saved people: birth details for one or more people, kept in this browser and
// downloadable as a file. Every reading system works from the active person.
import { setMyChart } from '../arts/bazi/myChart.ts'
import type { Given } from '../chart/BirthFields.tsx'
import { DEFAULT_FORM, NEW_FORM, guessedTime, type FormState } from '../chart/formState.ts'
import { tr, type Lang } from '../i18n/lang.ts'
import { download } from '../core/text/index.ts'
import { latestIso, todayIso } from '../core/time/index.ts'
import { KEYS, createSaved, isRecord, readJson, remove, useStore } from '../core/store/index.ts'
import { newId } from './id.ts'
import { cleanForm, cleanPerson, type Person } from './cleanPerson.ts'
import { draftOf, getDiary, importDiary, removeDiaryOf } from './dreamDiary.ts'
import { choicesHere, takeChoices } from './fileParts.ts'
import { hasPersonal, joinPersonal, personalOf, removePersonal } from './personal.ts'
import { cleanVows, getVows, mergeVows, removeVowsOf, vowsOf } from './vows.ts'

export type { Person }

export interface PeopleState {
  people: Person[]
  activeId: string | null
  /** The person the calendar and good-day finder treat as "me". */
  meId: string | null
}

const now = () => new Date().toISOString()

/** The people as saved. Whoever can be read is kept, each with an id of their own; `was` is what this window showed before another one saved. */
function clean(saved: unknown, lost: () => void, was?: PeopleState): PeopleState {
  // The per-person gender choice the Flying Stars tab used to keep for people saved without a gender. No longer used.
  remove(KEYS.oldFlyingStarsGender)
  const s = isRecord(saved) ? saved : {}
  const people: Person[] = []
  for (const x of Array.isArray(s.people) ? s.people : []) {
    const p = cleanPerson(x, newId, lost)
    if (p) people.push(people.some((q) => q.id === p.id) ? { ...p, id: newId() } : p)
    else lost()
  }
  const here = (id: unknown) => people.find((p) => p.id === String(id))?.id
  // Each window keeps the person it shows.
  if (people.length) return { ...s, people, activeId: here(was?.activeId) ?? here(s.activeId) ?? people[0].id, meId: here(s.meId) ?? null }
  if (saved !== undefined && !Array.isArray(s.people)) lost()
  // First run: carry over the single chart form the app used to keep.
  const old = readJson<unknown>(KEYS.oldChartForm, null)
  const first: Person = { id: newId(), form: isRecord(old) ? cleanForm(old) : NEW_FORM, updated: now() }
  return { people: [first], activeId: first.id, meId: null }
}

const store = createSaved(KEYS.people, clean)

export const getPeople = (): PeopleState => store.get()

/** Changes one person, as they are saved now. */
const edit = (id: string, change: (p: Person) => Person) => store.change((s) => ({ ...s, people: s.people.map((p) => (p.id === id ? change(p) : p)) }))
const find = (id: string) => getPeople().people.find((p) => p.id === id)

export function usePeople(): PeopleState {
  return useStore(store)
}

export function activePerson(s: PeopleState = getPeople()): Person {
  return s.people.find((p) => p.id === s.activeId) ?? s.people[0]
}

/** The person's name, or "Person 2" when none was given (undefined for `i`: with no number). */
export function personLabel(p: Person, i: number | undefined, lang: Lang): string {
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

/** Nobody here has a birth date yet: the whole app is the welcome screen (J123). */
export const noOneYet = (s: PeopleState): boolean => s.people.every(isUnfilled)

/** Nobody has put in so much as a name or a date. */
export const isUntouched = (p: Person): boolean => !p.form.name.trim() && !formShown(p).date

/** The details as the birth form shows them: the old example's date and time are nobody's, so their boxes are empty. */
export const formShown = (p: Pick<Person, 'form' | 'confirmed'>): FormState => (!p.confirmed && isExample(p.form) ? NEW_FORM : p.form)

/** "Yes, these are the right details", for the few whose birth really equals the example. */
export function confirmPerson(id: string): void {
  edit(id, (p) => ({ ...p, confirmed: true, dateOnly: undefined }))
}

/**
 * Which of two charts fits a birth on a border (J85); null takes the choice back. The birth details
 * themselves stay as they are, so a locked person can choose too.
 */
export function chooseChart(id: string, pick: FormState['borderPick'] | null): void {
  const updated = now()
  edit(id, (p) => ({ ...p, form: { ...p.form, borderPick: pick ?? undefined }, updated }))
}

/** Keeps an hour as the person's guess, for someone whose birth time is unknown (J82). A locked person stays as they are. */
export function guessTime(id: string, time: string): void {
  const updated = now()
  edit(id, (p) => (!p.locked && p.form.timeUnknown ? { ...p, form: { ...p.form, time, timeUnknown: false, timeGuess: { time } }, updated } : p))
}

/** What becomes of the guess: the time is right after all, or it is unknown again. */
export function settleGuess(id: string, right: boolean): void {
  const updated = now()
  edit(id, (p) => {
    if (p.locked || !guessedTime(p.form)) return p
    const { timeGuess: _, ...form } = p.form
    return right ? { ...p, form, updated } : { ...p, form: { ...form, time: '', timeUnknown: true }, updated }
  })
}

/** `given`: what the person has just said, which can be what the form already held. */
export function updatePerson(id: string, form: FormState, given?: Given): void {
  const updated = now()
  edit(id, (p) => {
    if (p.locked) return p
    const sex = given === 'sex' || form.gender !== p.form.gender
    const place = given === 'place' || (!!form.place && !!p.form.place && form.place.name !== p.form.place.name)
    return { ...p, form, updated, dateOnly: stillAssumed(p.dateOnly, sex, place), ...(isExample(form) ? { confirmed: true } : {}) }
  })
}

/** What is still assumed once the sex or the place is given. */
function stillAssumed(was: Person['dateOnly'], sexGiven: boolean, placeGiven: boolean): Person['dateOnly'] {
  const sex = (was === true || was === 'sex') && !sexGiven
  const place = (was === true || was === 'place') && !placeGiven
  return sex && place ? true : sex ? 'sex' : place ? 'place' : undefined
}

/** What the welcome screen's form opens with: whatever was already typed for the person shown. */
export function startForm(): FormState {
  const p = activePerson()
  return isUnfilled(p) && !p.locked ? formShown(p) : NEW_FORM
}

/** The sex or place in a form is somebody's own: just given, or no longer what an empty form holds. */
export const isGiven = (what: Given, form: FormState, given: readonly Given[]): boolean =>
  given.includes(what) || (what === 'sex' ? form.gender !== NEW_FORM.gender : form.place?.name !== NEW_FORM.place?.name)

/**
 * The first person, from the welcome screen (J123): a birth date, with whatever else they gave. They
 * take the place of the person nobody has filled in, so what is saved under that one stays theirs;
 * anyone real, or locked, is left as they are.
 */
export function startWith(form: FormState, given: readonly Given[] = []): void {
  const p = activePerson()
  const fill = {
    form: { ...form, timeUnknown: form.timeUnknown || !form.time },
    updated: now(),
    dateOnly: stillAssumed(true, isGiven('sex', form, given), isGiven('place', form, given)),
    ...(isExample(form) ? { confirmed: true } : {}),
  }
  if (isUnfilled(p) && !p.locked) edit(p.id, (x) => ({ ...x, ...fill }))
  else append({ id: newId(), ...fill })
}

const append = (p: Person) => store.change((s) => ({ ...s, people: [...s.people, p], activeId: p.id }))

export function addPerson(form: FormState = NEW_FORM): string {
  const p: Person = { id: newId(), form, updated: now() }
  append(p)
  return p.id
}

export function setLocked(id: string, locked: boolean): void {
  edit(id, (p) => ({ ...p, locked }))
}

/** Everything of theirs goes: birth details, promises, diary, names, numbers and homes. */
export function removePerson(id: string): void {
  if (find(id)?.locked) return
  const blank: Person = { id: newId(), form: NEW_FORM, updated: now() }
  store.change((s) => {
    const left = s.people.filter((p) => p.id !== id)
    const people = left.length ? left : [blank]
    return { ...s, people, activeId: s.activeId === id ? people[0].id : s.activeId, meId: s.meId === id ? null : s.meId }
  })
  removeVowsOf(id)
  removeDiaryOf(id)
  removePersonal(id)
  // The form an old version kept before there were saved people may be theirs too; it was carried over long ago.
  remove(KEYS.oldChartForm)
  // With nobody filled in left, the calendars' own chart would still be the one of whoever went.
  if (isUnfilled(activePerson())) setMyChart(null)
}

export function setActive(id: string): void {
  store.change((s) => ({ ...s, activeId: id }))
}

export function setMe(id: string | null): void {
  store.change((s) => ({ ...s, meId: id }))
}

// ---------- Download and load ----------

const FILE_KIND = 'bazi-iching-people'

/**
 * Everything worth taking to a new device (fileParts.ts says what): the people with their promises,
 * diary, names, numbers and homes, and the choices made on this device. The version stays 1: an older
 * app reads the parts it knows and leaves the rest.
 */
export function exportPeople(s: PeopleState = getPeople()): string {
  const ids = s.people.map((p) => p.id)
  const dreamDiary = getDiary().filter((e) => ids.includes(e.person))
  return JSON.stringify({ kind: FILE_KIND, version: 1, exported: now(), ...s, ...(dreamDiary.length ? { dreamDiary } : {}), vows: getVows(), ...personalOf(ids), choices: choicesHere() }, null, 2)
}

/** What came of opening a people file. */
export interface Opened {
  /** People who are here now as they are in the file. */
  loaded: number
  /** Kept as they are here: changed later than the file's copy, or locked. */
  stayed: number
  /** Not in a state to be read, so left out. */
  left: number
  /** Loaded without a date, time or place that couldn't be read. */
  mended: number
  /** False when the browser had no room, so it all goes when the app is closed. */
  kept: boolean
  /** The choices in the file were taken too: nobody was filled in here yet. */
  choices: boolean
}

/** Whether anything besides birth details is saved for this person. */
const hasMore = (id: string): boolean =>
  !!draftOf(id) || getDiary().some((e) => e.person === id) || vowsOf(id).length > 0 || hasPersonal(id)

/** Reads a downloaded file into the people here. The later copy of a person wins, and a locked person is never changed. Throws, in the reader's words, when nothing can be taken from it. */
export function importPeople(text: string): Opened {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    if (text.includes(FILE_KIND)) throw new Error(tr({ en: 'This people file is damaged or was only half saved, so it can’t be read. Nothing here has changed.', th: 'อ่านไฟล์นี้ไม่ได้ ไฟล์เสียหรือบันทึกมาไม่ครบ ข้อมูลในเครื่องยังอยู่เหมือนเดิม' }))
    // Anything else gets the same answer as any other wrong file.
  }
  if (!isRecord(data) || data.kind !== FILE_KIND || !Array.isArray(data.people)) throw new Error(tr({ en: 'This is not a people file from this app.', th: 'ไฟล์นี้ไม่ใช่ไฟล์รายชื่อจากแอปนี้' }))
  const { people: list, activeId, meId } = data as { people: unknown[]; activeId?: unknown; meId?: unknown }
  let mended = 0
  const incoming = list.flatMap((x) => {
    let whole = true
    const p = cleanPerson(x, newId, () => { whole = false })
    if (p && !whole) mended++
    return p ?? []
  })
  const left = list.length - incoming.length
  if (!incoming.length)
    throw new Error(left ? tr({ en: 'Nobody in this file could be read, so nothing here has changed.', th: 'อ่านข้อมูลคนในไฟล์นี้ไม่ได้เลย ข้อมูลในเครื่องยังอยู่เหมือนเดิม' }) : tr({ en: 'The file has no people in it.', th: 'ในไฟล์ไม่มีรายชื่อใครเลย' }))
  const time = now()
  /** The copy of a person to keep: theirs from the file, unless the one here is locked or changed later. */
  const stays = (have: Person | undefined, p: Person) => !!have && (!!have.locked || (have.updated > p.updated && (!isUnfilled(have) || isUnfilled(p))))
  const before = getPeople()
  const stayed = incoming.filter((p) => stays(before.people.find((q) => q.id === p.id), p)).length
  // On a new phone nobody is filled in yet: the file's people take over, and an empty form gives way to them.
  const nobody = before.people.every((p) => isUnfilled(p) && !p.locked)
  const drop = nobody ? before.people.filter((p) => isUntouched(p) && !hasMore(p.id)).map((p) => p.id) : []
  const from = (id: unknown) => incoming.find((p) => p.id === String(id))?.id
  let kept = store.change((s) => {
    const byId = new Map(s.people.filter((p) => !drop.includes(p.id)).map((p) => [p.id, p]))
    for (const p of incoming) if (!stays(byId.get(p.id), p)) byId.set(p.id, { ...p, updated: p.updated || time })
    const people = [...byId.values()]
    return nobody ? { ...s, people, activeId: from(activeId) ?? incoming[0].id, meId: from(meId) ?? null } : { ...s, people, meId: s.meId ?? from(meId) ?? null }
  })
  const ids = getPeople().people.map((p) => p.id)
  kept = importDiary(data.dreamDiary, ids) && kept
  kept = mergeVows(cleanVows(data.vows), ids) && kept
  kept = joinPersonal(data, ids) && kept
  const choices = nobody && takeChoices(data.choices)
  return { loaded: incoming.length - stayed, stayed, left, mended, kept, choices }
}

export function downloadPeople(): void {
  download(`bazi-people-${todayIso()}.json`, exportPeople(), 'application/json')
}

/** For tests. */
export function _resetPeopleCache(): void {
  store.forget()
}
