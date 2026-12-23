// Rule-based Bazi reading built from a computed chart. No network, no AI.
// The rules live here; every word comes from a word set in words.ts.
import type { ChartResult } from '../../chart/engine/chart.ts'
import { BRANCH_INFO, CONTROLS, ELEMENT_CN, GENERATES, STEM_INFO, tenGod, yearPillar, type Element, type Stem, type TenGod } from '../../core/ganzhi/index.ts'
import { solarYearMonth } from '../../core/luoshu/index.ts'
import { isAdult } from '../../core/time/age.ts'
import { todayYmd } from '../../core/time/index.ts'
import { johuStems } from './climate.ts'
import type { HelpResult } from './helping.ts'
import { STRUCTURE_OF, controllerOf, generatorOf, type StrengthResult, type Structure } from './strength.ts'
import type { ChartAnalysis } from './analysis.ts'
import { simplePillars, type PillarKey, type SimplePillar } from './pillars.ts'
import { patternKey } from './pattern.ts'
import { meetPillar, meetYear, nextGoodYear, type FlowAssessment } from './flow.ts'
import { stretchNow } from './luckNow.ts'
import type { Reading, ReadingSection } from '../../reading/types.ts'
import { peopleOf } from './people.ts'
import { PEOPLE_WORDS } from './peopleWords.ts'
import { whenAll } from './when.ts'
import { WHEN_WORDS } from './whenWords.ts'
import { BAZI_WORDS, type BaziWords, type FlowNoteFacts, type LoveStep, type PatternFacts, type RelFacts, type StrengthFacts, type WayPicked } from './words.ts'
import { pick, type Lang } from '../../i18n/lang.ts'

// Natal interactions are named in Chinese; map them to the calendar's kinds.
const NATAL_KIND: Record<string, string> = {
  天干合: 'stem-combine', 天干沖: 'stem-clash', 六合: 'six-combine', 六沖: 'clash', 六害: 'harm', 六破: 'destruction', 刑: 'punishment',
  自刑: 'self-punishment', 三合: 'three-harmony', 三會: 'directional', 半合: 'half-three-harmony', 三刑: 'full-punishment',
}

/** Takes an interaction's English detail apart into facts, so each language can say it its own way. */
export function relFacts(r: { type?: string; zh: string; detail: string; with?: PillarKey[] }): RelFacts {
  const kind = r.type ?? NATAL_KIND[r.zh] ?? r.zh
  const el = r.detail.match(/\b(Wood|Fire|Earth|Metal|Water)(\/(Wood|Fire|Earth|Metal|Water))?\b/)
  const sub = r.detail.match(/\b(ungrateful|bullying|rude)\b/)
  return {
    kind,
    chars: r.detail.replace(/[^\p{Script=Han}]/gu, ''),
    element: el?.[0],
    sub: sub?.[1],
    outside: !!r.type,
    detail: r.detail,
  }
}

/**
 * Which of the five sides of life the chart's own balance backs: false when the side's element is on the
 * list to go easy on. No advice in the reading may point at a side that is false here (J70).
 */
export function sidesThatHelp(dm: Element, s: StrengthResult): Record<Structure, boolean> {
  const ok = (e: Element) => !s.unfavourable.includes(e)
  return { Companion: ok(dm), Output: ok(GENERATES[dm]), Wealth: ok(CONTROLS[dm]), Influence: ok(controllerOf(dm)), Resource: ok(generatorOf(dm)) }
}

const loveStepOf = (pct: number, helps: boolean): LoveStep => (pct === 0 ? 'none' : pct >= 20 ? 'strong' : pct < 5 ? 'faint' : helps ? 'steady' : 'costs')

/** The day in February when 立春 falls (China time), which starts the solar year. */
function lichunDay(year: number): number {
  let day = 3
  while (day < 6 && solarYearMonth(Date.UTC(year, 1, day, 15, 59)).year < year) day++
  return day
}

/** The facts behind the strength call, read back from the analysis's result. */
export function strengthFacts(s: HelpResult, dm: Stem): StrengthFacts {
  return {
    supportPercent: s.supportPercent,
    branch: s.season.branch,
    seasonEl: s.season.element,
    state: s.season.state,
    supports: s.season.supports,
    settledBy: s.settledBy,
    strong: s.label === 'Strong' || s.label === 'Very strong',
    roots: s.roots,
    climate: johuStems(dm, s.season.branch).map((stem) => ({ stem, element: STEM_INFO[stem].element })),
    season: s.climate,
    why: s.why,
    chart: s.chart,
    favourable: s.favourable,
    unfavourable: s.unfavourable,
    other: s.other,
  }
}

/** The way the app picked, for a chart that can be read in two. */
export function wayPicked(s: HelpResult): WayPicked | null {
  if (!s.other) return null
  if (s.other.kind === 'transform') return { turnsInto: s.other.element }
  if (s.chart !== 'ordinary') return s.chart
  return s.other.kind === 'self' ? 'strong' : 'weak'
}

/** The facts behind the chart pattern. */
export function patternFacts(a: ChartAnalysis, pillars: SimplePillar[]): PatternFacts | null {
  const g = a.pattern.tenGod
  if (!g) return null
  const month = pillars.find((p) => p.key === 'month')!
  const dm = pillars.find((p) => p.key === 'day')!.stem
  if (a.pattern.own) return { kind: 'own', own: a.pattern.own, branch: month.branch, zh: a.pattern.zh, god: g }
  const hidden = BRANCH_INFO[month.branch].hidden
  if (!a.pattern.revealed) return { kind: 'main', stem: hidden[0], zh: a.pattern.zh, god: g }
  const others = pillars.filter((p) => p.key !== 'day').map((p) => p.stem)
  const stem = hidden.find((h) => others.includes(h) && !['比肩', '劫财'].includes(tenGod(dm, h)))!
  return { kind: 'revealed', stem, branch: month.branch, zh: a.pattern.zh, god: g }
}

/** The facts behind an outside pillar's outlook, for the yearly table. */
export function flowNoteFacts(f: FlowAssessment, s: StrengthResult): FlowNoteFacts {
  const tone = (el: Element) => (s.favourable.includes(el) ? { el, tone: 'good' as const } : s.unfavourable.includes(el) ? { el, tone: 'bad' as const } : null)
  return {
    stem: tone(f.stemElement),
    branch: tone(f.branchElement),
    clashes: f.relations.filter((r) => r.type === 'clash').map((r) => ({ with: r.with, rel: relFacts(r) })),
  }
}

function flowLine(w: BaziWords, label: string, a: FlowAssessment, female: boolean): string {
  return w.luck.flow({
    label,
    stem: a.stem,
    branch: a.branch,
    sEl: STEM_INFO[a.stem].element,
    bEl: BRANCH_INFO[a.branch].element,
    verdict: a.verdict,
    rels: a.relations.map((r) => ({ rel: relFacts(r), with: r.with })),
    themes: [...new Set([a.stemTenGod, a.branchTenGod])].map((g) => w.luck.theme(g, female)),
  })
}

/** The themes of an outside period in everyday words, with a romance note where the detail gives one. */
function plainThemes(w: BaziWords, a: FlowAssessment, female: boolean): { themes: string; tip: string } {
  const gods = [...new Set([a.stemTenGod, a.branchTenGod])]
  const romance = gods.some((g) => (female ? g === '七杀' || g === '正官' : g === '正财'))
  return { themes: w.luck.plainThemes(gods, romance), tip: w.rolePlain[gods[0]].tip }
}

export function baziReading(chart: ChartResult, today = new Date(), lang: Lang = 'en'): Reading {
  const w = pick(BAZI_WORDS, lang)
  const a = chart.analysis
  const dm = chart.dayMaster
  const info = w.dayMaster[dm.stem]
  const s = a.help
  const simple: SimplePillar[] = simplePillars(chart)
  const female = chart.input.gender === 'female'
  const sections: ReadingSection[] = []
  const year = today.getFullYear()
  const nature = w.nature(dm.stem)
  const strongSide = s.label === 'Strong' || s.label === 'Very strong'
  const weakSide = s.label === 'Weak' || s.label === 'Very weak'
  const side = strongSide ? 'strong' : weakSide ? 'weak' : 'even'
  const picked = wayPicked(s)
  const warm = s.climate?.state === 'first' ? s.climate : undefined
  const helps = sidesThatHelp(dm.element, s)
  const elCn = (e: Element) => `${w.element[e]} ${ELEMENT_CN[e]}`

  // 1. Day Master
  const dayP = chart.pillars.find((p) => p.key === 'day')!
  sections.push({
    id: 'self',
    title: w.self.title,
    native: '日主',
    paragraphs: [
      w.self.p1({ stem: dm.stem, pinyin: STEM_INFO[dm.stem].pinyin, polarity: w.polarity[dm.polarity], element: w.element[dm.element], cn: ELEMENT_CN[dm.element], image: info.image, nature: info.nature }),
      w.self.p2(info.strengths, info.cautions),
      w.self.p3({
        branch: dayP.branch,
        animal: w.animal[dayP.branch],
        stageName: w.lifeStage[dayP.lifeStage] ?? dayP.lifeStage,
        stage: dayP.lifeStage,
        hidden: dayP.hidden.map((h) => `${h.stem} ${w.god(h.tenGod)}`),
      }),
    ],
    plainTitle: w.self.plainTitle,
    plain: [w.self.plain1(nature), w.self.plain2(w.polarityPlain[dm.polarity], nature.gifts), w.stemTip[dm.stem]],
  })

  // 2. Strength and useful elements
  const excess = a.elements.filter((e) => e.percent >= 30).map((e) => e.key)
  const missing = a.elements.filter((e) => e.points === 0).map((e) => e.key)
  sections.push({
    id: 'balance',
    title: w.balance.title,
    native: '旺衰 · 用神',
    paragraphs: [
      w.balance.p1({ label: s.label, pct: s.supportPercent, branch: s.season.branch, element: w.element[dm.element], state: s.season.state }),
      ...w.reasoning(strengthFacts(s, dm.stem)),
      w.balance.useful(s.favourable.map(elCn), s.unfavourable.map(elCn)),
      w.balance.mix({ mix: a.elements.map((e) => ({ e: e.key, pct: e.percent })), excess, missing }),
    ],
    plainTitle: w.balance.plainTitle,
    // Three paragraphs at most, so on a chart that can be read in two ways the note on that comes in place of the last.
    plain: [
      s.chart === 'ordinary' ? w.balance.plain1(side, s.season.supports) : w.balance.plainFollow[s.chart],
      warm
        ? w.balance.plainSeason({ season: warm.season, own: dm.element, help: warm.element, then: s.favourable[1], gentle: warm.gentle, unfav: s.unfavourable[0] })
        : w.balance.plain2(s.favourable.slice(0, 2), s.unfavourable[0]),
      picked && s.other ? w.balance.plainTwoWays(picked, s.other.favourable.slice(0, 2)) : w.balance.plain3(side, missing),
    ],
  })

  // 3. Pattern
  const pf = patternFacts(a, simple)
  const patternCosts = a.pattern.tenGod && !helps[STRUCTURE_OF[a.pattern.tenGod]] ? w.patternCosts[STRUCTURE_OF[a.pattern.tenGod]] : undefined
  sections.push({
    id: 'pattern',
    title: w.pattern.title,
    native: a.pattern.zh,
    paragraphs: [w.pattern.p1(w.patternName(patternKey(a.pattern), a.pattern.en), pf ? w.patternDetail(pf) : a.pattern.detail), a.pattern.tenGod ? (patternCosts ? [w.patternPlain[patternKey(a.pattern)!][0], patternCosts].join(' ') : w.patternText[patternKey(a.pattern)!]) : ''].filter(Boolean),
    plainTitle: w.pattern.plainTitle,
    plain: a.pattern.tenGod ? [patternCosts ? [w.patternPlain[patternKey(a.pattern)!][0], patternCosts].join(' ') : w.patternPlain[patternKey(a.pattern)!].join(' ')] : [w.pattern.plainNone],
  })

  // 4. Ten Gods profile
  const ranked = [...a.tenGods].sort((x, y) => y.percent - x.percent)
  const top = ranked.filter((g) => g.percent >= 10).slice(0, 4)
  const absentStructures = a.structures.filter((x) => x.points === 0).map((x) => x.key)
  sections.push({
    id: 'tengods',
    title: w.tenGods.title,
    native: '十神',
    paragraphs: [w.tenGods.intro, ...(absentStructures.length ? [w.tenGods.absent(absentStructures, helps)] : [])],
    bullets: top.map((g) => w.tenGods.bullet(g.key, g.percent)),
    plainTitle: w.tenGods.plainTitle,
    plain: [
      ...(top.length ? top : ranked).slice(0, 2).map((g) => w.rolePlain[g.key].trait),
      ...(absentStructures.length ? [absentStructures.slice(0, 2).map((k) => (helps[k] && w.missingHelps[k]) || w.missingRole[k]).join(' ')] : []),
    ],
  })

  // 5. Career and wealth
  const struct = (k: string) => a.structures.find((x) => x.key === k)?.percent ?? 0
  const workEls = s.favourable.slice(0, 2)
  const strongWork = (['Influence', 'Output', 'Wealth', 'Resource', 'Companion'] as const).filter((k) => struct(k) >= ({ Influence: 20, Output: 20, Wealth: 20, Resource: 25, Companion: 30 } as const)[k])
  const suits = strongWork.filter((k) => helps[k])
  const moneyRank = { money: helps.Wealth, rank: helps.Influence }
  sections.push({
    id: 'career',
    title: w.career.title,
    native: '事業 · 財運',
    paragraphs: [...strongWork.map((k) => (helps[k] ? w.career.line[k] : w.career.lineCosts(k))), w.career.industries(workEls), w.career.money(dm.element, CONTROLS[dm.element], moneyRank)].filter(Boolean),
    plainTitle: w.career.plainTitle,
    plain: [suits.length ? w.career.plainWork(suits.slice(0, 2)) : strongWork.length ? w.career.plainWorkCosts[strongWork[0]] : w.career.plainNone, w.career.plainFields(workEls[0], workEls[1]), w.career.plainMoney(moneyRank)],
  })

  // 6. Relationships
  const spouseGods: TenGod[] = female ? ['正官', '七杀'] : ['正财', '偏财']
  const spousePct = a.tenGods.filter((g) => spouseGods.includes(g.key)).reduce((t, g) => t + g.percent, 0)
  const loveStep = loveStepOf(spousePct, female ? helps.Influence : helps.Wealth)
  const loveStars = a.stars.filter((x) => ['桃花', '紅艷', '紅鸞', '天喜', '孤鸞', '孤辰', '寡宿', '陰差陽錯', '金輿'].includes(x.zh))
  const dayRels = a.interactions.filter((r) => r.pillars.includes('day'))
  const palaceEl = BRANCH_INFO[dayP.branch].element
  const palaceTone = s.favourable.includes(palaceEl) ? 'good' : s.unfavourable.includes(palaceEl) ? 'bad' : 'none'
  const dayTension = dayRels.some((r) => r.tone === 'tension')
  sections.push({
    id: 'love',
    title: w.love.title,
    native: '婚姻 · 感情',
    paragraphs: [
      w.love.spouse(spouseGods, spousePct, loveStep),
      w.love.palace({ branch: dayP.branch, animal: w.animal[dayP.branch], element: w.element[palaceEl], tone: palaceTone }),
      dayRels.length ? w.love.dayRels(dayRels.map((r) => `${w.relName(r.zh, r.en)} ${r.zh} (${w.relDetail(relFacts(r))})`), dayTension) : '',
    ].filter(Boolean),
    bullets: loveStars.map((x) => w.love.star({ zh: x.zh, pillar: x.pillar })),
    plainTitle: w.love.plainTitle,
    plain: [
      w.love.plainSpouse(loveStep),
      [w.love.plainPalace(palaceTone), dayRels.length ? w.love.plainHome(dayTension) : ''].filter(Boolean).join(' '),
      [
        loveStars.some((x) => ['桃花', '紅艷', '紅鸞', '天喜', '金輿'].includes(x.zh)) ? w.love.plainCharm : '',
        loveStars.some((x) => ['孤辰', '寡宿', '孤鸞', '陰差陽錯'].includes(x.zh)) ? w.love.plainSpace : '',
      ].filter(Boolean).join(' '),
    ].filter(Boolean),
  })

  // 7. Health
  const weakEl = a.elements.filter((e) => e.percent < 8).map((e) => e.key)
  const strongEl = a.elements.filter((e) => e.percent >= 30).map((e) => e.key)
  sections.push({
    id: 'health',
    title: w.health.title,
    native: '健康',
    paragraphs: [w.health.intro, ...strongEl.map((e) => w.health.strong(e, CONTROLS[e])), ...weakEl.map((e) => w.health.weak(e))],
    plainTitle: w.health.plainTitle,
    plain: [
      ...(strongEl.length ? [w.health.plainStrong(strongEl)] : []),
      ...(weakEl.length ? [w.health.plainWeak(weakEl)] : []),
      ...(strongEl.length || weakEl.length ? [] : [w.health.plainEven]),
      w.health.plainNote,
    ],
  })

  // 8. The people in the chart, and life's stages
  const people = peopleOf(chart, today)
  const pw = pick(PEOPLE_WORDS, lang)
  const quiet = people.filter((p) => p.tone === 'none').map((p) => p.key)
  // The day pillar is the person and the partner, who has a line of their own, so it is no stage of life here.
  const stages = chart.pillars.filter((p) => p.key !== 'day')
  const supportive = stages.filter((p) => s.favourable.includes(p.stemElement)).map((p) => p.key)
  const demanding = stages.filter((p) => s.unfavourable.includes(p.stemElement)).map((p) => p.key)
  sections.push({
    id: 'family',
    title: w.family.title,
    native: '六親 · 宮位',
    paragraphs: [pw.how, w.family.intro],
    bullets: [
      ...people.map((p) => pw.line(p, { god: w.god, element: w.element, pillar: w.pillarCap })),
      ...chart.pillars.map((p) =>
        w.family.bullet({
          key: p.key,
          stem: p.stem,
          branch: p.branch,
          god: p.stemTenGod ?? p.hidden[0].tenGod,
          fromBranch: !p.stemTenGod,
          tone: s.favourable.includes(p.stemElement) ? 'supportive' : s.unfavourable.includes(p.stemElement) ? 'demanding' : 'neutral',
        }),
      ),
    ],
    plainTitle: w.family.plainTitle,
    plain: [w.family.plainSupportive(supportive), w.family.plainDemanding(demanding)],
    rows: [
      ...people.flatMap((p) => {
        const brings = pw.brings(p)
        return brings ? [{ head: pw.head[p.key], text: `${brings} ${pw.tip(p)}` }] : []
      }),
      ...(quiet.length ? [{ head: pw.quietHead, text: pw.quiet(quiet) }] : []),
    ],
    note: pw.note,
  })

  // 9. Stars
  const caution = new Set(['羊刃', '劫煞', '亡神', '災煞', '十惡大敗', '孤辰', '寡宿', '孤鸞', '陰差陽錯'])
  const good = a.stars.filter((x) => !caution.has(x.zh))
  const bad = a.stars.filter((x) => caution.has(x.zh))
  const starPhrase = (x: { zh: string; meaning: string }) => w.starPhrase(x.zh, x.meaning)
  // The ones that matter most: the person's own day first, then the month, the hour and the year.
  const named = (xs: typeof good, n: number) => [...new Set((['day', 'month', 'hour', 'year'] as const).flatMap((k) => xs.filter((x) => x.pillar === k)).map(starPhrase))].slice(0, n)
  const [watch] = named(bad, 1)
  const voidAreas = [...new Set(a.kongWang.hits.map((h) => w.areaShort[h.pillar]))]
  sections.push({
    id: 'stars',
    title: w.stars.title,
    native: '神煞',
    paragraphs: [w.stars.count(good.length, bad.length), a.kongWang.hits.length ? w.stars.void(a.kongWang.hits) : w.stars.noVoid(a.kongWang.byDay.join(''))],
    bullets: [...good, ...bad].map((x) => w.stars.bullet({ zh: x.zh, pillar: x.pillar, branch: x.branch })),
    plainTitle: w.stars.plainTitle,
    plain: [
      w.stars.plainGood(named(good, 2)),
      ...(watch ? [w.stars.plainWatch(watch)] : []),
      ...(voidAreas.length ? [w.stars.plainVoid(voidAreas)] : []),
    ],
  })

  // 10. Interactions
  const areasOf = (r: (typeof a.interactions)[number]) => {
    const order: PillarKey[] = ['year', 'month', 'day', 'hour']
    return w.interactions.areas(order.filter((k) => r.pillars.includes(k)))
  }
  const harmonyAreas = [...new Set(a.interactions.filter((r) => r.tone === 'harmony').map(areasOf))].slice(0, 2)
  const tensionAreas = [...new Set(a.interactions.filter((r) => r.tone === 'tension').map(areasOf))].slice(0, 2)
  if (a.interactions.length)
    sections.push({
      id: 'interactions',
      title: w.interactions.title,
      native: '刑沖合害',
      paragraphs: [w.interactions.intro],
      bullets: a.interactions.map((r) => w.interactions.bullet({ zh: r.zh, en: w.relName(r.zh, r.en), pillars: r.pillars, rel: relFacts(r), tone: r.tone })),
      plainTitle: w.interactions.plainTitle,
      plain: [
        ...(harmonyAreas.length ? [w.interactions.plainHarmony(harmonyAreas[0], harmonyAreas[1])] : []),
        ...(tensionAreas.length ? [w.interactions.plainTension(tensionAreas[0], tensionAreas[1])] : []),
        harmonyAreas.length && tensionAreas.length ? w.interactions.plainBoth : tensionAreas.length ? w.interactions.plainTensionOnly : w.interactions.plainHarmonyOnly,
      ],
    })

  // 11. Luck pillars
  const cur = stretchNow(chart.luck, today)
  const next = cur ? chart.luck.pillars.find((l) => l.index === cur.index + 1) : chart.luck.pillars[0]
  const lines: string[] = [w.luck.run(chart.luck.forward, chart.luck.startDate.year)]
  if (cur) lines.push(flowLine(w, w.luck.now(cur.startYear, cur.endYear + 1), meetPillar(cur.stem, cur.branch, simple, s), female))
  if (next) lines.push(flowLine(w, w.luck.next(next.startYear, next.endYear + 1), meetPillar(next.stem, next.branch, simple, s), female))
  const all = chart.luck.pillars.map((l) => ({ l, f: meetPillar(l.stem, l.branch, simple, s) }))
  const best = all.filter((x) => x.f.verdict === 'favourable').map((x) => w.luck.range(x.l.startYear, x.l.endYear + 1, `${x.l.stem}${x.l.branch}`))
  const bestPlain = all.filter((x) => x.f.verdict === 'favourable').slice(0, 4).map((x) => w.luck.range(x.l.startYear, x.l.endYear + 1))
  sections.push({
    id: 'luck',
    title: w.luck.title,
    native: '大運',
    tone: cur ? meetPillar(cur.stem, cur.branch, simple, s).verdict : undefined,
    paragraphs: lines,
    bullets: best.length ? [w.luck.best(best)] : undefined,
    plainTitle: w.luck.plainTitle,
    plain: [
      ...(cur
        ? (() => {
            const f = meetPillar(cur.stem, cur.branch, simple, s)
            return [w.luck.plainNow({ start: cur.startYear, end: cur.endYear + 1, verdict: f.verdict, themes: plainThemes(w, f, female).themes })]
          })()
        : []),
      ...(next
        ? (() => {
            const f = meetPillar(next.stem, next.branch, simple, s)
            return [w.luck.plainNext({ first: !cur, start: next.startYear, verdict: f.verdict, themes: plainThemes(w, f, female).themes })]
          })()
        : []),
      bestPlain.length ? w.luck.plainBest(bestPlain) : w.luck.plainNone,
    ],
  })

  // 12. Years ahead
  // The year turns at 立春, so in January the year still running comes first, with the day it ends.
  const running = solarYearMonth(today.getTime()).year
  const turnDay = running < year ? lichunDay(year) : 0
  const yrs = [running, running + 1, running + 2].map((y, i) => ({
    y,
    turns: turnDay && i < 2 ? ({ kind: i ? 'from' : 'until', day: turnDay } as const) : undefined,
    ...yearPillar(y),
  }))
  const met = yrs.map((x) => ({ ...x, f: meetYear(x.y, simple, s, chart.luck.pillars) }))
  const nextGood = nextGoodYear(running + 3, simple, s, chart.luck.pillars)
  sections.push({
    id: 'years',
    title: w.years.title,
    native: '流年',
    paragraphs: met.map((x) => flowLine(w, w.years.label(x.y, x.turns), x.f, female)),
    bullets: [w.years.weighed, ...(nextGood ? [w.years.nextGood(nextGood)] : [])],
    plainTitle: w.years.plainTitle,
    plain: met.map((x, i) => {
      const t = plainThemes(w, x.f, female)
      // The last of the three ends with the next good year, however far off.
      const tip = i === 2 && nextGood ? w.years.nextGood(nextGood) : x.f.repeats ? w.years.repeats : x.f.turns ? w.years.turns : t.tip
      return w.years.plain({ y: x.y, turns: x.turns, verdict: x.f.verdict, themes: t.themes, tip })
    }),
  })

  // When love, money, work, study and a move come up
  const ww = pick(WHEN_WORDS, lang)
  const adult = isAdult(chart.input.date, todayYmd(today))
  const windows = whenAll(chart, today)
  sections.push({
    id: 'when',
    title: adult ? ww.title : ww.young,
    native: '應期',
    paragraphs: [ww.how],
    bullets: windows.map((x) => ww.line(x, (y) => w.verdict[y.verdict])),
    plainTitle: adult ? ww.plainTitle : ww.young,
    plain: [adult ? ww.intro : ww.introYoung],
    rows: windows.map((x) => ({ head: ww.head[x.subject], text: ww.row(x) })),
    note: ww.note,
  })

  // 13. Practical advice
  const fav = s.favourable
  const g = a.mingGua
  sections.push({
    id: 'advice',
    title: w.advice.title,
    native: '開運',
    paragraphs: [w.advice.intro],
    bullets: [
      w.advice.colours(fav),
      w.advice.directions(fav, g ? { number: g.number, trigram: g.trigram, group: g.group, best: g.bestDirection } : undefined),
      w.advice.numbers(fav),
      w.advice.habits(fav),
      w.advice.avoid(s.unfavourable),
      w.advice.people(fav),
    ],
    plainTitle: w.advice.plainTitle,
    plain: [w.advice.plainColours(fav.slice(0, 2), s.unfavourable[0]), w.advice.plainHabits(fav), w.advice.plainLucky(fav.slice(0, 2))],
  })

  if (chart.palaces.length)
    sections.push({
      id: 'palaces',
      title: w.palaces.title,
      native: '胎元 · 命宮',
      paragraphs: [w.palaces.intro],
      bullets: chart.palaces.map((p) => w.palaces.bullet({ zh: p.zh, en: w.palaceName(p.zh, p.en), pillar: p.pillar, naYin: p.naYin, meaning: w.palaceMeaning(p.zh, p.meaning) })),
      plainTitle: w.palaces.plainTitle,
      plain: (() => {
        const elOf = (p: (typeof chart.palaces)[number]) => STEM_INFO[p.pillar[0] as keyof typeof STEM_INFO]?.element
        const good = chart.palaces.filter((p) => s.favourable.includes(elOf(p))).map((p) => w.palacePhrase(p.zh, p.meaning))
        const care = chart.palaces.filter((p) => s.unfavourable.includes(elOf(p))).map((p) => w.palacePhrase(p.zh, p.meaning))
        return [
          w.palaces.plainIntro(chart.palaces.slice(0, 2).map((p) => w.palacePhrase(p.zh, p.en))),
          ...(good.length ? [w.palaces.plainGood(good)] : []),
          ...(care.length ? [w.palaces.plainCare(care)] : []),
        ]
      })(),
    })

  const headline = w.headline({ stem: dm.stem, element: dm.element, label: s.label, pattern: w.patternName(patternKey(a.pattern), a.pattern.en), fav })
  const plainHeadline = w.plainHeadline(nature, fav.slice(0, 2))
  return { system: 'bazi', headline, plainHeadline, sections }
}

export type { Element }
