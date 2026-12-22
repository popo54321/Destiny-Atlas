// Zi Wei Dou Shu in the readings by subject (systems/subjects.ts, ROADMAP J37): what the art says about
// love, work, money, health and family.
import { pick } from '../../i18n/lang.ts'
import { areaScore, palaceParagraph, speakingMain } from './reading.ts'
import { reachText, readArea } from './areas.ts'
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
  const reads = ps.map((p) => readArea(c, p, z))
  const score = easeOf(ps.reduce((n, p) => n + Math.sign(areaScore(c, p)), 0))
  // The boxes around it: what helps unless the mark is "care", what gets in the way unless it goes well.
  const { help, snag } = reads[0]
  const around = s === 'family' || s === 'health' ? '' : z.areas.weigh(score === 'care' ? [] : help.map((h) => z.areas.help[h]), score === 'easy' ? [] : snag.map((h) => z.areas.snag[h]))
  // The advice belongs to the box under most strain: parents, brothers and sisters or children for family.
  const worst = ps.reduce((a, p, i) => (areaScore(c, p) < areaScore(c, ps[a]) ? i : a), 0)
  const lines: Line[] = [
    ...ps.map((p, i): Line => {
      const star = speakingMain(c, p)
      const pair = reads[i].pairTone
      return { t: reads[i].like, tone: pair ? (pair === 'none' ? undefined : pair) : star ? ZIWEI_TONE[star][p.name] : undefined }
    }),
    ...ps.flatMap((p) => p.stars.flatMap((q): Line[] => (q.hua === '忌' ? [{ t: w.sentence(z.plainCare(p.name)), tone: 'care' }] : q.hua === '祿' ? [{ t: w.sentence(z.plainGood(p.name)), tone: 'easy' }] : []))),
    { t: around },
  ]
  return {
    ...settle(score, lines, (e) => w.house(s, e)),
    todo: reads[worst].todo,
    term: PALACES[s].join(' · '),
    why: ps.flatMap((p) => [palaceParagraph(c, p, z), reachText(c, p, z)]),
  }
}

export const ziweiSubjects: ArtSubjects = { read, needsTime: ['love', 'work', 'money', 'health', 'family'] }
