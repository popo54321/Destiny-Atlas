// One art's result in the words of its own card.
import type { Verdict } from '../../core/agree/index.ts'
import { GRADE_WORD } from '../../core/tone/index.ts'
import type { Tr } from '../../i18n/lang.ts'

/** One art's result in the words of its own card (GRADE_WORD); one art is never split. */
export const SOLO_WORD: Record<Verdict, Tr> = { veryGood: GRADE_WORD.Excellent, good: GRADE_WORD.Good, split: GRADE_WORD.Fair, mixed: GRADE_WORD.Fair, avoid: GRADE_WORD.Avoid }
