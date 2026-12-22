// The day's answer, worked out once for everyone who shows it: the Today page (DayReading) and the
// cow's line on the home page (TodayLine). Both follow "What to see", "Combine the arts" and the
// Today page's own saved choices, so they can never say different things (ROADMAP J22).
import { PURPOSES, type Purpose } from '../../calendar/purposes.ts'
import { dayAgree, type DayAgree } from '../../calendar/gooddays/agree.ts'
import { gradeOfRow } from '../../calendar/gooddays/finder.ts'
import type { ArtDay, DayCtx, Grade, Place } from '../../calendar/gooddays/types.ts'
import type { TraditionId } from '../../core/agree/index.ts'
import { BANGKOK } from '../../core/time/index.ts'
import type { Lang } from '../../i18n/lang.ts'
import type { PersonView } from '../../people/usePerson.ts'
import { memoBy } from '../../shared/agree/memo.ts'
import type { LensView } from '../../shared/lens/lens.ts'
import { artsFor, weekdayOf, ymdOfIso, type Saved } from './dayParts.ts'

/** Whose hours the saved choice means: Bangkok, or the person's birth place when it is known. */
export const placeOfSaved = (saved: Saved, who: PersonView | null): Place => (saved.place === 'birth' && who?.birthPlace ? who.birthPlace : BANGKOK)
export const purposeOfSaved = (saved: Saved): Purpose => PURPOSES.find((p) => p.id === saved.purpose) ?? PURPOSES[0]

export interface DayAnswer {
  ctx: DayCtx
  /** The arts in the choice of what to see that read this day. */
  allArts: ArtDay[]
  /** Of those, the ones not switched off with the page's own filter. */
  arts: ArtDay[]
  /** One answer for the day: the arts are combined, or one art answers alone. */
  oneAnswer: boolean
  /** The day read topic by topic; null when each art answers on its own. */
  ag: DayAgree | null
  /** The one answer's grade; with one art, that art's own. */
  grade: Grade | null
}

export function dayAnswer({ iso, saved, who, lens, own, lang }: { iso: string; saved: Saved; who: PersonView | null; lens: LensView; own: TraditionId | null; lang: Lang }): DayAnswer {
  const person = who?.views ?? null
  const place = placeOfSaved(saved, who)
  const purpose = purposeOfSaved(saved)
  const date = ymdOfIso(iso)
  const ctx: DayCtx = { date, iso, weekday: weekdayOf(date), purpose, person, place, daytimeOnly: saved.waking, lang }
  // The arts and the topics are worked out once per day and choice, not on each 30-second clock tick.
  const key = `${iso}|${purpose.id}|${place.name}|${place.latitude}|${saved.waking}|${lang}`
  const everyArt = memoBy(person, `arts|${key}`, () => artsFor(iso, purpose.id, place, saved.waking, person, lang))
  const allArts = memoBy(everyArt, `lens|${lens.lens}`, () => everyArt.filter((a) => lens.has(a.art)))
  const arts = memoBy(allArts, saved.hidden.join(','), () => allArts.filter((a) => !saved.hidden.includes(a.art)))
  const oneAnswer = lens.combined || arts.length === 1
  const ag = arts.length && oneAnswer ? memoBy(arts, `agree|${own}`, () => dayAgree(ctx, arts, { own, topics: true })) : null
  return { ctx, allArts, arts, oneAnswer, ag, grade: ag ? gradeOfRow(ag.head).grade : null }
}
