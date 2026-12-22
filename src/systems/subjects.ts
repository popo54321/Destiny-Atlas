// Readings by subject (ROADMAP J37): what each chosen art says about love, work, money, health and
// family. The answers are the arts' own plain sentences, taken from their readings section by section,
// with the section's full text kept as the reason. Only where an art has a rule but no words for a
// subject (a Thai or Indian house, the Four Pillars' parent and child pillars) does subjectWords.ts
// add a line. An art with nothing on a subject is listed as silent, never padded.
import type { ChartResult } from '../chart/engine/chart.ts'
import { BRANCH_INFO, CONTROLS, STEM_INFO, type Element } from '../core/ganzhi/index.ts'
import type { Reading, ReadingSection } from '../reading/types.ts'
import { combineRow, type DayTopic, type RowResult, type TraditionId, type Verdict } from '../core/agree/index.ts'
import { andList } from '../core/text/index.ts'
import { pick, type Lang } from '../i18n/lang.ts'
import { thaiList } from '../i18n/thai.ts'
import { ART_BASE } from '../arts/base.ts'
import type { ArtId } from '../arts/ids.ts'
import { BAZI_WORDS } from '../arts/bazi/words.ts'
import { FLYINGSTARS_WORDS } from '../arts/flyingstars/words.ts'
import type { MansionStar } from '../arts/flyingstars/flyingstars.ts'
import { nineStarReading } from '../arts/ninestar/reading.ts'
import { NINESTAR_WORDS } from '../arts/ninestar/words.ts'
import { single } from '../arts/numerology/numerology.ts'
import { numerologyReading } from '../arts/numerology/reading.ts'
import { NUMEROLOGY_WORDS } from '../arts/numerology/words.ts'
import { sajuReading } from '../arts/saju/reading.ts'
import { SAJU_WORDS } from '../arts/saju/words.ts'
import { gzKo } from '../arts/saju/korean.ts'
import { DAY_PLANET_BODY } from '../arts/thai/thai.ts'
import { dignityScore, thaiReading } from '../arts/thai/reading.ts'
import { THAI_WORDS } from '../arts/thai/words.ts'
import { lordOfHouse } from '../arts/vedic/vedic.ts'
import { strength, vedicReading } from '../arts/vedic/reading.ts'
import { VEDIC_WORDS } from '../arts/vedic/words.ts'
import { signOf, westernReading } from '../arts/western/reading.ts'
import { WESTERN_WORDS } from '../arts/western/words.ts'
import { subjectLines } from '../arts/western/yearLordText.ts'
import { YEAR_LORD_WORDS } from '../arts/western/yearLordWords.ts'
import { areaLine, areaScore, palaceParagraph, speakingMain } from '../arts/ziwei/reading.ts'
import type { PalaceName } from '../arts/ziwei/chart.ts'
import { ZIWEI_WORDS } from '../arts/ziwei/words.ts'
import type { YaMonth, YearAhead } from '../yearahead/types.ts'
import { Context, type TogetherOptions } from './together.ts'
import { systemText } from './systems.ts'
import { settle, together, SAJU_PARTNER_TONE, ZIWEI_TONE, type Line, type Tone } from './subjectTone.ts'
import { SUBJECT_WORDS, type SubjectWords } from './subjectWords.ts'
import type { ArtSaid, Ease, Meet, SubjectId, SubjectReading, ThemeId } from './subjects.types.ts'

export { SUBJECTS, type ArtSaid, type Ease, type SubjectId, type SubjectReading } from './subjects.types.ts'

type Said = Omit<ArtSaid, 'art' | 'name' | 'native'>
type Read = (x: Context, s: SubjectId, w: SubjectWords) => Said | null

/** Each art's full reading once per person and language: five subjects read from the same one. */
const kept = new WeakMap<Context, Map<ArtId, Reading>>()
function readingOf(x: Context, id: ArtId, make: () => Reading): Reading {
  const m = kept.get(x) ?? new Map<ArtId, Reading>()
  kept.set(x, m)
  const r = m.get(id) ?? make()
  m.set(id, r)
  return r
}

const section = (r: Reading, id: string): ReadingSection => r.sections.find((s) => s.id === id)!
/** "Habits that help: swimming, rest." without its label and full stop, to stand after "What to do". */
const afterColon = (t: string) => t.slice(t.indexOf(': ') + 2).replace(/\.$/, '')
const reasons = (s: ReadingSection) => [...s.paragraphs, ...(s.bullets ?? [])]
const termOf = (s: ReadingSection) => s.native ?? s.title
const easeOf = (n: number): Ease => (n > 0 ? 'easy' : n < 0 ? 'care' : 'mixed')
/** The two-way lines have no middle: anything but "care" gets the lighter one. */
const two = (e: Ease) => (e === 'care' ? 'care' : 'easy')

/** Whether an element helps the chart, by the useful and harmful elements it already has. */
const elementEase = (el: Element, good: readonly Element[], bad: readonly Element[]): Ease => (good.includes(el) ? 'easy' : bad.includes(el) ? 'care' : 'mixed')

const bazi: Read = (x, s, w) => {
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
    const lines = section(r, 'love').plain!.map((t): Line => (t.includes(space) ? { t, tone: 'care' } : t.includes(b.love.plainPalace('good')) ? { t, tone: 'easy' } : t.includes(b.love.plainPalace('bad')) ? { t, tone: 'care' } : { t }))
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

const saju: Read = (x, s, w) => {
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
    const lines: Line[] = [{ t: partner, tone: SAJU_PARTNER_TONE[god] ?? undefined }, { t: home, tone: tension ? 'care' : 'easy' }, { t: last }]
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

const PALACES: Record<SubjectId, PalaceName[]> = { love: ['夫妻'], work: ['官祿'], money: ['財帛'], health: ['疾厄'], family: ['父母', '兄弟', '子女'] }

const ziwei: Read = (x, s, w) => {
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
    ...settle(easeOf(ps.reduce((n, p) => n + Math.sign(areaScore(p)), 0)), lines, (e) => w.house(s, e)),
    todo: w.ziweiDo[s],
    term: PALACES[s].join(' · '),
    why: ps.map((p) => palaceParagraph(c, p, z)),
  }
}

const MANSION: Record<SubjectId, MansionStar> = { love: 'yanNian', work: 'shengQi', money: 'shengQi', health: 'tianYi', family: 'yanNian' }

const flyingstars: Read = (x, s, w) => {
  const f = pick(FLYINGSTARS_WORDS, x.lang)
  const m = MANSION[s]
  const dir = f.palace[x.kua().dirs[m]]
  const text = f.mansion[m]
  return { say: [s === 'family' ? w.familyFace(dir) : w.face[s](dir)], ease: null, term: `八宅 · ${text.zh}`, why: [w.why.mansion(`${text.zh} ${text.en}`, dir), f.kuaCore.p1({ kua: x.kua().kua, solarYear: x.kua().solarYear })] }
}

const ninestar: Read = (x, s, w) => {
  if (s === 'money' || s === 'family') return null
  const c = x.nineStar()
  const r = readingOf(x, 'ninestar', () => nineStarReading(c, x.today, x.lang))
  const i = { work: 0, love: 1, health: 2 }[s]
  const life = section(r, 'life')
  const t = pick(NINESTAR_WORDS, x.lang).starText[c.honmei]
  return { say: [life.plain![i]], ease: null, todo: s === 'work' ? w.watch(t.watch) : undefined, term: termOf(life).split(' · ')[i], why: [life.paragraphs[i]] }
}

const THAI_HOUSE: Partial<Record<SubjectId, number>> = { love: 7, work: 10, money: 2, family: 4 }
const THAI_HOUSE_TH: Record<number, string> = { 2: 'กดุมภะ', 4: 'พันธุ', 7: 'ปัตนิ', 10: 'กัมมะ' }
/** The places of the ทักษา wheel that stand for a subject; love is Venus, who stands for it in every chart. */
const THAI_TAKSA = { work: 'เดช', money: 'ศรี', health: 'อายุ', family: 'บริวาร' } as const

const thai: Read = (x, s, w) => {
  const c = x.thai()
  const r = readingOf(x, 'thai', () => thaiReading(c, x.lang))
  const t = pick(THAI_WORDS, x.lang)
  const houses = section(r, 'houses')
  const planets = section(r, 'planets')
  const h = THAI_HOUSE[s]
  const byHouse = c.houses && h ? c.houses[h - 1] : null
  const lord = byHouse ? byHouse.lord : s === 'love' ? 6 : c.taksa[THAI_TAKSA[s]]
  const body = DAY_PLANET_BODY[lord]
  const at = c.planets.findIndex((p) => p.key === body)
  const ease = easeOf(dignityScore(c.planets[at]))
  const p = t.plainBody[body]
  const say = [byHouse ? w.house(s, ease) : w.planet(s, ease)]
  const why: string[] = []
  if (byHouse) {
    if (byHouse.lordHouse !== h) say.push(w.tied(t.plainHouse[byHouse.lordHouse - 1]))
    const here = byHouse.bodies.find((b) => b !== body && !(s === 'love' && b === 'venus'))
    // A planet at its best says nothing useful of a house that needs care.
    if (here && ease !== 'care') say.push(w.sits(t.plainBody[here].label, t.plainBody[here].gift))
    why.push(houses.bullets![h! - 1])
  } else if (s !== 'love') why.push(w.why.taksa(THAI_TAKSA[s], t.dayPlanetName(lord)))
  why.push(planets.bullets![at])
  const day = t.plainDay[lord].name
  // The planet's gift says nothing of use about the body, so health keeps to plain habits.
  const todo = s === 'health' ? w.todo.health[ease] : s === 'money' && lord === c.taksa['ศรี'] ? w.askDay(day) : ease === 'care' ? w.watch(p.watch) : w.lean(p.gift)
  return { say, ease, todo, term: byHouse ? `ภพที่ ${h} ${THAI_HOUSE_TH[h!]}` : s === 'love' ? 'ดาวศุกร์' : `ทักษา ${THAI_TAKSA[s]}`, why }
}

const VEDIC_LORD: Record<SubjectId, number> = { love: 7, work: 10, money: 11, health: 1, family: 4 }

const vedic: Read = (x, s, w) => {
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

const western: Read = (x, s, w) => {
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

const numerology: Read = (x, s, w) => {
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

const READ: Record<ArtId, Read> = { bazi, ziwei, flyingstars, ninestar, saju, thai, vedic, western, numerology }

/** Arts that would have something to say on the subject if the birth time were known. */
const NEEDS_TIME: Partial<Record<ArtId, readonly SubjectId[]>> = { ziwei: ['love', 'work', 'money', 'health', 'family'], western: ['money', 'family'] }

// ---------- What the arts share ----------

/**
 * What an answer mentions, found in the English words it shows, so a point is only called shared
 * when each art named really says it. The Thai page checks the same English sentences.
 */
const THEMES: Record<SubjectId, Partial<Record<ThemeId, RegExp>>> = {
  work: {
    teach: /\bteach|\beducation|\btraining\b/i, write: /\bwriting|\bpublishing|\bmedia\b|\bjournalis/i, care: /\bcounsel|\bcare work|\bcaring roles|\bhealing|\bhelping|\bnursing|\bcommunity work|\bhelps people/i,
    lead: /\blead(ing|ership)?\b|\bmanag(e|ing|ement)\b|\brun(ning)? your own/i, analyse: /\bresearch|\bscien|\btechnolog|\bengineering|\banalys|\bIT\b/, trade: /\btrad(e|ing)\b|\bsales\b|\bbusiness\b/i, create: /\bdesign|\bthe arts\b|\bcreati(ve|vity)\b|\bartist/i,
  },
  love: { talk: /\btalk|\bcommunicat|\bsay what you need|\bshow your feelings/i, patience: /\bpatien/i, room: /\b(room|space|freedom|quiet time)\b/i, loyal: /\bloyal|\bfaithful|\bdevoted/i },
  money: { save: /\bsav(e|ing|ings)\b/i, property: /\bproperty|\breal estate|\bland\b/i, uneven: /\buneven|\bup and down|\bcomes and goes|\bin waves/i, skill: /\bskill/i, support: /\bbacking|\bhelpful contacts|\bnetwork/i },
  health: {
    rest: /\brest\b|\bsleep/i, stomach: /\bstomach|\bdigesti/i, lungs: /\blungs?\b|\bbreathing/i, heart: /\bheart\b|\bcirculation/i, kidneys: /\bkidney/i, overwork: /\boverwork/i,
  },
  family: { duty: /\bresponsib|\bduty|\bpressure/i, support: /\bback(s)? you up|\bsupport from|\bprotective|\bhelpful\b|\bhelp from/i },
}

function meetOf(s: SubjectId, arts: ArtSaid[], english: ArtSaid[], w: SubjectWords, lang: Lang): Meet[] {
  if (arts.length < 2) return []
  const list = (ids: ArtId[]) => {
    const names = ids.map((id) => systemText(id, lang).name)
    return lang === 'th' ? thaiList(names) : andList(names)
  }
  const out: Meet[] = []
  const rated = (['easy', 'mixed', 'care'] as const).map((e) => arts.filter((a) => a.ease === e).map((a) => a.art))
  const total = rated.reduce((n, r) => n + r.length, 0)
  const only = rated.findIndex((r) => r.length === total)
  if (total > 1)
    out.push(
      only >= 0
        ? { kind: 'agree', text: [w.allEasy, w.allMixed, w.allCare][only](w.name[s], list(rated[only])) }
        : { kind: 'differ', text: w.differ({ easy: list(rated[0]), mixed: list(rated[1]), care: list(rated[2]) }) },
    )
  const found = (Object.entries(THEMES[s]) as [ThemeId, RegExp][])
    .map(([id, re]) => ({ id, arts: english.filter((a) => re.test(a.say.join(' '))).map((a) => a.art) }))
    .filter((t) => t.arts.length > 1)
    .sort((a, b) => b.arts.length - a.arts.length)
    .slice(0, 3)
  return [...out, ...found.map((t): Meet => ({ kind: 'agree', text: w.share(w.theme[t.id], list(t.arts)) }))]
}

/**
 * Reads any subject for one person: what the chosen arts say, in the order given. The charts and
 * full readings behind it are worked out once and shared by the five subjects.
 */
export function subjectReader(chart: ChartResult, opts: TogetherOptions = {}, lang: Lang = 'en'): (subject: SubjectId, arts: readonly ArtId[]) => SubjectReading {
  const today = opts.today ?? new Date()
  const mineX = new Context(chart, today, opts, lang)
  // The shared points are looked for in the English sentences, whatever language is shown.
  const englishX = lang === 'en' ? mineX : new Context(chart, today, opts, 'en')
  const read = (x: Context, subject: SubjectId, arts: readonly ArtId[]) =>
    arts.flatMap((id): ArtSaid[] => {
      const said = READ[id](x, subject, pick(SUBJECT_WORDS, x.lang))
      const t = systemText(id, x.lang)
      return said ? [{ art: id, name: t.name, native: t.native.split(' · ')[0], ...said, say: [...new Set(said.say.filter(Boolean))] }] : []
    })
  return (subject, arts) => {
    const mine = read(mineX, subject, arts)
    const english = lang === 'en' ? mine : read(englishX, subject, arts)
    const western = arts.includes('western') ? subjectLines(mineX.western(), today, subject, pick(YEAR_LORD_WORDS, lang)) : []
    return {
      subject,
      arts: mine,
      ...(western.length ? { also: { western } } : {}),
      silent: arts.filter((id) => !mine.some((a) => a.art === id)).map((art) => ({ art, needsTime: !chart.input.time && !!NEEDS_TIME[art]?.includes(subject) })),
      meet: meetOf(subject, mine, english, pick(SUBJECT_WORDS, lang), lang),
    }
  }
}

/** The arts' marks combined the way days and months are (core/agree): each tradition has one voice. */
export function combineSubject(arts: readonly ArtSaid[], own: TraditionId | null = null): RowResult {
  const score = { easy: 1, mixed: 0, care: -1 }
  return combineRow(arts.map((a) => ({ art: a.art, tradition: ART_BASE[a.art].tradition, weight: 1, score: a.ease && score[a.ease] })), { own })
}

/** The combined answer's words: which of the four headlines, and which thing to do. Null when no art rates the subject. */
export function subjectHead(r: RowResult): 'easy' | 'mixed' | 'care' | 'split' | null {
  return r.verdict === null ? null : r.verdict === 'veryGood' || r.verdict === 'good' ? 'easy' : r.verdict === 'avoid' ? 'care' : r.verdict
}

// ---------- When ----------

/** The Year ahead topic and the Good days purpose that go with a subject. */
export const SUBJECT_TOPIC: Record<SubjectId, DayTopic> = { love: 'love', work: 'work', money: 'money', health: 'health', family: 'home' }
export const SUBJECT_PURPOSE: Record<SubjectId, string> = { love: 'engagement', work: 'job', money: 'money', health: 'medical', family: 'visitfamily' }

export interface SubjectMonths {
  /** Whether any art shown rates the months for the subject at all. */
  rated: boolean
  better: YaMonth[]
  careful: YaMonth[]
}

/** The best three and the hardest two, back in date order; none when no month stands out. */
function outstanding(months: YaMonth[], score: (m: YaMonth) => number | null): SubjectMonths {
  const rated = months.flatMap((m) => {
    const n = score(m)
    return n === null ? [] : [{ m, n }]
  })
  const take = (xs: typeof rated, k: number) => xs.slice(0, k).map((x) => x.m).sort((a, b) => a.year - b.year || a.month - b.month)
  return {
    rated: rated.length > 0,
    better: take(rated.filter((x) => x.n > 0).sort((a, b) => b.n - a.n), 3),
    careful: take(rated.filter((x) => x.n < 0).sort((a, b) => a.n - b.n), 2),
  }
}

/** The months ahead for a subject, combined as the Year ahead page does, or in one art's own view. */
export function subjectMonths(ya: YearAhead, s: SubjectId, art?: ArtId): SubjectMonths {
  const t = SUBJECT_TOPIC[s]
  if (art) return outstanding(ya.months, (m) => m.arts.find((a) => a.art === art)?.topics?.[t] ?? null)
  const rank: Record<Verdict, number> = { veryGood: 2, good: 1, split: 0, mixed: 0, avoid: -1 }
  return outstanding(ya.months, (m) => {
    const v = m.together.topics[t]?.verdict
    return v ? rank[v] : null
  })
}
