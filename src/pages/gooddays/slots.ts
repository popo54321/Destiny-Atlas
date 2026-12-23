// What the lists of hours on Good days and Today share.
import type { Tr } from '../../i18n/lang.ts'
import { hm, type SlotRating } from '../../calendar/gooddays/types.ts'
import { GOODDAYS_PAGE_WORDS as W } from './words.ts'

export const SLOT_WORD: Record<SlotRating, Tr> = { good: { en: W.en.good, th: W.th.good }, fair: { en: W.en.fair, th: W.th.fair }, poor: { en: W.en.poor, th: W.th.poor } }

/** When a slot ends: the end of the day is 24:00. */
export const slotEnd = (minute: number) => (minute >= 1440 ? '24:00' : hm(minute))
