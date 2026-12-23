// What the clash-year page and the birthday page share: the person's birth details as these
// pages need them, and animals in words.
import type { Branch } from '../../core/ganzhi/index.ts'
import { BRANCH_INFO } from '../../core/ganzhi/index.ts'
import { addDays, ymdOf } from '../../core/time/date.ts'
import { THAI_DAY_START } from '../../arts/thaiRules.ts'
import { useLang, type Lang } from '../../i18n/lang.ts'
import { ANIMAL_TH } from '../../people/thaiNames.ts'
import { personLabel } from '../../people/people.ts'
import { usePersonChart } from '../../people/usePerson.ts'

/** The chosen person, or null when nobody's birth details are in yet. */
export function useBirthPerson() {
  const [lang] = useLang()
  const { view, index } = usePersonChart()
  if (!view) return null
  const birth = ymdOf(view.person.form.date)
  // The Thai day starts at 06:00: a birth before that belongs to the day before, as on the Thai chart.
  const { time } = view.views.chart.input
  const thaiDay = time && time.hour * 60 + time.minute < THAI_DAY_START ? addDays(birth, -1) : birth
  return { name: personLabel(view.person, index, lang), birth, time, thaiDay, sex: view.person.form.gender, views: view.views }
}

/** "Dog", "จอ". */
export const animalName = (b: Branch, lang: Lang): string => (lang === 'th' ? ANIMAL_TH[b] : BRANCH_INFO[b].animal)
