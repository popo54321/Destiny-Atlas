// Nine Star Ki in the readings by subject (systems/subjects.ts, ROADMAP J37): what the art says about
// love, work, money, health and family.
import { pick } from '../../i18n/lang.ts'
import { nineStarReading } from './reading.ts'
import { NINESTAR_WORDS } from './words.ts'
import { readingOf, section, termOf } from '../../systems/subjectRead.ts'
import type { ArtSubjects, Read } from '../../systems/subjectRead.ts'

const read: Read = (x, s, w) => {
  if (s === 'money' || s === 'family') return null
  const c = x.nineStar()
  const r = readingOf(x, 'ninestar', () => nineStarReading(c, x.today, x.lang))
  const i = { work: 0, love: 1, health: 2 }[s]
  const life = section(r, 'life')
  const t = pick(NINESTAR_WORDS, x.lang).starText[c.honmei]
  return { say: [life.plain![i]], ease: null, todo: s === 'work' ? w.watch(t.watch) : undefined, term: termOf(life).split(' · ')[i], why: [life.paragraphs[i]] }
}

export const ninestarSubjects: ArtSubjects = { read }
