// Compatibility in Korean Saju (궁합): 겉궁합 by the year animals, 속궁합 by the day pillars, and
// whether each chart's strongest element is the 용신 the other needs. Then what each is to the other
// (십성, told and never counted), the sounds of the pillars (납음) and what one has that the other
// lacks (ROADMAP J89, rule 6 of docs/world-2026/core/korean.md; the points are our own scale). The
// branch relations and their weights are shared with Bazi (match/branches.ts).
import { naYinOf } from '../../chart/engine/chart.ts'
import { CONTROLS, GENERATES, SELF_PUNISH, STEM_COMBINE, tenGod, type Element, pairKey, type Branch } from '../../core/ganzhi/index.ts'
import { tr, pick, type Lang } from '../../i18n/lang.ts'
import { sajuMatchNames } from './matchNames.ts'
import { animalOf, branchRelation, BRANCH_TOPIC } from '../../match/branches.ts'
import { MATCH_WORDS } from '../../match/words.ts'
import type { BranchKind } from '../../match/kinds.ts'
import type { MatchWords } from '../../match/words.types.ts'
import { MATCH_PLAIN } from '../../match/plainView.ts'
import type { MatchPlainWords } from '../../match/plainView.types.ts'
import { finish, good, hard, note, on, say, type ArtMatch, type MatchPerson, type MatchPoint, byPurpose } from '../../match/types.ts'
import type { Purpose } from '../../match/kinds.ts'
import type { MatchTopic } from '../../core/agree/types.ts'
import { sajuChart } from './chart.ts'
import { isAdult } from '../../core/time/age.ts'
import { todayYmd } from '../../core/time/index.ts'
import { sajuYearOf, yearEnding } from './reading.ts'
import { loveYears } from './when.ts'
import type { SajuChart } from './chart.types.ts'
import { BRANCH_KO, BRANCH_TTI, STEM_KO } from './korean.ts'
import type { SajuNeed, SoundLayer } from './matchWords.ts'

const GROUP_KO: Partial<Record<BranchKind, string>> = { combine: '육합(六合)', trine: '삼합(三合)', clash: '충(沖)', wonjin: '원진(怨嗔)', punish: '형(刑)', harm: '해(害)', destroy: '파(破)', same: '같은 띠' }

function yongsinPoint(me: MatchPerson, mine: SajuChart, other: MatchPerson, theirs: SajuChart, w: MatchWords, p: MatchPlainWords): MatchPoint | null {
  const top = [...theirs.elements].sort((x, y) => y.percent - x.percent)[0].element
  const y = mine.yongsin
  const plain = (pt: MatchPoint, need: SajuNeed) => say(pt, p.saju[need](other.name, me.name), p.sajuTerm(other.name, me.name, top, need))
  // Each one's strongest element against the other's 용신: what they bring each other to live on (money, family).
  if (top === y.yongsin) return plain(on(good(w.yong(other.name, top, me.name), 10), 'money', 'family'), '용신')
  if (top === y.huisin) return plain(on(good(w.hui(other.name, top, me.name), 5), 'money', 'family'), '희신')
  if (top === y.gisin) return plain(on(hard(w.gi(other.name, top, me.name), 8, 'space'), 'money', 'family'), '기신')
  if (top === y.gusin) return plain(on(hard(w.gu(other.name, top, me.name), 4, 'space'), 'money', 'family'), '구신')
  return null
}

const SOUND: Record<string, Element> = { 金: 'Metal', 木: 'Wood', 水: 'Water', 火: 'Fire', 土: 'Earth' }
/** 납음: the element a pillar's sound belongs to, from the last character of its name (山头火). */
export const soundOf = (p: { stem: string; branch: string }): Element | undefined => SOUND[naYinOf(p.stem + p.branch).slice(-1)]

/** The two pillars by their sound: one feeding the other is good whichever way round it goes. */
function soundPoint(layer: SoundLayer, x: Element | undefined, y: Element | undefined, about: MatchTopic[], w: MatchWords, p: MatchPlainWords): MatchPoint | null {
  if (!x || !y) return null
  const link = x === y ? 'same' : GENERATES[x] === y || GENERATES[y] === x ? 'feeds' : 'controls'
  const [first, second] = link === 'same' || GENERATES[x] === y || CONTROLS[x] === y ? [x, y] : [y, x]
  const text = w.sound(layer, link, first, second)
  const pt = link === 'feeds' ? on(good(text, 4), ...about) : link === 'controls' ? on(hard(text, 2, 'pace'), ...about) : note(text)
  return say(pt, p.sound(layer, link, first, second), p.soundTerm(layer))
}

/** Under this much of an element a chart is short of it; from this much there is plenty. Our own limits. */
const SHORT = 8
const PLENTY = 25
/**
 * What the other has and I lack, once for each person: my helping element first. An element that works
 * against me is no gap to fill, and one yongsinPoint already counts isn't counted twice.
 */
function fillPoint(me: MatchPerson, mine: SajuChart, other: MatchPerson, theirs: SajuChart, w: MatchWords, p: MatchPlainWords): MatchPoint | null {
  const y = mine.yongsin
  const pct = (c: SajuChart, e: Element) => c.elements.find((x) => x.element === e)?.percent ?? 0
  const top = [...theirs.elements].sort((a, b) => b.percent - a.percent)[0].element
  const e = [y.yongsin, y.huisin, y.hansin].find((x) => pct(mine, x) < SHORT && pct(theirs, x) >= PLENTY && !(x === top && x !== y.hansin))
  if (!e) return null
  const [m, t] = [Math.round(pct(mine, e)), Math.round(pct(theirs, e))]
  return say(on(good(w.fills(other.name, me.name, e, m, t), e === y.yongsin ? 4 : 2), 'family'), p.fills(other.name, me.name, e), p.fillsTerm(e, m, t))
}

const tti = (b: Branch) => `${BRANCH_KO[b]}(${b}) ${BRANCH_TTI[b]}띠`

/** A couple's good years (rule 6): those of the next ten where love comes up for both, the best three in order. */
function yearsPoint(a: MatchPerson, sa: SajuChart, b: MatchPerson, sb: SajuChart, today: Date, w: MatchWords, p: MatchPlainWords): MatchPoint | null {
  const on = todayYmd(today)
  if (!isAdult(sa.base.input.date, on) || !isAdult(sb.base.input.date, on)) return null
  const now = sajuYearOf(today)
  const from = yearEnding(now, today) ? now + 1 : now
  const theirs = new Map(loveYears(sb, from).map((y) => [y.year, y]))
  const both = loveYears(sa, from).flatMap((x) => {
    const y = theirs.get(x.year)
    return y ? [{ year: x.year, points: [x.points, y.points] as [number, number], care: [...(x.verdict === 'challenging' ? [a.name] : []), ...(y.verdict === 'challenging' ? [b.name] : [])] }] : []
  })
  if (!both.length) return null
  const best = both.sort((x, y) => y.points[0] + y.points[1] - x.points[0] - x.points[1] || x.care.length - y.care.length || x.year - y.year).slice(0, 3).sort((x, y) => x.year - y.year)
  return say(note(w.goodYears(a.name, b.name, best)), p.goodYears(best), p.goodYearsTerm)
}

export function sajuMatch(a: MatchPerson, b: MatchPerson, purpose: Purpose, lang: Lang = 'en', today: Date = new Date()): ArtMatch {
  const w = pick(MATCH_WORDS, lang)
  const pw = pick(MATCH_PLAIN, lang)
  const sa = sajuChart(a.chart)
  const sb = sajuChart(b.chart)
  const pts: (MatchPoint | null)[] = []
  // 겉궁합: the year animals, what other people see.
  const yk = branchRelation(a.yearBranch, b.yearBranch, true)
  const yw = { combine: 10, trine: 10, same: 2, clash: -10, wonjin: -10, punish: -5, harm: -5, destroy: -3, none: 0 }[yk]
  const ygroup = yk === 'none' ? null : String(GROUP_KO[yk])
  const ytext = w.outer(tti(a.yearBranch), tti(b.yearBranch), ygroup)
  const yplain = (pt: MatchPoint) => say(pt, pw.yearAnimals(animalOf(a.yearBranch, lang), animalOf(b.yearBranch, lang), yk), pw.outerTerm(tti(a.yearBranch), tti(b.yearBranch), ygroup))
  // 겉궁합 is how the pair sits with the families and the world around them.
  if (yw > 0) pts.push(yplain(on(good(ytext, yw), 'family')))
  else if (yw < 0) pts.push(yplain(on(hard(ytext, -yw, BRANCH_TOPIC[yk]), 'family')))
  else pts.push(yplain(note(ytext)))
  // 속궁합: the day pillars, the inner match, as Korean Saju counts them.
  const dayOf = (c: SajuChart) => c.pillars.find((x) => x.key === 'day')!
  const da = dayOf(sa).stem
  const db = dayOf(sb).stem
  const dba = dayOf(sa).branch
  const dbb = dayOf(sb).branch
  const ska = `${STEM_KO[da]}(${da})`
  const skb = `${STEM_KO[db]}(${db})`
  // 속궁합, the inner match: passion for a couple, talking for anyone else.
  const inner: MatchTopic[] = purpose === 'love' ? ['passion', 'talking'] : ['talking']
  if (STEM_COMBINE.has(pairKey(da, db))) pts.push(say(on(good(w.innerStem(ska, skb), byPurpose(purpose, 12, 6)), ...inner), pw.innerStem, pw.innerStemTerm(ska, skb)))
  const dk = branchRelation(dba, dbb, true)
  // The same sign twice, one said to rub against itself (午午): two people who are alike, not a quarrel that keeps coming back.
  const alike = dba === dbb && SELF_PUNISH.has(dba)
  const dw = alike ? -1 : { combine: 10, trine: 6, same: 2, clash: -10, wonjin: -8, punish: -5, harm: -4, destroy: -2, none: 0 }[dk] * byPurpose(purpose, 1, 0.5)
  if (dw) {
    const love = purpose === 'love'
    const [x, y] = [`${BRANCH_KO[dba]}(${dba})`, `${BRANCH_KO[dbb]}(${dbb})`]
    const t = w.innerBranch(love, x, y, String(GROUP_KO[dk]))
    pts.push(say(on(dw > 0 ? good(t, dw) : hard(t, -dw, alike ? 'space' : BRANCH_TOPIC[dk]), ...inner), alike ? pw.alike : pw.dayBranch(love, dk), pw.innerBranchTerm(x, y, love, String(GROUP_KO[dk]))))
  }
  pts.push(yongsinPoint(a, sa, b, sb, w, pw), yongsinPoint(b, sb, a, sa, w, pw))
  pts.push(fillPoint(a, sa, b, sb, w, pw), fillPoint(b, sb, a, sa, w, pw))
  const yearOf = (c: SajuChart) => c.pillars.find((x) => x.key === 'year')!
  pts.push(soundPoint('outer', soundOf(yearOf(sa)), soundOf(yearOf(sb)), ['family'], w, pw), soundPoint('inner', soundOf(dayOf(sa)), soundOf(dayOf(sb)), inner, w, pw))
  // What each is to the other: words only, since any of the ten can be a good couple.
  for (const [me, mine, other, theirs] of [[a, da, b, db], [b, db, a, da]] as const) {
    const god = tenGod(mine, theirs)
    const mutual = god === tenGod(theirs, mine)
    if (mutual && me === b) continue // the same both ways, so it is said once
    pts.push(say(note(w.isToMe(other.name, me.name, god)), mutual ? pw.isToEach(god, purpose === 'love') : pw.isToMe(other.name, me.name, god, purpose === 'love'), pw.isToMeTerm(god)))
  }
  if (purpose === 'love') pts.push(yearsPoint(a, sa, b, sb, today, w, pw))
  const points = pts.filter((p): p is MatchPoint => !!p)
  return finish({ art: 'saju', name: tr(sajuMatchNames.name, lang), native: '궁합', method: tr(sajuMatchNames.method, lang), points, purpose }, w)
}
