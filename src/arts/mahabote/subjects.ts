// Mahabote in the readings by subject (systems/subjects.ts): work only. Money and love have one teacher's
// lines and no room here to say so, the old health rules tie houses to diseases, and on family some houses
// have only harsh lines, so nobody gets one. No house is graded.
import { pick } from '../../i18n/lang.ts'
import type { ArtSubjects } from '../../systems/subjectRead.ts'
import { mahaboteOf } from './mahabote.ts'
import { nameLine } from './reading.ts'
import { MAHABOTE_WORDS } from './words.ts'

export const mahaboteSubjects: ArtSubjects = {
  read: (x, s) => {
    const me = s === 'work' ? mahaboteOf(x.base) : null
    if (!me) return null
    const h = pick(MAHABOTE_WORDS, x.lang).house[me.house]
    return { say: [h.work], todo: h.workTodo, ease: null, term: h.title, why: [h.is, nameLine(me.house, x.lang)] }
  },
}
