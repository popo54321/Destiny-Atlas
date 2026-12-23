// The Tibetan art in the readings by subject (systems/subjects.ts): work, money and rest, for the present
// Tibetan year. Love and family have no rule, so the art is listed as silent there. No mark (`ease`): the other
// arts' marks there are about a whole life, and this is about one year.
import { lowerFirst } from '../../core/text/index.ts'
import { newYear } from '../../core/tibetan/calendar.ts'
import { addDays } from '../../core/time/index.ts'
import { shortDate } from '../../i18n/dates.ts'
import { pick } from '../../i18n/lang.ts'
import type { ArtSubjects } from '../../systems/subjectRead.ts'
import { meetYear, tibetanOf, yearForces, yearNow } from './tibetan.ts'
import { TIBETAN_WORDS } from './words.ts'

export const tibetanSubjects: ArtSubjects = {
  read: (x, s) => {
    if (s !== 'work' && s !== 'money' && s !== 'health') return null
    const me = tibetanOf(x.base)
    const now = yearNow(x.today)
    if (!me || now <= me.year) return null
    const w = pick(TIBETAN_WORDS, x.lang)
    const force = s === 'health' ? 'body' : 'power'
    const r = meetYear(me.year, now)[force]
    const f = w.force[force]
    const until = w.subject.until(shortDate(addDays(newYear(now + 1), -1), x.lang))
    const line = s === 'money' ? w.subject.money[r] : f.lines[r]
    return {
      say: [`${until} ${lowerFirst(line)}`],
      todo: s === 'health' ? f.about : s === 'money' ? w.subject.sameForce : f.about,
      ease: null,
      term: `${f.name}${x.lang === 'th' ? ' ' : ': '}${w.result[r]}`,
      why: [w.reading.year.compare(f.name, f.term, w.element[me.forces[force]], w.element[yearForces(now)[force]], w.why[r], ''), w.tendency],
    }
  },
}
