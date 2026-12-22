// What the clash-year page and the birthday page share: the person's birth details as these
// pages need them, dates and animals in words, and a place by its id.
import type { Branch } from '../../core/ganzhi/index.ts'
import { BRANCH_INFO } from '../../core/ganzhi/index.ts'
import { addDays, type YMD } from '../../core/time/date.ts'
import { THAI_DAY_START } from '../../arts/thaiRules.ts'
import { pick, useLang, type Lang } from '../../i18n/lang.ts'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { ANIMAL_TH } from '../../people/thaiNames.ts'
import { personLabel } from '../../people/people.ts'
import { usePersonChart } from '../../people/usePerson.ts'
import { PLACES } from '../../sections/pray/data.ts'
import type { Place } from '../../sections/pray/types.ts'
import { BIRTH_WORDS } from './words.ts'

/** The chosen person, or null when nobody's birth details are in yet (the app's first form is an example date). */
export function useBirthPerson() {
  const [lang] = useLang()
  const { view, index } = usePersonChart()
  if (!view || JSON.stringify(view.person.form) === JSON.stringify(DEFAULT_FORM)) return null
  const [year, month, day] = view.person.form.date.split('-').map(Number)
  const birth: YMD = { year, month, day }
  // The Thai day starts at 06:00: a birth before that belongs to the day before, as on the Thai chart.
  const { time } = view.views.chart.input
  const thaiDay = time && time.hour * 60 + time.minute < THAI_DAY_START ? addDays(birth, -1) : birth
  return { name: personLabel(view.person, index, lang), birth, time, thaiDay, sex: view.person.form.gender, views: view.views }
}

export { todayYmd } from '../../core/time/index.ts'

/** 0 Sunday to 6 Saturday. */
export const weekdayOf = (d: YMD): number => new Date(Date.UTC(d.year, d.month - 1, d.day)).getUTCDay()

/** "Saturday 6 February 2027", "วันเสาร์ที่ 6 ก.พ. 2570". */
export function longDate(d: YMD, lang: Lang): string {
  const w = pick(BIRTH_WORDS, lang)
  return w.date(w.weekdays[weekdayOf(d)], d.day, w.months[d.month - 1], w.year(d.year))
}

/** "Dog", "จอ". */
export const animalName = (b: Branch, lang: Lang): string => (lang === 'th' ? ANIMAL_TH[b] : BRANCH_INFO[b].animal)

/** A place in Places to pray, by its id. The test checks every id these pages use. */
export const placeById = (id: string): Place => PLACES.find((p) => p.id === id)!
