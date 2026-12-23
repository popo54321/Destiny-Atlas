// The one check on a saved person, whichever way they come in: from storage, from a people file or from
// an older version. Everything that reads a person may then trust each field to be what its type says.
import { normaliseGender } from '../chart/engine/chart.ts'
import type { Given } from '../chart/BirthFields.tsx'
import { NEW_FORM, guessedTime, type FormState } from '../chart/formState.ts'
import { BRANCHES } from '../core/ganzhi/index.ts'
import { isRecord, savedTime } from '../core/store/index.ts'
import { daysInMonth, pad2 } from '../core/time/index.ts'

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

/** Names are drawn, copied and put in files, so they hold one line of a sensible length. */
const LONGEST = 200
const line = (v: unknown): string => (typeof v === 'string' ? v.replace(/[\p{Cc}\u2028\u2029]+/gu, ' ').slice(0, LONGEST) : '')

/** A real date from 1800 to 2200, the years the date boxes take, or ''. */
function birthDate(v: unknown): string {
  const m = typeof v === 'string' ? /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(v) : null
  if (!m) return ''
  const [year, month, day] = m.slice(1).map(Number)
  const real = year >= 1800 && year <= 2200 && month >= 1 && month <= 12 && day >= 1 && day <= daysInMonth(year, month)
  return real ? `${m[1]}-${pad2(month)}-${pad2(day)}` : ''
}

/** "09:31", also from "9:31" and "09:31:00", or ''. */
function clockTime(v: unknown): string {
  const m = typeof v === 'string' ? /^(\d{1,2}):(\d{2})(?::[\d.]+)?$/.exec(v) : null
  return m && Number(m[1]) < 24 && Number(m[2]) < 60 ? `${pad2(Number(m[1]))}:${m[2]}` : ''
}

const within = (v: unknown, most: number): v is number => typeof v === 'number' && Math.abs(v) <= most
const typed = (v: unknown): string => (typeof v === 'number' ? String(v) : line(v))

/** The place, or null when it can't be used: the form then asks for the time zone, and no town is made up. */
function birthPlace(v: unknown): FormState['place'] {
  if (!isRecord(v) || !line(v.name) || !line(v.timeZone) || !within(v.latitude, 90) || !within(v.longitude, 180)) return null
  const words = Object.fromEntries(Object.entries(v).filter(([, x]) => typeof x === 'string').map(([k, x]) => [k, line(x)]))
  return { ...words, name: line(v.name), country: line(v.country), timeZone: line(v.timeZone), latitude: v.latitude, longitude: v.longitude }
}

function borderPick(v: unknown): FormState['borderPick'] {
  if (!isRecord(v) || typeof v.at !== 'string') return undefined
  const hour = BRANCHES.find((b) => b === v.hour)
  const night = v.night === 'same' || v.night === 'next' ? v.night : undefined
  const leap = v.leap === 'this' || v.leap === 'next' ? v.leap : undefined
  return { at: v.at, ...(hour && { hour }), ...(night && { night }), ...(leap && { leap }) }
}

/**
 * Every field of a birth made safe, those an older version didn't have filled in. `lost` is called for
 * one that held something unusable. A place that was only the app's own (`placeAssumed`) is put back instead.
 */
export function cleanForm(saved: Record<string, unknown>, lost: () => void = () => {}, placeAssumed = false): FormState {
  const { borderPick: pick, timeGuess: guess, ...f } = saved
  const either = <T>(v: unknown, clean: T, empty: T): T => {
    if (clean === empty && v !== undefined && v !== null && v !== '') lost()
    return clean
  }
  const chosen = borderPick(pick)
  const guessed = isRecord(guess) ? clockTime(guess.time) : ''
  const place = f.place === undefined || (placeAssumed && f.place !== null && !birthPlace(f.place)) ? NEW_FORM.place : either(f.place, birthPlace(f.place), null)
  return {
    ...f,
    name: either(f.name, line(f.name), ''),
    date: either(f.date, birthDate(f.date), ''),
    time: either(f.time, clockTime(f.time), ''),
    timeUnknown: f.timeUnknown === true,
    place,
    // A place with only its time zone left is still worth that.
    manualZone: typed(f.manualZone) || (!place && isRecord(f.place) ? line(f.place.timeZone) : ''),
    manualLongitude: typed(f.manualLongitude),
    manualLatitude: typed(f.manualLatitude),
    gender: normaliseGender(f.gender),
    ...(f.thaiYearChecked === undefined ? {} : { thaiYearChecked: f.thaiYearChecked === true }),
    ...(chosen && { borderPick: chosen }),
    ...(guessed && { timeGuess: { time: guessed } }),
  }
}

/**
 * A person with every field safe, or null for what isn't one: no details, or neither a name nor a date
 * in them. `updated` is '' when it isn't known, which is older than any other.
 */
export function cleanPerson(saved: unknown, newId: () => string, lost?: () => void): Person | null {
  if (!isRecord(saved) || !isRecord(saved.form)) return null
  const { name, date } = saved.form
  if (typeof date !== 'string' && !line(name).trim()) return null
  const { locked, confirmed, dateOnly, ...rest } = saved
  // A guessed time used to put `dateOnly` by, inside the guess (until J117).
  const { timeGuess } = saved.form
  const byGuess = isRecord(timeGuess) && timeGuess.dateOnly === true
  const known = ([true, 'sex', 'place'] as const).find((x) => x === dateOnly)
  const form = cleanForm(saved.form, lost, byGuess || known === true || known === 'place')
  const assumed = byGuess && guessedTime(form) ? true : known
  const id = typeof saved.id === 'number' ? String(saved.id) : line(saved.id)
  return {
    ...rest,
    id: id || newId(),
    form,
    updated: savedTime(saved.updated),
    ...(locked === true && { locked }),
    ...(confirmed === true && { confirmed }),
    ...(assumed && { dateOnly: assumed }),
  }
}
