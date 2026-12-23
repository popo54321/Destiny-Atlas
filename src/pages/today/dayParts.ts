// Shared parts of the day reading: weekday and rating words, and the saved choices.
import { DAYS_EN, WEEKDAYS_TH } from '../../i18n/dates.ts'
import type { ArtId } from '../../arts/types.ts'
import { PURPOSES } from '../../calendar/purposes.ts'
import { ART_ORDER, artNameIn, hm, type Place } from '../../calendar/gooddays/types.ts'
import { placeNameIn } from '../../shared/homeTown/homeTown.ts'
import { getLang, tr, type Tr } from '../../i18n/lang.ts'
import { KEYS, readJson } from '../../core/store/index.ts'
import { NAME_IN_GROUP, SLOT_WORD } from '../../core/tone/index.ts'

export const WEEK: Tr[] = DAYS_EN.map((en, i) => ({ en, th: WEEKDAYS_TH[i] }))
export const WORD = SLOT_WORD
const IN_GROUP: Partial<Record<ArtId, Tr>> = NAME_IN_GROUP
export const end = (m: number) => (m >= 1440 ? '24:00' : hm(m))

export interface Saved {
  purpose: string
  place: 'bangkok' | 'birth'
  waking: boolean
  /** Arts the person has switched off with the filter. */
  hidden: ArtId[]
}
export function load(): Saved {
  const v = readJson<Partial<Saved> | null>(KEYS.today, null) ?? {}
  return {
    purpose: PURPOSES.some((p) => p.id === v.purpose) ? v.purpose! : 'any',
    place: v.place === 'birth' ? 'birth' : 'bangkok',
    waking: typeof v.waking === 'boolean' ? v.waking : false,
    hidden: Array.isArray(v.hidden) ? v.hidden.filter((a): a is ArtId => ART_ORDER.includes(a as ArtId)) : [],
  }
}

export const artName = (a: ArtId) => (IN_GROUP[a] ? tr(IN_GROUP[a]) : artNameIn(a))
export const placeName = (p: Place) => placeNameIn(p, getLang())
