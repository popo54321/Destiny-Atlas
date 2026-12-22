// Zi Wei Dou Shu in the readings by subject (systems/subjects.ts, ROADMAP J37): what the art says about
// love, work, money, health and family.
import { pick } from '../../i18n/lang.ts'
import { areaLine, areaScore, palaceParagraph, speakingMain } from './reading.ts'
import { ZIWEI_WORDS } from './words.ts'
import { easeOf } from '../../systems/subjectRead.ts'
import { settle, ZIWEI_TONE } from '../../systems/subjectTone.ts'
import type { PalaceName } from './chart.ts'
import type { ArtSubjects, Read } from '../../systems/subjectRead.ts'
import type { Line } from '../../systems/subjectTone.ts'
import type { SubjectId } from '../../systems/subjects.types.ts'

const PALACES: Record<SubjectId, PalaceName[]> = { love: ['夫妻'], work: ['官祿'], money: ['財帛'], health: ['疾厄'], family: ['父母', '兄弟', '子女'] }

const read: Read = (x, s, w) => {
  const c = x.ziwei()
  if (!c) return null
  const z = pick(ZIWEI_WORDS, x.lang)
  const ps = PALACES[s].map((n) => c.palaces.find((p) => p.name === n)!)
  const lines: Line[] = [
    ...ps.map((p): Line => {
      const star = speakingMain(c, p)
      return { t: areaLine(c, p, z), tone: star ? ZIWEI_TONE[star][p.name] : undefined }
    }),
    ...ps.flatMap((p) => p.stars.flatMap((q): Line[] => (q.hua === '忌' ? [{ t: w.sentence(z.plainCare(p.name)), tone: 'care' }] : q.hua === '祿' ? [{ t: w.sentence(z.plainGood(p.name)), tone: 'easy' }] : []))),
  ]
  return {
    ...settle(easeOf(ps.reduce((n, p) => n + Math.sign(areaScore(c, p)), 0)), lines, (e) => w.house(s, e)),
    todo: w.ziweiDo[s],
    term: PALACES[s].join(' · '),
    why: ps.map((p) => palaceParagraph(c, p, z)),
  }
}

export const ziweiSubjects: ArtSubjects = { read, needsTime: ['love', 'work', 'money', 'health', 'family'] }
