// Whose day and which arts the reminders are for, read from what is saved on the device. The
// person is the one marked "me", or else the one chosen in the header.
import { getTradition } from '../shared/tradition.ts'
import { getLensState, lensArts, lensCultures } from '../shared/lens/lens.ts'
import { getSharedSettings } from '../shared/settings.ts'
import { getLang } from '../i18n/lang.ts'
import { activePerson, getPeople, type Person } from '../people/people.ts'
import { personFor } from '../people/usePerson.ts'
import type { PlanInput } from './plan.ts'
import { getReminders } from './settings.ts'
import { VOWS } from './vows.ts'

export function reminderPerson(s = getPeople()): Person {
  return s.people.find((p) => p.id === s.meId) ?? activePerson(s)
}

export function planInput(): PlanInput {
  const s = getPeople()
  const p = reminderPerson(s)
  const { lens } = getLensState()
  return {
    settings: getReminders(),
    person: personFor(s, p, getSharedSettings().ziHourRule).view?.views ?? null,
    arts: lensArts(lens),
    cultures: lensCultures(lens),
    own: getTradition(),
    lang: getLang(),
    vows: VOWS?.(p.id) ?? [],
  }
}
