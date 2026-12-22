// Indian astrology in the readings by subject (systems/subjects.ts, ROADMAP J37): what the art says about
// love, work, money, health and family.
import { pick } from '../../i18n/lang.ts'
import { lordOfHouse } from './vedic.ts'
import { strength, vedicReading } from './reading.ts'
import { VEDIC_WORDS } from './words.ts'
import { readingOf, section, termOf } from '../../systems/subjectRead.ts'
import { settle, together } from '../../systems/subjectTone.ts'
import type { ArtSubjects, Read } from '../../systems/subjectRead.ts'
import type { Line, Tone } from '../../systems/subjectTone.ts'
import type { Ease, SubjectId } from '../../systems/subjects.types.ts'

const VEDIC_LORD: Record<SubjectId, number> = { love: 7, work: 10, money: 11, health: 1, family: 4 }

const read: Read = (x, s, w) => {
  const c = x.vedic()
  const r = readingOf(x, 'vedic', () => vedicReading(c, { gender: x.base.input.gender, today: x.today, extras: x.vedicEx() }, x.lang))
  const v = pick(VEDIC_WORDS, x.lang)
  const lord = lordOfHouse(c, VEDIC_LORD[s])
  const rate = (k: 'strong' | 'weak' | 'mixed'): Ease => (k === 'strong' ? 'easy' : k === 'weak' ? 'care' : 'mixed')
  const ease = rate(strength(c, lord))
  const p = v.planetPlain[lord]
  const todo = (e: Ease) => (e === 'care' ? w.watch(p.weak) : w.lean(p.strong))
  if (s === 'family') {
    const h = c.houses[3]
    const say = [w.house(s, ease)]
    if (h.lordHouse !== 4) say.push(w.tied(v.areaPlain[h.lordHouse - 1]))
    return { say, ease, todo: todo(ease), term: 'सुख भाव · 4th', why: [section(r, 'houses').bullets![3]] }
  }
  const sec = section(r, s === 'money' ? 'work' : s)
  const plain = sec.plain!
  const tone = (e: Ease): Tone | undefined => (e === 'mixed' ? undefined : e)
  const lead = (e: Ease) => w.house(s, e)
  if (s === 'health') {
    // The reading weighs the rising sign's planet, the Sun and the Moon together.
    const trio = [strength(c, lord), strength(c, 'Sun'), strength(c, 'Moon')]
    const body: Ease = trio.filter((k) => k === 'weak').length >= 2 ? 'care' : trio.filter((k) => k === 'strong').length >= 2 ? 'easy' : 'mixed'
    // Planets in the 6th or 8th house ask for rest; none there is a calm sign.
    const strain = c.houses[5].occupants.length + c.houses[7].occupants.length > 0
    if (body === 'mixed') return { say: plain.slice(0, 2), ease: body, term: termOf(sec), why: sec.paragraphs }
    return { ...settle(body, [{ t: plain[0], tone: tone(body) }, { t: plain[1], tone: strain ? 'care' : 'easy' }], lead), term: termOf(sec), why: sec.paragraphs }
  }
  if (s === 'work') return { say: [plain[0]], ease, todo: todo(ease), term: termOf(sec), why: sec.paragraphs.slice(0, 2) }
  if (s === 'money') {
    const signs = x.vedicEx().yogas.some((y) => y.kind === 'dhana')
    const lines: Line[] = [{ t: plain[2], tone: tone(ease) }, { t: plain[1], tone: signs ? 'easy' : undefined }]
    // The money sentences already say what to do. An even income line speaks for itself.
    if (ease === 'mixed') return { say: lines.map((l) => l.t), ease, term: termOf(sec), why: sec.paragraphs.slice(2) }
    return { ...settle(ease, lines, lead), term: termOf(sec), why: sec.paragraphs.slice(2) }
  }
  // Love: the 7th house's planet, then Venus (and Jupiter for a woman), then the Mars check.
  const about: Ease[] = [rate(strength(c, 'Venus')), c.grahas.find((q) => q.key === 'Venus')!.combust ? 'care' : 'mixed', x.base.input.gender === 'female' ? rate(strength(c, 'Jupiter')) : 'mixed']
  const second = about.includes('easy') && about.includes('care') ? 'both' : tone(together(about))
  const lines: Line[] = [
    { t: plain[0], tone: tone(ease) },
    { t: plain[1], tone: second },
    { t: plain[2], tone: x.vedicEx().kuja.status === 'present' ? 'care' : undefined },
  ]
  const love = ease === 'mixed' ? { ease, say: plain } : settle(ease, lines, lead)
  return { ...love, todo: todo(love.ease), term: termOf(sec), why: sec.paragraphs }
}

export const vedicSubjects: ArtSubjects = { read }
