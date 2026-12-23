import { ymdOf } from '../core/time/index.ts'
import { BIRTH_TIME } from './engine/artTime.ts'
import { bornAt, type BorderPick } from './engine/border.ts'
import type { ChartInput, Gender } from './engine/chart.ts'
import { BUILT_IN_PLACES, type Place } from './engine/places.ts'
import { tr } from '../i18n/lang.ts'

export interface FormState {
  name: string
  date: string // yyyy-mm-dd
  time: string // hh:mm
  timeUnknown: boolean
  place: Place | null
  manualZone: string
  manualLongitude: string
  manualLatitude: string
  gender: Gender
  /** The person has said which count the พ.ศ. year of a birth in January to March before 2484 is in, so it is not asked again. */
  thaiYearChecked?: boolean
  /** Which of two charts the person chose for a birth on a border, and the birth it was chosen for (`bornAt`). A choice for another birth is not read. */
  borderPick?: BorderPick & { at: string }
  /** The time is the person's guess (J82), and holds as one while `time` is still this. `dateOnly` is only in what was saved before J117 (people.ts, `readPerson`). */
  timeGuess?: { time: string; dateOnly?: boolean }
}

/** The birth time, when it is only a guess. */
export const guessedTime = (f: FormState): string | null => (!f.timeUnknown && f.timeGuess && f.timeGuess.time === f.time ? f.time : null)

export const DEFAULT_FORM: FormState = {
  name: '',
  date: '1990-01-01',
  time: '12:00',
  timeUnknown: false,
  place: BUILT_IN_PLACES[0],
  manualZone: '',
  manualLongitude: '',
  manualLatitude: '',
  gender: 'male',
}

/** What a new person's form opens with: no birth date and no time, so nothing made up is read as theirs. */
export const NEW_FORM: FormState = { ...DEFAULT_FORM, date: '', time: '', timeUnknown: true }

export function formToInput(f: FormState): ChartInput {
  const { year, month, day } = ymdOf(f.date)
  if (!year || !month || !day) throw new Error(tr({ en: 'Enter a birth date.', th: 'ใส่วันเกิด' }))
  let time: ChartInput['time'] = null
  // With the tick off and the box still empty, the time is as unknown as before.
  if (!f.timeUnknown && f.time) {
    const [hour, minute] = f.time.split(':').map(Number)
    if (!Number.isInteger(hour) || !Number.isInteger(minute)) throw new Error(tr({ en: 'Enter a birth time, or tick "Time unknown".', th: 'ใส่เวลาเกิด หรือติ๊ก "ไม่รู้เวลาเกิด"' }))
    time = { hour, minute }
  }
  let timeZone: string
  let longitude: number | undefined
  let latitude: number | undefined
  if (f.place) {
    timeZone = f.place.timeZone
    longitude = f.place.longitude
    latitude = f.place.latitude
  } else {
    timeZone = f.manualZone.trim()
    if (!timeZone) throw new Error(tr({ en: 'Enter a time zone, such as Asia/Bangkok.', th: 'ใส่เขตเวลา เช่น Asia/Bangkok' }))
    try {
      new Intl.DateTimeFormat('en', { timeZone })
    } catch {
      throw new Error(tr({ en: `"${timeZone}" is not a time zone name. Try one like Asia/Bangkok.`, th: `"${timeZone}" ไม่ใช่ชื่อเขตเวลา ลองใส่แบบ Asia/Bangkok` }))
    }
    if (f.manualLongitude.trim()) {
      longitude = Number(f.manualLongitude)
      if (Number.isNaN(longitude) || Math.abs(longitude) > 180) throw new Error(tr({ en: 'Longitude must be between -180 and 180.', th: 'ลองจิจูดต้องอยู่ระหว่าง -180 ถึง 180' }))
    }
    if ((f.manualLatitude ?? '').trim()) {
      latitude = Number(f.manualLatitude)
      if (Number.isNaN(latitude) || Math.abs(latitude) > 90) throw new Error(tr({ en: 'Latitude must be between -90 and 90.', th: 'ละติจูดต้องอยู่ระหว่าง -90 ถึง 90' }))
    }
  }
  const input: ChartInput = {
    date: { year, month, day },
    time,
    timeZone,
    longitude,
    latitude,
    placeName: f.place?.name,
    gender: f.gender,
    ...BIRTH_TIME,
  }
  if (f.borderPick?.at !== bornAt(input)) return input
  const { hour, night, leap } = f.borderPick
  return { ...input, borderPick: { hour, night, leap } }
}

