// Feng shui in the readings by subject (systems/subjects.ts, ROADMAP J37): what the art says about
// love, work, money, health and family.
import { pick } from '../../i18n/lang.ts'
import { FLYINGSTARS_WORDS } from './words.ts'
import type { MansionStar } from './flyingstars.ts'
import type { ArtSubjects, Read } from '../../systems/subjectRead.ts'
import type { SubjectId } from '../../systems/subjects.types.ts'

const MANSION: Record<SubjectId, MansionStar> = { love: 'yanNian', work: 'shengQi', money: 'shengQi', health: 'tianYi', family: 'yanNian' }

const read: Read = (x, s, w) => {
  const f = pick(FLYINGSTARS_WORDS, x.lang)
  const m = MANSION[s]
  const dir = f.palace[x.kua().dirs[m]]
  const text = f.mansion[m]
  return { say: [s === 'family' ? w.familyFace(dir) : w.face[s](dir)], ease: null, term: `八宅 · ${text.zh}`, why: [w.why.mansion(`${text.zh} ${text.en}`, dir), f.kuaCore.p1({ kua: x.kua().kua, solarYear: x.kua().solarYear })] }
}

export const flyingstarsSubjects: ArtSubjects = { read }
