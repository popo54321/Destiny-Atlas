// The day's answer, worked out once for everyone who shows it: the Today page (DayReading) and the
// "Your day" card on the home page (YourDay, ROADMAP J30). Both follow "What to see", "Combine the arts" and the
// Today page's own saved choices, so they can never say different things (ROADMAP J22).
import { PURPOSES, type Purpose } from '../../calendar/purposes.ts'
import { dayAgree, readInSteps, run, type DayAgree } from '../../calendar/gooddays/agree.ts'
import { gradeOfRow } from '../../calendar/gooddays/finder.ts'
import { ART_ORDER, type ArtDay, type DayCtx, type Grade, type Place } from '../../calendar/gooddays/types.ts'
import type { ArtId } from '../../arts/types.ts'
import type { TraditionId } from '../../core/agree/index.ts'
import { BANGKOK } from '../../core/time/index.ts'
import { homePlace } from '../../shared/homeTown/homeTown.ts'
import type { Lang } from '../../i18n/lang.ts'
import type { PersonView } from '../../people/usePerson.ts'
import { memoBy } from '../../shared/agree/memo.ts'
import type { LensView } from '../../shared/lens/lens.ts'
import { weekdayOf, ymdOfIso, type Saved } from './dayParts.ts'

/** Whose hours the saved choice means: the town the person lives in once they picked one, else Bangkok, or the birth place when it is known. */
export const placeOfSaved = (saved: Saved, who: PersonView | null): Place => homePlace() ?? (saved.place === 'birth' && who?.birthPlace ? who.birthPlace : BANGKOK)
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

/** What an answer is asked for: the day, the saved choices, the person and what to see. */
export interface DayAsk {
  iso: string
  saved: Saved
  who: PersonView | null
  lens: LensView
  own: TraditionId | null
  lang: Lang
}

/** The reasons are read in the same plain words as Good days, each art's term kept apart (term.ts). */
const ctxOf = ({ iso, saved, who, lang }: DayAsk): DayCtx => {
  const date = ymdOfIso(iso)
  return { date, iso, weekday: weekdayOf(date), purpose: purposeOfSaved(saved), person: who?.views ?? null, place: placeOfSaved(saved, who), daytimeOnly: saved.waking, lang, plain: true }
}
/** The arts to read: only the ones in the choice of what to see, so a small choice is quick. */
const idsOf = (lens: LensView) => ART_ORDER.filter((a) => lens.has(a))

export function dayAnswer(ask: DayAsk): DayAnswer {
  const { iso, saved, lens, own, lang } = ask
  const ctx = ctxOf(ask)
  const { person, place, purpose } = ctx
  // The arts and the topics are worked out once per day and choice, not on each 30-second clock tick.
  const key = `${iso}|${purpose.id}|${place.name}|${place.latitude}|${saved.waking}|${lang}|${lens.arts}`
  const allArts = memoBy(person, `arts|${key}`, () => idsOf(lens).map((a) => run(a, ctx, purpose)).filter((a): a is ArtDay => !!a))
  const arts = memoBy(allArts, saved.hidden.join(','), () => allArts.filter((a) => !saved.hidden.includes(a.art)))
  const oneAnswer = lens.combined || arts.length === 1
  const ag = arts.length && oneAnswer ? memoBy(arts, `agree|${own}`, () => dayAgree(ctx, arts, { own, topics: true })) : null
  return { ctx, allArts, arts, oneAnswer, ag, grade: ag ? gradeOfRow(ag.head).grade : null }
}

/** The same answer, worked out in short steps (shared/useInSteps.ts): Home does it after it has drawn. */
export function* dayAnswerSteps(ask: DayAsk): Generator<void, DayAnswer> {
  yield* readInSteps(ctxOf(ask), idsOf(ask.lens).filter((a) => !ask.saved.hidden.includes(a)), true)
  return dayAnswer(ask)
}

/** The steps as one stable function for each question, so asking again on a clock tick starts nothing new. */
export function dayAnswerWork(ask: DayAsk): () => Generator<void, DayAnswer> {
  const { saved, who, lens, own, lang, iso } = ask
  const place = placeOfSaved(saved, who)
  return memoBy(who?.views, `steps|${iso}|${purposeOfSaved(saved).id}|${place.name}|${place.latitude}|${saved.waking}|${saved.hidden.join(',')}|${lens.arts}|${lens.combine}|${own}|${lang}`, () => () => dayAnswerSteps(ask))
}

/** One art's own answer out of several that are not combined, for the card that shows one at a time. */
export function answerOfOne(a: DayAnswer, art: ArtId, own: TraditionId | null): DayAnswer {
  const arts = memoBy(a.arts, `one|${art}`, () => a.arts.filter((x) => x.art === art))
  if (!arts.length) return a
  const ag = memoBy(arts, `agree|${own}`, () => dayAgree(a.ctx, arts, { own, topics: true }))
  return { ...a, arts, oneAnswer: true, ag, grade: gradeOfRow(ag.head).grade }
}
