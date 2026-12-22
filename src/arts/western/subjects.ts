// Western astrology in the readings by subject (systems/subjects.ts, ROADMAP J37): what the art says about
// love, work, money, health and family.
import { pick } from '../../i18n/lang.ts'
import { signOf, westernReading } from './reading.ts'
import { WESTERN_WORDS } from './words.ts'
import { subjectLines } from './yearLordText.ts'
import { YEAR_LORD_WORDS } from './yearLordWords.ts'
import { readingOf, section, termOf } from '../../systems/subjectRead.ts'
import { settle } from '../../systems/subjectTone.ts'
import type { ArtSubjects, Read } from '../../systems/subjectRead.ts'

const read: Read = (x, s, w) => {
  const c = x.western()
  const r = readingOf(x, 'western', () => westernReading(c, x.today, x.lang))
  const t = pick(WESTERN_WORDS, x.lang)
  const at = (k: string) => c.planets.findIndex((p) => p.key === k)
  const bullets = section(r, 'planets').bullets!
  if (s === 'love') {
    const sec = section(r, 'love')
    const venus = c.planets[at('Venus')]
    const ease = venus.dignity === 'domicile' || venus.dignity === 'exaltation' ? 'easy' : venus.dignity ? 'care' : null
    const plain = c.asc ? sec.plain! : sec.plain!.slice(0, 2)
    // The sentences describe a style of loving; the mark is Venus's strength, so it is said first.
    const said = ease ? settle(ease, [plain[0], ...plain.slice(1).reverse()].map((t) => ({ t })), (e) => w.house('love', e)) : { ease, say: plain }
    return { ...said, todo: ease === 'easy' ? w.todo.love.easy : w.watch(t.signText[venus.sign].shadow), term: termOf(sec), why: [...sec.paragraphs, bullets[at('Venus')]] }
  }
  if (s === 'work') {
    const sec = section(r, 'career')
    return { say: c.mc ? sec.plain! : sec.plain!.slice(1), ease: null, todo: c.mc ? w.watch(t.signText[c.mc.sign].shadow) : undefined, term: termOf(sec), why: sec.paragraphs }
  }
  if (s === 'health' || !c.cusps) return null
  const n = s === 'money' ? 2 : 4
  const sign = signOf(c.cusps[n - 1])
  const g = t.signText[sign]
  const here = c.planets.flatMap((p, i) => (p.house === n && bullets[i] ? [bullets[i]] : []))
  return { say: [s === 'money' ? w.westernMoney(g.gift) : w.westernFamily(g.gift)], ease: null, todo: w.watch(g.shadow), term: `${n === 2 ? '2nd' : '4th'} house`, why: [w.why.house(n, t.sign[sign]), ...(here.length ? here : [w.why.empty])] }
}

export const westernSubjects: ArtSubjects = {
  read,
  also: (x, s) => subjectLines(x.western(), x.today, s, pick(YEAR_LORD_WORDS, x.lang)),
  needsTime: ['money', 'family'],
}
