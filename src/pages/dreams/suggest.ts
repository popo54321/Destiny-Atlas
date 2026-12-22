// Dreams to link to a diary entry (ROADMAP J32), found in what was written with the page's own
// search. It runs on the device; the text goes nowhere.
import { DREAMS } from '../../sections/dreams/data.ts'
import type { Dream } from '../../sections/dreams/types.ts'
import { searchDreams } from './filters.ts'
import { careInDiary } from './near.ts'

const MOST = 6
/** A parent in a dream is not a parent dying: that one is offered only when the words are there. */
const DYING = /ตาย|เสียชีวิต|จากไป|\bd(?:ied|ying|ie|ead|eath)\b/i

export function suggestDreams(text: string): Dream[] {
  if (careInDiary(text)) return []
  // English is read a sentence at a time; Thai puts its pauses in spaces.
  const parts = text.split(/[.,;:!?…\n]+|\band\b|(?<=[\u0e00-\u0e7f])\s+|\s+(?=[\u0e00-\u0e7f])/i)
  const found: Dream[] = []
  for (const p of parts) {
    if (!p?.trim()) continue
    const r = searchDreams(DREAMS, p)
    // A guess at a misspelt word, or a line with no subject at all ("then I woke up"), suggests nothing.
    if (r.meant || r.found.length === DREAMS.length) continue
    for (const d of r.found.filter((x) => x.id !== 'parent-dying' || DYING.test(p)).slice(0, 2)) if (!found.includes(d)) found.push(d)
  }
  return found.slice(0, MOST)
}
