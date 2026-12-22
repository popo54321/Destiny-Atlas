import { shortDate } from '../../i18n/dates.ts'
import type { Lang } from '../../i18n/lang.ts'
import { isUnfilled, personLabel, type Person } from '../../people/people.ts'
import type { CardPerson } from './card.ts'

/** A saved person as a picture may name them, if the switch for it is turned on: the name, and the birthday without the time or place. */
export const cardPerson = (p: Person, index: number, lang: Lang): CardPerson => ({
  name: personLabel(p, index, lang),
  born: isUnfilled(p) ? undefined : shortDate(p.form.date, lang),
})
