// The small arts (ROADMAP J98, docs/world-2026/arts/app-fit.md part 5): one list, which the Short
// readings page (#short), Readings and Year ahead all read. A small art is one card that answers one
// question. It has no ArtId, can't be ticked in "What to see", and never joins the combined answer.
//
// To add one: its rules and words in this folder, its card in src/pages/small/, and one entry here
// (HANDOVER "Short readings (J98)"). An art that answers two questions, such as what your birth day
// means and what today is, has two entries, one for each card.
import type { ReactNode } from 'react'
import type { CultureId } from '../../arts/ids.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import type { YMD } from '../../core/time/date.ts'
import { SMALL_WORDS } from '../../pages/small/words.ts'
import { ORIGINS, type OriginId } from '../../systems/regions.ts'
import type { Both } from '../content.types.ts'

/** What a person comes to ask, in the order of the page's headings. */
export const SMALL_QUESTIONS = ['birth', 'today', 'year'] as const
export type SmallQuestion = (typeof SMALL_QUESTIONS)[number]

/** A birth detail a card can't do without. A time that only makes it finer is not a need. */
export type SmallNeed = 'date' | 'time' | 'sex'

/** What a card is given. */
export interface SmallCardProps {
  /** The birth date, by the calendar where the person was born. */
  birth: YMD
  chart: ChartResult
}

export type SmallCard = (props: SmallCardProps) => ReactNode

export interface SmallArt {
  /** Lower case with hyphens. Never change one. */
  id: string
  /** Whose art it is. The page prints this people's name over the card. */
  origin: OriginId
  name: Both
  /** One line on what the card tells you. */
  note: Both
  answers: SmallQuestion
  /**
   * Empty for a card that rests on today's date alone: it shows before anyone has given their birth
   * details, so it takes no props.
   */
  needs: readonly SmallNeed[]
  /** Fetches the card, so an art costs nothing until a page shows it. */
  load: () => Promise<SmallCard>
}

/**
 * In the order they are shown. Readings and Year ahead stop after two, and somebody who sees everything
 * gets the first two of a question, so add a new one below the three that stood on those pages first.
 */
export const SMALL_ARTS: readonly SmallArt[] = [
  {
    id: 'seven',
    origin: 'thai',
    name: { en: SMALL_WORDS.en.seven.title, th: SMALL_WORDS.th.seven.title },
    note: { en: SMALL_WORDS.en.seven.note, th: SMALL_WORDS.th.seven.note },
    answers: 'birth',
    needs: ['date'],
    load: () => import('../../pages/small/SevenNumbers.tsx').then((m) => m.SevenNumbers),
  },
  {
    id: 'maya',
    origin: 'maya',
    name: { en: SMALL_WORDS.en.maya.title, th: SMALL_WORDS.th.maya.title },
    note: { en: SMALL_WORDS.en.maya.note, th: SMALL_WORDS.th.maya.note },
    answers: 'birth',
    needs: ['date'],
    load: () => import('../../pages/small/MayaDay.tsx').then((m) => m.MayaDay),
  },
  {
    id: 'korean',
    origin: 'korean',
    name: { en: SMALL_WORDS.en.book.title, th: SMALL_WORDS.th.book.title },
    note: { en: SMALL_WORDS.en.book.note, th: SMALL_WORDS.th.book.note },
    answers: 'year',
    needs: ['date'],
    load: () => import('../../pages/small/KoreanYearBook.tsx').then((m) => m.default),
  },
]

/** The small arts that answer one question. */
export const smallArtsOn = (question: SmallQuestion, list: readonly SmallArt[] = SMALL_ARTS): SmallArt[] => list.filter((a) => a.answers === question)

/** How many small arts a page other than Short readings shows. */
export const SMALL_MOST = 2

/**
 * The small arts Readings or Year ahead shows for a question: those of the cultures on the page, or of
 * any people when the page shows everything. Two at most; the page links to Short readings for the rest.
 */
export function smallArtsBeside(question: SmallQuestion, cultures: readonly CultureId[], everything: boolean, list: readonly SmallArt[] = SMALL_ARTS): SmallArt[] {
  const fits = (o: OriginId) => everything || cultures.some((c) => c === o || ORIGINS[o].withCultures.includes(c))
  return smallArtsOn(question, list)
    .filter((a) => fits(a.origin))
    .slice(0, SMALL_MOST)
}
