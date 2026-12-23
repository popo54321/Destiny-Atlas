// Java and Bali in the readings by subject (systems/subjects.ts): work, money and family, for the days whose list
// has a line. A Javanese line is looked up by the Javanese birth day and a Balinese one by the Balinese day.
// Everywhere else the same neutral line stands (`also`): "nothing on this subject" would be untrue, since some
// lines were left out for being cruel, and a different line for those days would mark them out.
import { pick } from '../../i18n/lang.ts'
import type { ArtSubjects } from '../../systems/subjectRead.ts'
import type { Context } from '../../systems/context.ts'
import { daysOf } from './birth.ts'
import { dayName } from './calendarWords.ts'
import { SUBJECTS, lineOf } from './javabali.ts'
import { JAVABALI_WORDS } from './words.ts'

function said(x: Context, s: string): string[] {
  const days = daysOf(x.base)
  const subject = SUBJECTS.find((k) => k === s)
  if (!days || !subject) return []
  const w = pick(JAVABALI_WORDS, x.lang)
  return (['java', 'bali'] as const).flatMap((i) => {
    const line = lineOf(w, subject, i, days[i].day)
    return line ? [`${w.island[i]}, ${dayName(days[i].day, i, x.lang)}: ${line}`.replace(/, (?=วัน)/, ' ')] : []
  })
}

export const javabaliSubjects: ArtSubjects = {
  read: (x, s) => {
    const say = said(x, s)
    if (!say.length) return null
    const r = pick(JAVABALI_WORDS, x.lang).reading
    return { say, ease: null, term: r.title, why: [r.old] }
  },
  also: (x, s) => (said(x, s).length ? [] : [pick(JAVABALI_WORDS, x.lang).whole]),
}
