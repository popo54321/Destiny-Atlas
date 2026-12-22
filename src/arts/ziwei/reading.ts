import { Lunar } from 'lunar-typescript'
import { yearIn } from '../../i18n/dates.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import type { ReadingTone } from '../../core/tone/index.ts'
import type { Reading, ReadingSection } from '../../reading/types.ts'
import { areaText, reachText, type Said } from './areas.ts'
import { decadeOverlaps, halfOf, judgeYear, kindTerm, movingStars, overlaps, wordTone, yearArea, yearAreas, type YearArea } from './layers.ts'
import { findPatterns } from './patterns.ts'
import { NOTABLE_MINOR } from './texts.ts'
import { EN, ZIWEI_WORDS, type ZiweiWords } from './words.ts'
import { PALACE_NAMES, lunarOf, palaceOf, sanFang, type PalaceName, type ZiweiChart, type ZiweiPalace } from './chart.ts'
import { HUAS, MAIN_STARS, mod, type MainStar, type StarPlacement } from './stars.ts'
import { huaOf, periodFor, type HuaPlace, type Period } from './flow.ts'

const isMain = (s: StarPlacement): s is StarPlacement & { name: MainStar } => s.kind === 'main'

export const SCHOOL_NOTE = EN.schoolNote

const palaceLabel = (p: ZiweiPalace, w: ZiweiWords = EN) => w.palaceLabel(p.name)
const starLabel = (s: StarPlacement, w: ZiweiWords = EN) => {
  const en = isMain(s) ? w.mainStar[s.name].en : w.aux[s.name]?.en
  return `${s.name}${en ? ` (${en})` : ''}`
}

function brightNote(s: StarPlacement, w: ZiweiWords): string {
  if (!s.brightness) return ''
  if (s.brightness === '廟' || s.brightness === '旺') return w.brightNote('strong', w.bright[s.brightness])
  if (s.brightness === '陷' || s.brightness === '不') return w.brightNote('weak', w.bright[s.brightness])
  return ''
}

const mains = (p: ZiweiPalace) => p.stars.filter(isMain)

// ---------- Plain-language helpers ----------

const area = (p: ZiweiPalace, w: ZiweiWords) => w.plainArea[p.name].area
/** The main stars that speak for a palace: its own, or the opposite palace's when it has none. */
const speaking = (c: ZiweiChart, p: ZiweiPalace) => (mains(p).length ? mains(p) : mains(c.palaces[mod(p.pos + 6)]))
const coreOf = (c: ZiweiChart) => speaking(c, c.palaces[c.ming])
const who = (core: StarPlacement[], w: ZiweiWords) => w.who(core.filter(isMain).map((s) => w.plainStar[s.name].like))
/** "drive", or "drive, as well as clear thinking": keeps two gift lists apart. */
const gifts = (core: StarPlacement[], w: ZiweiWords) => w.gifts(core.filter(isMain).map((s) => w.plainStar[s.name].gift))
const strong = (s?: StarPlacement) => s?.brightness === '廟' || s?.brightness === '旺'
const weak = (s?: StarPlacement) => s?.brightness === '陷' || s?.brightness === '不'
/** The main star that speaks for an area: its own, or the one borrowed from across. */
export const speakingMain = (c: ZiweiChart, p: ZiweiPalace): MainStar | null => (speaking(c, p).find(isMain)?.name as MainStar | undefined) ?? null
/** One plain sentence on what this person brings to an area of life. */
export function areaLine(c: ZiweiChart, p: ZiweiPalace, w: ZiweiWords): string {
  const s = speaking(c, p).find(isMain)
  return s ? w.plainIn(s.name, p.name) : w.areaNone
}
/** How strong the main star of a palace makes it, by its brightness. */
const mainScore = (m?: StarPlacement) => (strong(m) ? 1 : weak(m) ? -1 : 0)
/** What a birth-year change adds. */
const huaScore = (s: StarPlacement) => (s.hua === '祿' ? 2 : s.hua === '忌' ? -2 : s.hua ? 1 : 0)
/**
 * A rough score for how easy an area of life is, from the same stars the detailed text lists. An empty
 * palace borrows the main stars opposite. They count for half, since the text says borrowed stars "act
 * more softly"; the half is the app's own rule (J70).
 */
export function areaScore(c: ZiweiChart, p: ZiweiPalace): number {
  let n = 0
  for (const s of p.stars) {
    if (s.kind === 'lucky' || s.kind === 'lu' || s.kind === 'horse') n++
    // A harsh star does harm where it is weak (陷) and behaves where it is at home (廟): 紫微斗數全書, "火星鈴星入廟加吉無刑，陷地刑剋".
    if (s.kind === 'malefic') n -= weak(s) ? 2 : strong(s) ? 0 : 1
    n += huaScore(s)
  }
  if (mains(p).length) return n + mainScore(mains(p)[0])
  const lent = mains(c.palaces[mod(p.pos + 6)])
  return n + (mainScore(lent[0]) + lent.reduce((t, s) => t + huaScore(s), 0)) / 2
}

/** The palace of the birth-year 化忌: the main life lesson, and so the area that asks for most care. */
export const careArea = (c: ZiweiChart): ZiweiPalace => c.palaces.find((p) => p.stars.some((s) => s.hua === '忌'))!
/** A bright main star and two or more helping stars in an area. */
const helped = (p: ZiweiPalace) => mains(p).some(strong) && p.stars.filter((s) => s.kind === 'lucky' || s.kind === 'lu').length >= 2
/** Why an area is under strain, from the harshest star that is there, else from its weak main star. */
function strainOf(p: ZiweiPalace, w: ZiweiWords): string {
  if (p.name === '疾厄') return w.palaces.strainHealth
  const harsh = p.stars.filter((s) => s.kind === 'malefic' && !strong(s))
  const worst = harsh.find(weak) ?? harsh[0]
  return worst ? w.palaces.strain[worst.name] : w.palaces.weakMain
}

function pairKey(ms: MainStar[], w: ZiweiWords): string | undefined {
  if (ms.length !== 2) return undefined
  const order = MAIN_STARS
  const [a, b] = [...ms].sort((x, y) => order.indexOf(x) - order.indexOf(y))
  return w.pair[a + b] ? a + b : w.pair[b + a] ? b + a : undefined
}

/** One short paragraph for a palace. */
export function palaceParagraph(c: ZiweiChart, p: ZiweiPalace, w: ZiweiWords = EN): string {
  const P = w.palaceP
  const parts: string[] = [P.head(palaceLabel(p, w), `${p.stem}${p.branch}`, w.palace[p.name].theme)]
  const ms = mains(p)
  if (ms.length) {
    for (const s of ms) parts.push(P.star(starLabel(s, w), s.brightness, w.mainStar[s.name].in[p.name], brightNote(s, w)))
  } else {
    const opp = c.palaces[mod(p.pos + 6)]
    parts.push(P.borrowed(opp.name, mains(opp).map((s) => P.star(starLabel(s, w), undefined, w.mainStar[s.name].in[p.name], ''))))
  }
  const aux = (s: StarPlacement) => P.auxItem(s.name, w.aux[s.name].en, w.aux[s.name].text)
  const lucky = p.stars.filter((s) => s.kind === 'lucky' || s.kind === 'lu' || s.kind === 'horse')
  if (lucky.length) parts.push(P.helpful(lucky.map(aux)))
  const harsh = p.stars.filter((s) => s.kind === 'malefic')
  if (harsh.length) parts.push(P.testing(harsh.map((s) => `${aux(s)}${strong(s) ? w.harshNote.tame : weak(s) ? w.harshNote.rough : ''}`)))
  for (const s of p.stars.filter((x) => x.hua)) parts.push(P.hua(s.name, s.hua!, w.hua[s.hua!].en, w.palace[p.name].hua[s.hua!]))
  const minor = p.stars.filter((s) => s.kind === 'minor' && NOTABLE_MINOR.has(s.name))
  if (minor.length) parts.push(P.minor(minor.map((s) => P.minorItem(s.name, w.minor[s.name]))))
  if (p.isBody) parts.push(P.body)
  return parts.join(' ')
}

function lifeSection(c: ZiweiChart, w: ZiweiWords): ReadingSection {
  const L = w.life
  const p = c.palaces[c.ming]
  const ms = mains(p)
  const paragraphs: string[] = []
  let core = ms
  if (!ms.length) {
    const opp = c.palaces[mod(c.ming + 6)]
    core = mains(opp)
    paragraphs.push(L.empty({ gz: `${p.stem}${p.branch}`, oppLabel: palaceLabel(opp, w), oppBranch: opp.branch, stars: core.map((s) => starLabel(s, w)) }))
  } else {
    paragraphs.push(L.holds(`${p.stem}${p.branch}`, ms.map((s) => `${starLabel(s, w)}${s.brightness ? ` ${s.brightness}` : ''}`)))
  }
  const pk = pairKey(core.map((s) => s.name), w)
  if (pk) paragraphs.push(w.pair[pk])
  for (const s of core) {
    const t = w.mainStar[s.name]
    paragraphs.push(L.star({ label: starLabel(s, w), gloss: t.gloss, nature: t.nature, strengths: t.strengths, watch: t.watch, note: brightNote(s, w) }))
  }
  const aux = p.stars.filter((s) => s.kind !== 'main' && s.kind !== 'minor')
  if (aux.length) paragraphs.push(L.aux(aux.map((s) => L.auxItem(s.name, w.aux[s.name].en, w.aux[s.name].text))))
  const tri = sanFang(c.ming).slice(1)
  const facing = tri.map((pos) => {
    const q = c.palaces[pos]
    return L.facing(q.name, mains(q).map((s) => s.name))
  })
  paragraphs.push(L.trines(facing))
  paragraphs.push(L.rulers(c.mingZhu, c.shenZhu))

  const cs = core.map((s) => w.plainStar[s.name])
  const first = core[0]
  const plain = [
    L.plain1({ who: who(core, w), nature: cs[0]?.nature, borrowed: !ms.length }),
    L.plain2({ gifts: gifts(core, w), watch: cs[0]?.watch, tone: strong(first) ? 'strong' : weak(first) ? 'weak' : null }),
    [...new Set([cs[0]?.tip ?? '', ...aux.map((s) => w.auxPlain[s.name] ?? (s.kind === 'lucky' ? w.luckyPlain : ''))])].filter(Boolean).slice(0, 3).join(' '),
  ].filter(Boolean)
  return { id: 'life', title: L.title, native: '命宮', paragraphs, plainTitle: L.plainTitle, plain }
}

function huaSection(c: ZiweiChart, w: ZiweiWords): ReadingSection {
  const H = w.sihua
  const placed = HUAS.map((h) => {
    const p = c.palaces.find((x) => x.stars.some((s) => s.hua === h))!
    const s = p.stars.find((x) => x.hua === h)!
    return { h, p, s }
  })
  return {
    id: 'sihua',
    title: H.title,
    native: '生年四化',
    paragraphs: [
      H.intro(c.input.yearStem),
      ...placed.map(({ h, p, s }) => H.line({ hua: h, en: w.hua[h].en, star: s.name, label: palaceLabel(p, w), text: w.palace[p.name].hua[h], general: w.hua[h].text })),
      H.together(placed[0].p.name, placed[3].p.name),
    ],
    plainTitle: H.plainTitle,
    plain: [
      H.plain1(area(placed[0].p, w), w.plainGood(placed[0].p.name)),
      H.plain2(area(placed[1].p, w), area(placed[2].p, w)),
      placed[0].p === placed[3].p ? H.plainBoth(w.plainCare(placed[3].p.name)) : H.plain3(area(placed[3].p, w), w.plainCare(placed[3].p.name)),
    ],
  }
}

const yearsOf = (c: ZiweiChart, a: number, b: number, w: ZiweiWords) => w.years(c.input.lunarYear + a - 1, c.input.lunarYear + b - 1)

function decadeText(c: ZiweiChart, pos: number, w: ZiweiWords): string[] {
  const D = w.decade
  const p = c.palaces[pos]
  const d = p.decade!
  const ms = mains(p)
  const starTone = ms.length ? D.tone(ms.map((s) => `${s.name}${s.brightness ? ` ${s.brightness}` : ''} (${w.mainStar[s.name].gloss})`)) : D.toneEmpty(c.palaces[mod(pos + 6)].name, speaking(c, p).map((s) => s.name))
  const hua = huaOf(c, p.stem)
  const where = (h: HuaPlace) => (h.pos >= 0 ? w.palaceRef(c.palaces[h.pos].name) : D.outside)
  const lu = hua[0]
  const ji = hua[3]
  return [
    D.p1({ start: d.start, end: d.end, years: yearsOf(c, d.start, d.end, w), label: palaceLabel(p, w), gz: `${p.stem}${p.branch}`, period: w.palace[p.name].period, tone: starTone }),
    D.p2({ stem: p.stem, luStar: lu.star, luWhere: where(lu), luText: w.palace[c.palaces[lu.pos].name].hua['祿'], jiStar: ji.star, jiWhere: where(ji), jiText: w.palace[c.palaces[ji.pos].name].hua['忌'] }),
  ]
}

function decadePlain(c: ZiweiChart, pos: number, w: ZiweiWords): string[] {
  const p = c.palaces[pos]
  const d = p.decade!
  const s = speaking(c, p)[0] as StarPlacement & { name: MainStar }
  const hua = huaOf(c, p.stem)
  const lu = hua[0].pos >= 0 ? c.palaces[hua[0].pos] : undefined
  const ji = hua[3].pos >= 0 ? c.palaces[hua[3].pos] : undefined
  const half = halfOf(c, pos)
  const first = c.input.lunarYear + d.start - 1
  const meets = decadeOverlaps(c, p.stem)
  // An area the birth chart already speaks of gets the line that joins the two; the rest as before.
  const told = (q?: ZiweiPalace) => !!q && meets.some((o) => o.pos === q.pos)
  const luOnly = lu && !told(lu) ? area(lu, w) : undefined
  const jiOnly = ji && !told(ji) ? area(ji, w) : undefined
  return [
    [w.decade.plain1({ years: yearsOf(c, d.start, d.end, w), period: w.plainPeriod(p.name), gift: w.plainStar[s.name].gift, lent: !mains(p).length }), half ? w.layer.half.ten(half === 'first', half === 'first' ? first + 4 : first + 5) : ''].filter(Boolean).join(' '),
    [luOnly || jiOnly ? w.decade.plain2(luOnly, jiOnly) : '', ...meets.map((o) => w.layer.meet(o.id, c.palaces[o.pos].name, true))].filter(Boolean).slice(0, 2).join(' '),
  ]
}

/** A chart in three lines, to tell two charts of one birth apart (Borders.tsx). `later` is null when the Body palace is the Life palace. */
export function chartBrief(c: ZiweiChart, today: Date, w: ZiweiWords): { like: string; later: string | null; now: string } {
  const body = c.palaces[c.body]
  const d = periodFor(c, lunarOf(today.getFullYear(), today.getMonth() + 1, today.getDate()).year).decade
  return {
    like: lifeSection(c, w).plain![0],
    later: body.name === '命宮' ? null : w.core.later(area(body, w)),
    now: !d ? '' : d.childhood ? w.decade.childPlain(c.input.lunarYear + c.bureau.n - 1, area(c.palaces[d.pos], w)) : decadePlain(c, d.pos, w)[0],
  }
}

/** The year's word as the card's colour. */
const READING_TONE: Record<'good' | 'mixed' | 'hard', ReadingTone> = { good: 'favourable', mixed: 'mixed', hard: 'challenging' }

/** Where birth, ten years and year meet, in plain sentences, and where the year's luck and snag fall when no line has said it. */
export function meetLines(c: ZiweiChart, per: Period, w: ZiweiWords): string[] {
  const L = w.layer
  const name = (pos: number) => c.palaces[pos].name
  const found = overlaps(c, per)
  const lu = per.yearHua[0].pos
  const ji = per.yearHua[3].pos
  if (lu === ji) return [L.both(name(lu))]
  const said = new Set<number>()
  const out: string[] = []
  // One line for an area. What holds for all ten years is told with the ten years.
  for (const o of found.filter((x) => !x.allTen).slice(0, 3)) {
    if (said.has(o.pos)) continue
    said.add(o.pos)
    out.push(o.id === 'doubleLu' && found.some((x) => x.id === 'jiOnLu' && x.pos === o.pos) ? L.luHeld(name(o.pos)) : L.meet(o.id, name(o.pos)))
  }
  if (!said.has(lu)) out.push(L.lu(name(lu)))
  if (!said.has(ji)) out.push(L.ji(name(ji)))
  return out.slice(0, 3)
}

/** An area's facts in one line, at most two of them. */
export function yearAreaFacts(a: YearArea, w: ZiweiWords): string {
  const L = w.layer
  const [x, y] = a.mark === 'care' || a.mark === 'slow' ? [a.bad, a.good] : [a.good, a.bad]
  const first = x[0] ?? y[0]
  if (!first) return L.quiet
  if (x[0] && y[0]) return L.join(L.fact[x[0]], L.fact[y[0]], y[0] !== 'rest' && y[0] !== 'trip')
  return x[1] ? L.join(L.fact[first], L.fact[x[1]], false) : L.fact[first]
}

function yearSection(c: ZiweiChart, per: Period, id: string, thisYear: boolean, w: ZiweiWords, lang: Lang): ReadingSection {
  const Y = w.year
  const p = c.palaces[per.year]
  const start = Lunar.fromYmd(per.lunarYear, 1, 1).getSolar()
  const end = Lunar.fromYmd(per.lunarYear + 1, 1, 1).getSolar().next(-1)
  const fmt = (s: typeof start) => w.date(s.getDay(), s.getMonth(), s.getYear())
  const gz = `${per.yearStem}${per.yearBranch}`
  const v = judgeYear(c, per)
  const paragraphs = [
    Y.p1({ gz, start: fmt(start), end: fmt(end), age: per.age, label: palaceLabel(p, w), branch: p.branch, period: w.palace[p.name].period, stars: mains(p).map((s) => s.name) }),
    Y.hua(per.yearStem, per.yearHua.map((h) => Y.huaItem(h.hua, h.star, c.palaces[h.pos].name, w.palace[c.palaces[h.pos].name].hua[h.hua]))),
  ]
  if (per.minor !== undefined) paragraphs.push(Y.minor(palaceLabel(c.palaces[per.minor], w), w.palace[c.palaces[per.minor].name].period))
  if (per.decade) paragraphs.push(Y.inDecade(!!per.decade.childhood, c.palaces[per.decade.pos].name))
  paragraphs.push(w.layer.how(v), ...overlaps(c, per).map((o) => w.layer.meetTerm(o.id, palaceLabel(c.palaces[o.pos], w))))
  const plain = [Y.plain1({ start: fmt(start), end: fmt(end), period: w.plainPeriod(p.name), word: w.layer.word[v.word] }), meetLines(c, per, w).join(' ')]
  if (per.minor !== undefined && per.minor !== per.year) plain.push(Y.plainMinor(area(c.palaces[per.minor], w), halfOf(c, per.minor)))
  return { id, title: Y.title(thisYear, gz), native: `流年 ${yearIn(per.lunarYear, lang)}`, paragraphs, tone: READING_TONE[wordTone(v.word)], plainTitle: Y.plainTitle(thisYear), plain }
}

/** Love, work and money in this year's own boxes and in next year's; every area is in the detail. */
function yearAreasSection(c: ZiweiChart, now: Period, next: Period, w: ZiweiWords): ReadingSection {
  const L = w.layer
  const line = (per: Period, n: PalaceName) => {
    const a = yearArea(c, per, n)
    return { lead: L.lead[a.mark], facts: yearAreaFacts(a, w) }
  }
  const terms = (per: Period) => {
    const stars = Object.entries(movingStars(per.yearStem, per.yearBranch))
    const at = (pos: number) => [...stars.filter(([, x]) => x === pos).map(([s]) => s), ...per.yearHua.filter((h) => h.pos === pos).map((h) => `${h.star}化${h.hua}`)]
    return [L.moving(`${per.yearStem}${per.yearBranch}`, stars.map(([s, pos]) => L.movingItem(s, c.palaces[pos].name))), ...yearAreas(c, per).map((a) => L.areaTerm(a.name, c.palaces[a.pos].branch, L.mark[a.mark], at(a.pos)))]
  }
  return { id: 'yearareas', title: L.areasTitle, native: '流年十二宮', paragraphs: [], bullets: [...terms(now), ...terms(next)], plainTitle: L.areasPlainTitle, plain: BIG_THREE.map((n) => L.twoYears(n, line(now, n), line(next, n))) }
}

const BIG_THREE: PalaceName[] = ['夫妻', '官祿', '財帛']
/** The other areas a reader asks about, told in the detail and in each box of the board. */
const REST: PalaceName[] = ['田宅', '父母', '子女', '兄弟', '福德']

export function ziweiReading(c: ZiweiChart, today: Date = new Date(), lang: Lang = 'en'): Reading {
  const w = pick(ZIWEI_WORDS, lang)
  const sections: ReadingSection[] = []
  const ming = c.palaces[c.ming]
  const body = c.palaces[c.body]
  const now = lunarOf(today.getFullYear(), today.getMonth() + 1, today.getDate())
  const core = coreOf(c)
  const firstDecadeYear = c.input.lunarYear + c.bureau.n - 1
  const later = body.name === '命宮' ? w.core.laterSame : w.core.later(area(body, w))
  const i = c.input
  sections.push({
    id: 'core',
    title: w.core.title,
    native: '命盤',
    paragraphs: [
      w.core.p1({
        lunar: c.birth ? w.lunarText({ yearStem: i.yearStem, yearBranch: i.yearBranch, month: i.lunarMonth, day: i.lunarDay, isLeap: i.isLeap }) : undefined,
        hour: i.hourBranch,
        gz: `${ming.stem}${ming.branch}`,
        bodyBranch: body.branch,
        body: body.name,
        bureau: c.bureau.name,
        bureauEn: w.bureau[c.bureau.n],
        ziweiBranch: c.palaces[c.ziwei].branch,
        n: c.bureau.n,
      }),
      w.core.p2,
      ...c.noteFacts.map(w.note),
      w.schoolNote,
    ],
    plainTitle: w.core.plainTitle,
    plain: [w.core.plain1, w.core.plain2(who(core, w), later), w.core.plain3({ year: firstDecadeYear, began: firstDecadeYear <= now.year, notes: c.noteFacts.length > 0 })],
  })
  sections.push(lifeSection(c, w))
  const bodyLine = body.name === '命宮' ? w.body.sameLine : areaLine(c, body, w)
  sections.push({
    id: 'body',
    title: w.body.title,
    native: '身宮',
    paragraphs: [w.bodyTheme[body.name] ?? w.body.themeFallback(body.name), palaceParagraph(c, body, w)],
    plainTitle: w.body.plainTitle,
    plain: [w.body.plain1(w.plainBody[body.name] ?? w.body.plainFallback(area(body, w))), bodyLine],
  })

  // The snag's own palace is the one that needs most care, whatever else is in it, and never a strong one too.
  const care = careArea(c)
  const ranked = c.palaces.filter((p) => p.name !== '命宮' && p !== care).map((p) => ({ p, n: areaScore(c, p) })).sort((a, b) => b.n - a.n)
  const good = ranked.filter((x) => x.n > 0).slice(0, 2).map((x) => x.p)
  const second = ranked.filter((x) => x.n < 0 && !x.p.stars.some((s) => s.hua === '祿')).at(-1)?.p
  sections.push({
    id: 'palaces',
    title: w.palaces.title,
    native: '十二宮',
    paragraphs: PALACE_NAMES.map((n) => palaceParagraph(c, c.palaces.find((p) => p.name === n)!, w)),
    plainTitle: w.palaces.plainTitle,
    plain: [
      good.length ? w.palaces.strong(area(good[0], w), good[1] ? area(good[1], w) : undefined, areaLine(c, good[0], w)) : w.palaces.noStrong,
      [w.palaces.hard(care.name === '命宮' ? w.palaces.self : area(care, w), w.plainCare(care.name), helped(care)), second ? w.palaces.second(area(second, w), strainOf(second, w)) : ''].filter(Boolean).join(' '),
    ],
  })
  const said: Said = new Set()
  sections.push({
    id: 'areas',
    title: w.areas.title,
    native: '三方四正',
    paragraphs: BIG_THREE.map((n) => reachText(c, palaceOf(c, n), w)),
    bullets: REST.map((n) => `${w.plainArea[n].short}: ${areaText(c, palaceOf(c, n), w)}`),
    plainTitle: w.areas.plainTitle,
    plain: BIG_THREE.map((n) => areaText(c, palaceOf(c, n), w, said)),
  })
  sections.push(huaSection(c, w))

  const T = w.patterns
  const pats = findPatterns(c)
  const harsh = sanFang(c.ming).flatMap((pos) => c.palaces[pos].stars.filter((s) => s.kind === 'malefic' || s.hua === '忌').map((s) => (s.hua === '忌' ? `${s.name}化忌` : s.name)))
  const weakened = pats.some((x) => x.good) && harsh.length > 0
  const patLines = [...new Set([...pats.filter((x) => x.good), ...pats.filter((x) => !x.good)].map(w.plainPattern))]
  const patPlain = pats.length
    ? [[T.plainCount(pats.length), ...patLines.slice(0, 2)].join(' '), patLines.slice(2, 5).join(' '), weakened ? T.plainWeakened : patLines.slice(5, 8).join(' ')].filter(Boolean)
    : [T.plainNone]
  sections.push({
    id: 'patterns',
    title: T.title,
    native: '格局',
    paragraphs: pats.length ? [T.intro] : [T.none],
    bullets: pats.map((x) => T.bullet(x.name, w.patternName(x), w.patternText(x))),
    plainTitle: T.plainTitle,
    plain: patPlain,
  })
  if (weakened) sections[sections.length - 1].paragraphs.push(T.weakened(harsh))

  const D = w.decade
  const per = periodFor(c, now.year)
  if (per.decade && !per.decade.childhood) {
    const next = c.palaces.find((x) => x.decade && x.decade.start === per.decade!.end! + 1)
    sections.push({
      id: 'decade',
      title: D.title,
      native: '大限',
      paragraphs: [...decadeText(c, per.decade.pos, w), ...(next ? [D.next, ...decadeText(c, next.pos, w)] : [])],
      plainTitle: D.plainTitle,
      plain: [...decadePlain(c, per.decade.pos, w), ...(next ? [D.plainNext(c.input.lunarYear + next.decade!.start - 1, w.plainPeriod(next.name))] : [])],
    })
  } else if (per.decade?.childhood) {
    sections.push({
      id: 'decade',
      title: D.childTitle,
      native: '童限',
      paragraphs: [D.child(c.bureau.n, c.palaces[per.decade.pos].name)],
      plainTitle: D.childPlainTitle,
      plain: [D.childPlain(firstDecadeYear, area(c.palaces[per.decade.pos], w))],
    })
  }
  sections.push(yearSection(c, per, 'year', true, w, lang))
  const after = periodFor(c, now.year + 1)
  sections.push(yearSection(c, after, 'nextyear', false, w, lang), yearAreasSection(c, per, after, w))

  const A = w.advice
  const lu = c.palaces.find((p) => p.stars.some((s) => s.hua === '祿'))!
  const ji = care
  const cs = core.map((s) => w.plainStar[s.name])
  sections.push({
    id: 'advice',
    title: A.title,
    native: '建議',
    paragraphs: [A.build(core.map((s) => A.buildItem(s.name, w.strengthBrief[s.name]))), A.luck(lu.name, w.palace[lu.name].theme), A.lesson(ji.name, w.palace[ji.name].theme, w.layer.careDo[ji.name]), A.note],
    plainTitle: A.plainTitle,
    plain: [A.plain1(gifts(core, w)), lu === ji ? A.plainBoth(area(lu, w), w.layer.careDo[ji.name]) : A.plain2(area(lu, w), area(ji, w), w.layer.careDo[ji.name]), A.plain3(cs[0]?.tip)],
  })

  const borrowed = !mains(ming).length
  const headline = w.headline({ branch: ming.branch, stars: core.map((s) => s.name).join(' '), borrowed, bureau: c.bureau.name, body: body.name })
  const plainHeadline = w.plainHeadline({ borrowed, who: who(core, w), body: body.name })
  return { system: 'ziwei', headline, plainHeadline, sections }
}

/** How the three layers of a year meet, for the copied chart data. */
function layerNote(c: ZiweiChart, per: Period): string {
  const v = judgeYear(c, per)
  const meets = overlaps(c, per).map((o) => `${{ doubleLu: 'ten-year 化祿 and year 化祿 together', doubleJi: 'ten-year 化忌 and year 化忌 together', jiOnLu: 'later 化忌 on or opposite an earlier 化祿', jiOnJi: 'later 化忌 on the birth 化忌' }[o.id]} in ${c.palaces[o.pos].name}`)
  return `birth ${v.birth}, ten years ${v.ten ?? 'not started'}, year ${v.year}${kindTerm(v.term) ? ` (${v.term})` : ''}${meets.length ? `; ${meets.join('; ')}` : ''}`
}

export function ziweiText(c: ZiweiChart, name?: string, today: Date = new Date()): string {
  const lines = [`Zi Wei Dou Shu (紫微斗數) chart${name ? ` for ${name}` : ''}, 三合 school`]
  if (c.birth) lines.push(`Birth: ${c.birth.solar} ${c.birth.clock}; lunar ${c.birth.lunarText}; hour ${c.input.hourBranch}; ${c.input.gender}`)
  lines.push(`命宮 Life palace: ${c.palaces[c.ming].stem}${c.palaces[c.ming].branch}; 身宮 Body palace: ${c.palaces[c.body].branch} (${c.palaces[c.body].name}); 五行局: ${c.bureau.name}; 命主 ${c.mingZhu}; 身主 ${c.shenZhu}`)
  lines.push(`Birth 四化 (stem ${c.input.yearStem}): ${huaOf(c, c.input.yearStem).map((h) => `${h.star}化${h.hua} in ${c.palaces[h.pos].name}`).join(', ')}`)
  for (const n of PALACE_NAMES) {
    const p = c.palaces.find((x) => x.name === n)!
    const stars = p.stars.map((s) => `${s.name}${s.brightness ?? ''}${s.hua ? `化${s.hua}` : ''}`).join(' ')
    lines.push(`${p.name} ${p.stem}${p.branch}${p.isBody ? ' (身宮)' : ''}${p.decade ? ` 大限 ${p.decade.start}-${p.decade.end}` : ''}${p.changsheng ? ` ${p.changsheng}` : ''}: ${stars}`)
  }
  const pats = findPatterns(c)
  if (pats.length) lines.push(`Patterns 格局: ${pats.map((x) => x.name).join(', ')}`)
  const now = lunarOf(today.getFullYear(), today.getMonth() + 1, today.getDate())
  for (const y of [now.year, now.year + 1]) {
    const per = periodFor(c, y)
    lines.push(
      `Lunar year ${y} ${per.yearStem}${per.yearBranch} (nominal age ${per.age}): 流年 palace ${c.palaces[per.year].name} (${c.palaces[per.year].branch})${per.decade ? `; 大限 in ${c.palaces[per.decade.pos].name}` : ''}${per.minor !== undefined ? `; 小限 in ${c.palaces[per.minor].name}` : ''}; 流年四化 ${per.yearHua.map((h) => `${h.star}化${h.hua}→${c.palaces[h.pos].name}`).join(', ')}; ${layerNote(c, per)}`,
    )
  }
  return lines.join('\n')
}
