// The day as a picture to share (ROADMAP J40): the same answer as the page's card, without a name.
import { dayWord, type ArtDay, type Grade } from '../../calendar/gooddays/types.ts'
import { GRADE_WORD, type Tone } from '../../core/tone/index.ts'
import { longDate } from '../../i18n/dates.ts'
import { pick, tr, type Lang, type Tr } from '../../i18n/lang.ts'
import type { ArtLuck } from '../../lucky/lucky.ts'
import type { ShareCard } from '../../shared/picture/card.ts'
import { artName } from './dayParts.ts'
import { dayAdvice } from './plainToday.ts'
import { TODAY_PAGE_WORDS as W } from './words.ts'

const TONE: Record<Grade, Tone> = { Excellent: 'good', Good: 'good', Fair: 'mixed', Avoid: 'hard' }

/** `grade` is null when each art answers on its own; then the arts are listed, as on the page. */
export function dayCard({ iso, live, grade, arts, aim, luck, lang }: { iso: string; live: boolean; grade: Grade | null; arts: readonly ArtDay[]; aim: Tr; luck: readonly ArtLuck[]; lang: Lang }): ShareCard {
  const w = pick(W, lang)
  const wear = luck.flatMap((a) => a.rows).find((r) => !r.avoid && r.colours.length)
  return {
    over: longDate(iso, lang),
    title: grade ? tr(aim, lang) : live ? w.eachArtSaysToday : w.eachArtSaysDay,
    badge: grade ? { text: arts.length === 1 ? dayWord(arts[0], lang) : tr(GRADE_WORD[grade], lang), tone: TONE[grade] } : undefined,
    lines: [
      ...(grade ? [tr(dayAdvice(grade, aim, live, false), lang)] : []),
      ...(wear ? [`${w.cardColours} (${tr(wear.occasion, lang)})`] : []),
    ],
    rows: grade ? undefined : arts.map((a) => ({ text: artName(a.art), value: dayWord(a, lang), tone: TONE[a.grade] })),
    colours: wear?.colours.map((c) => ({ hex: c.hex, name: tr(c.name, lang) })),
  }
}
