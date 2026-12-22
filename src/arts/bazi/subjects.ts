// Bazi in the readings by subject (systems/subjects.ts, ROADMAP J37): what the art says about
// love, work, money, health and family.
import { BRANCH_INFO, CONTROLS } from '../../core/ganzhi/index.ts'
import { pick } from '../../i18n/lang.ts'
import { BAZI_WORDS } from './words.ts'
import { afterColon, easeOf, elementEase, reasons, section, termOf, two } from '../../systems/subjectRead.ts'
import { settle, together } from '../../systems/subjectTone.ts'
import type { ArtSubjects, Read, Said } from '../../systems/subjectRead.ts'
import type { Line } from '../../systems/subjectTone.ts'
import type { Ease } from '../../systems/subjects.types.ts'

const read: Read = (x, s, w) => {
  const r = x.bazi()
  const c = x.base
  const st = x.strength()
  const b = pick(BAZI_WORDS, x.lang)
  const of = (id: string, say: string[], ease: Ease | null, todo?: string): Said => ({ say, todo, ease, term: termOf(section(r, id)), why: reasons(section(r, id)) })
  const career = section(r, 'career')
  if (s === 'work') return of('career', career.plain!.slice(0, 2), null)
  if (s === 'money') {
    const wealth = c.dayMaster.element
    const el = CONTROLS[wealth]
    return of('career', [career.plain![2]], elementEase(el, st.favourable, st.unfavourable))
  }
  if (s === 'love') {
    const day = c.pillars.find((p) => p.key === 'day')!
    const palace = elementEase(BRANCH_INFO[day.branch].element, st.favourable, st.unfavourable)
    const rels = c.analysis.interactions.filter((i) => i.pillars.includes('day'))
    const tension = rels.some((i) => i.tone === 'tension')
    // The partner's place and what touches it: both good is easy, both hard needs care.
    const n = (palace === 'easy' ? 1 : palace === 'care' ? -1 : 0) + (tension ? -1 : rels.length ? 1 : 0)
    // The last sentence may say that closeness takes effort (孤辰 and its kind), whatever the partner's place says.
    const space = b.love.plainSpace
    const lines = section(r, 'love').plain!.map((t): Line => (t.includes(space) || t === b.love.plainSpouse('costs') ? { t, tone: 'care' } : t.includes(b.love.plainPalace('good')) ? { t, tone: 'easy' } : t.includes(b.love.plainPalace('bad')) ? { t, tone: 'care' } : { t }))
    const { ease, say } = settle(easeOf(n), lines, (e) => w.house('love', e))
    return of('love', say, ease, w.baziDo.love[two(ease)])
  }
  if (s === 'health') {
    const uneven = c.analysis.elements.some((e) => e.percent < 8 || e.percent >= 30)
    return of('health', section(r, 'health').plain!.slice(0, -1), uneven ? 'mixed' : 'easy', w.habits(afterColon(b.advice.plainHabits([st.favourable[0]]))))
  }
  const parts = (['month', 'hour'] as const).flatMap((key) => {
    const p = c.pillars.find((q) => q.key === key)
    if (!p?.stemTenGod) return []
    const ease = elementEase(p.stemElement, st.favourable, st.unfavourable)
    const line = key === 'month' ? w.parents : w.children
    return [{ ease, say: line(ease, b.rolePlain[p.stemTenGod].theme), why: w.why.pillar(`${p.stem}${p.branch}`, p.stemTenGod, b.element[p.stemElement], ease) }]
  })
  const ease = together(parts.map((p) => p.ease))
  return { say: parts.map((p) => p.say), ease, todo: ease === 'mixed' ? w.todo.family.mixed : w.baziDo.family[ease], term: '六親 · 宮位', why: [...parts.map((p) => p.why), ...reasons(section(r, 'family'))] }
}

export const baziSubjects: ArtSubjects = { read }
