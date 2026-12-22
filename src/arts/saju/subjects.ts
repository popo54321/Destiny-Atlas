// Korean Saju in the readings by subject (systems/subjects.ts, ROADMAP J37): what the art says about
// love, work, money, health and family.
import { STEM_INFO } from '../../core/ganzhi/index.ts'
import { pick } from '../../i18n/lang.ts'
import { BAZI_WORDS } from '../bazi/words.ts'
import { sajuReading } from './reading.ts'
import { SAJU_WORDS } from './words.ts'
import { gzKo } from './korean.ts'
import { elementEase, readingOf, reasons, section, termOf } from '../../systems/subjectRead.ts'
import { settle, together, SAJU_PARTNER_TONE } from '../../systems/subjectTone.ts'
import type { ArtSubjects, Read, Said } from '../../systems/subjectRead.ts'
import type { Line } from '../../systems/subjectTone.ts'
import type { Ease } from '../../systems/subjects.types.ts'

const read: Read = (x, s, w) => {
  const c = x.saju()
  const r = readingOf(x, 'saju', () => sajuReading(c, x.today, x.lang))
  const k = pick(SAJU_WORDS, x.lang)
  const good = [c.yongsin.yongsin, c.yongsin.huisin]
  const bad = [c.yongsin.gisin, c.yongsin.gusin]
  const of = (id: string, ease: Ease | null, todo?: string, say = section(r, id).plain!): Said => ({ say, todo, ease, term: termOf(section(r, id)), why: reasons(section(r, id)) })
  if (s === 'work') return of('work', null)
  if (s === 'money') return of('money', null)
  if (s === 'love') {
    const rel = c.relations.filter((i) => i.pillars.includes('day'))
    const tension = rel.some((i) => i.tone === 'tension')
    const [partner, home, last] = section(r, 'love').plain!
    const god = c.pillars.find((p) => p.key === 'day')!.branchGod
    const lines: Line[] = [{ t: partner, tone: SAJU_PARTNER_TONE[god] ?? undefined }, { t: home, tone: tension ? 'care' : 'easy' }, ...(last ? [{ t: last }] : [])]
    const { ease, say } = settle(tension ? 'care' : 'easy', lines, (e) => w.house('love', e))
    return of('love', ease, w.sajuDo.love, say)
  }
  if (s === 'health') {
    const uneven = c.elements.some((e) => e.percent < 8 || e.percent >= 30)
    return of('health', uneven ? 'mixed' : 'easy', w.habits(k.elementLuck[c.yongsin.yongsin].habit), section(r, 'health').plain!.map((t) => t.replace(k.health.plain1([]), '').trim()))
  }
  const parts = (['month', 'hour'] as const).flatMap((key) => {
    const p = c.pillars.find((q) => q.key === key)
    if (!p?.stemGod) return []
    const el = STEM_INFO[p.stem].element
    const ease = elementEase(el, good, bad)
    const line = key === 'month' ? w.parents : w.children
    return [{ ease, say: line(ease, k.godPlain[p.stemGod]), why: w.why.pillar(gzKo(p.stem, p.branch), k.godName[p.stemGod], pick(BAZI_WORDS, x.lang).element[el], ease) }]
  })
  const ease = together(parts.map((p) => p.ease))
  return { say: parts.map((p) => p.say), ease, todo: ease === 'mixed' ? w.todo.family.mixed : w.sajuDo.family[ease], term: '육친 · 궁위', why: parts.map((p) => p.why) }
}

export const sajuSubjects: ArtSubjects = { read }
