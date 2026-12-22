// Numerology in the readings by subject (systems/subjects.ts, ROADMAP J37): what the art says about
// love, work, money, health and family.
import { pick } from '../../i18n/lang.ts'
import { single } from './numerology.ts'
import { numerologyReading } from './reading.ts'
import { NUMEROLOGY_WORDS } from './words.ts'
import { readingOf, section } from '../../systems/subjectRead.ts'
import type { ArtSubjects, Read } from '../../systems/subjectRead.ts'

const read: Read = (x, s, w) => {
  if (s === 'family') return null
  const c = x.numerology()
  const r = readingOf(x, 'numerology', () => numerologyReading(c, x.lang))
  const plain = pick(NUMEROLOGY_WORDS, x.lang).plain.p
  const lp = c.date.lifePath.value
  const n = plain[lp] ? lp : single(lp)
  if (s === 'health') {
    const sec = section(r, 'wellbeing')
    return { say: [sec.plain![0]], ease: null, term: sec.title, why: sec.paragraphs }
  }
  if (s === 'love') {
    const sec = section(r, 'love')
    return { say: sec.plain!.slice(0, 2), ease: null, term: sec.title, why: sec.paragraphs }
  }
  const sec = section(r, 'work')
  const i = s === 'work' ? 0 : 1
  return { say: [sec.plain![i]], ease: null, todo: s === 'work' ? w.watch(plain[n].watch) : undefined, term: sec.title, why: s === 'work' ? [sec.paragraphs[0]] : sec.paragraphs.slice(1) }
}

export const numerologySubjects: ArtSubjects = { read }
