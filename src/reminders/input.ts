// Whose day and which arts the reminders are for, read from what is saved on the device. The
// person is the one marked "me", or else the one chosen in the header.
import { followedIn } from '../shared/tradition.ts'
import type { ArtId } from '../arts/ids.ts'
import { chosenArts, loadArt, pageChoice } from '../calendar/gooddays/choices.ts'
import { getLensState, lensArts, lensCultures, lensView, shownOrigins, type LensState } from '../shared/lens/lens.ts'
import { getLang } from '../i18n/lang.ts'
import { activePerson, getPeople, type Person } from '../people/people.ts'
import { personFor } from '../people/usePerson.ts'
import type { PlanInput } from './plan.ts'
import { getReminders } from './settings.ts'
import { vowDays } from './vows.ts'

export function reminderPerson(s = getPeople()): Person {
  return s.people.find((p) => p.id === s.meId) ?? activePerson(s)
}

/**
 * The arts for "a good day is coming". With "Combine the arts" off the arts are never put together,
 * here no more than on the pages: the art the Good days page shows answers alone, and that page is
 * where the notice leads (ROADMAP J74).
 */
export function goodDayArts(s: LensState): ArtId[] {
  return lensView(s).combined ? lensArts(s.lens) : chosenArts(pageChoice(loadArt(), s.lens, false), false, s.lens)
}

export function planInput(): PlanInput {
  const s = getPeople()
  const p = reminderPerson(s)
  const state = getLensState()
  const { lens } = state
  const settings = getReminders()
  return {
    settings,
    person: personFor(s, p, getLang()).view?.views ?? null,
    ...(p.id !== s.meId && s.people.length > 1 && p.form.name.trim() && { who: p.form.name.trim() }),
    arts: lensArts(lens),
    goodDayArts: goodDayArts(state),
    cultures: settings.followed ? shownOrigins(lens) : lensCultures(lens),
    own: followedIn(lensView(state).arts),
    lang: getLang(),
    vows: vowDays(p.id),
  }
}
