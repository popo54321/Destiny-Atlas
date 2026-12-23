// "Read together": the headline results of each art in a group side by side, and
// the points where they agree or differ. Everything comes from the arts' own
// calculation and reading modules; nothing here recomputes a chart. Each art's own results are in its
// folder (src/arts/<id>/together.ts); the points where a culture's arts meet are here.
import type { Point, Sign } from '../astro/ephemeris.ts'
import type { ChartResult } from '../chart/engine/chart.ts'
import type { Lang } from '../i18n/lang.ts'
import { stretchNow } from '../arts/bazi/luckNow.ts'
import type { Element } from '../core/ganzhi/index.ts'
import { BAD_MANSIONS, GOOD_MANSIONS, type Palace } from '../arts/flyingstars/flyingstars.ts'
import type { GroupId } from './groups.ts'
import { STARS, boardsAt, yearPeriod } from '../arts/ninestar/ninestar.ts'
import { gzKo } from '../arts/saju/korean.ts'
import { systemText } from './systems.ts'
import { cheiroPlanet, type DirEl, type WesternLink } from './togetherWords.ts'
import { MAIN_STAR_TEXT } from '../arts/ziwei/texts.ts'
import { zwMains } from '../arts/ziwei/together.ts'
import { ART_ANSWERS } from '../arts/answers.ts'
import { Context, type Fact, type TogetherNote, type TogetherOptions } from './context.ts'
import type { ArtId } from '../arts/types.ts'

export type { NoteKind } from './context.ts'

interface ArtSummary {
  id: ArtId
  name: string
  native: string
  headline: string
  facts: Fact[]
}

export interface Together {
  arts: ArtSummary[]
  notes: TogetherNote[]
}

const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

// ---------- Elements and directions (shared by the Chinese arts) ----------

/** The classical directions of each element (Later Heaven trigrams; Earth also holds the centre). */
export const ELEMENT_PALACES: Record<Element, Palace[]> = {
  Wood: ['E', 'SE'],
  Fire: ['S'],
  Earth: ['SW', 'NE'],
  Metal: ['W', 'NW'],
  Water: ['N'],
}

// ---------- Where the arts in a group meet ----------

function chineseNotes(x: Context): TogetherNote[] {
  const out: TogetherNote[] = []
  const w = x.w.notes
  const s = x.strength()
  const k = x.kua()
  if (k) {
    const good = new Set(GOOD_MANSIONS.map((m) => k.dirs[m]))
    const bad = new Set(BAD_MANSIONS.map((m) => k.dirs[m]))
    const useDirs: DirEl[] = s.favourable.flatMap((e) => ELEMENT_PALACES[e].map((p) => ({ e, p })))
    const meet = useDirs.filter((d) => good.has(d.p))
    const clash = useDirs.filter((d) => bad.has(d.p))
    if (meet.length && !clash.length) {
      out.push({ kind: 'agree', title: w.dirAgreeTitle, text: w.dirAgree({ fav: s.favourable, meet, kua: k.kua }) })
    } else if (meet.length) {
      out.push({ kind: 'note', title: w.dirPartlyTitle, text: w.dirPartly({ meet, clash, kua: k.kua }) })
    } else if (clash.length) {
      out.push({ kind: 'differ', title: w.dirDifferTitle, text: w.dirDiffer({ fav: s.favourable, clash, kua: k.kua, good: GOOD_MANSIONS.map((m) => k.dirs[m]) }) })
    }
    const fav = new Set(s.favourable)
    const guaEl = capital(STARS[k.kua].element) as Element
    const state = fav.has(guaEl) ? 'useful' : s.unfavourable.includes(guaEl) ? 'unhelpful' : 'neutral'
    out.push({
      kind: state === 'useful' ? 'agree' : state === 'unhelpful' ? 'differ' : 'note',
      title: w.trigramTitle,
      text: w.trigram({ kua: k.kua, el: guaEl, state }),
    })
  }
  const c = x.ziwei()
  if (c) {
    const m = zwMains(c, c.ming)
    // The element rule reads the English table, whatever the language.
    const els = m.stars.map((st) => ({ st, el: MAIN_STAR_TEXT[st].element.split(' and ') as Element[] }))
    const good = els.filter((e) => e.el.some((y) => s.favourable.includes(y)))
    const bad = els.filter((e) => e.el.some((y) => s.unfavourable.includes(y)))
    if (els.length) {
      out.push({
        kind: good.length && !bad.length ? 'agree' : bad.length && !good.length ? 'differ' : 'note',
        title: w.lifeStarsTitle,
        text: w.lifeStars({ borrowed: m.borrowed, all: m.stars, good: good.map((e) => e.st), bad: bad.map((e) => e.st) }),
      })
    }
    const luck = x.luckNow()
    const now = x.ziweiNow()
    if (luck && now?.decade) {
      const p = c.palaces[now.decade.pos]
      const huaJi = now.yearHua.find((h) => h.hua === '忌')
      out.push({
        kind: 'note',
        title: w.stageTitle,
        text: w.stage({
          gz: `${luck.l.stem}${luck.l.branch}`,
          start: luck.l.startYear,
          end: luck.l.endYear + 1,
          verdict: luck.a.verdict,
          palace: p.name,
          m: zwMains(c, p.pos),
          ji: huaJi && huaJi.pos >= 0 ? c.palaces[huaJi.pos].name : null,
        }),
      })
    }
  }
  return out
}

function japaneseNotes(x: Context): TogetherNote[] {
  const out: TogetherNote[] = []
  const w = x.w.notes
  const c = x.nineStar()
  const h = STARS[c.honmei]
  const dm = x.base.dayMaster.element
  const nsEl = capital(h.element) as Element
  out.push({
    kind: nsEl === dm ? 'agree' : 'note',
    title: w.elementTitle,
    text: w.element({ ja: h.ja, nsEl, stem: x.base.dayMaster.stem, dm }),
  })
  const k = x.kua()
  if (k) {
    const yp = yearPeriod(c, boardsAt(x.today.getTime()).year)
    const nsGood = yp.dirs.filter((d) => d.status === 'best' || d.status === 'good').map((d) => d.palace as Palace)
    const guaGood = GOOD_MANSIONS.map((m) => k.dirs[m])
    const both = nsGood.filter((p) => guaGood.includes(p))
    out.push({ kind: both.length ? 'agree' : 'note', title: w.nsDirsTitle(yp.solarYear), text: w.nsDirs({ both, kua: k.kua }) })
  }
  return out
}

function koreanNotes(x: Context): TogetherNote[] {
  const w = x.w.notes
  const c = x.saju()
  const s = x.strength()
  const y = c.yongsin.yongsin
  const agree = s.favourable.includes(y)
  const out: TogetherNote[] = [
    { kind: agree ? 'agree' : 'differ', title: w.sajuTitle, text: w.saju({ yongsin: y, method: c.yongsin.method, fav: s.favourable, agree }) },
  ]
  const cur = c.daeun && stretchNow(c.daeun, x.today)
  const luck = x.luckNow()
  if (cur && luck) {
    out.push({
      kind: cur.verdict === luck.a.verdict ? 'agree' : 'note',
      title: w.sajuLuckTitle,
      text: w.sajuLuck({ gzKo: gzKo(cur.stem, cur.branch), verdictKo: cur.verdict, gz: `${luck.l.stem}${luck.l.branch}`, verdict: luck.a.verdict }),
    })
  }
  return out
}

/** Thai and Indian astrology are cousins: compare their rising and Moon signs. */
function siderealNotes(x: Context, from: 'thai' | 'vedic'): TogetherNote[] {
  const w = x.w.notes
  const t = x.thai()
  const v = x.vedic()
  const out: TogetherNote[] = []
  if (!t) return out
  if (t.lagna && v.lagnaKnown) {
    out.push({ kind: t.lagna.sign === v.lagna.sign ? 'agree' : 'differ', title: w.risingTitle, text: w.rising({ thai: t.lagna.sign, vedic: v.lagna.sign, from }) })
  }
  const tm = t.planets.find((p) => p.key === 'moon')
  const vm = v.grahas.find((g) => g.key === 'Moon')
  if (tm && vm) {
    out.push({ kind: tm.sign === vm.sign ? 'agree' : 'differ', title: w.moonTitle, text: w.moon({ thai: tm.sign, vedic: vm.sign }) })
  }
  return out
}

const RULERS: Record<Sign, Point> = { Aries: 'Mars', Taurus: 'Venus', Gemini: 'Mercury', Cancer: 'Moon', Leo: 'Sun', Virgo: 'Mercury', Libra: 'Venus', Scorpio: 'Mars', Sagittarius: 'Jupiter', Capricorn: 'Saturn', Aquarius: 'Saturn', Pisces: 'Jupiter' }

function westernNotes(x: Context): TogetherNote[] {
  const w = x.w.notes
  const wc = x.western()
  const n = x.numerology()
  const out: TogetherNote[] = []
  const sun = wc.planets.find((p) => p.key === 'Sun')!
  const sunRuler = RULERS[sun.sign]
  const toSingle = (v: number) => (v > 9 ? ((v - 1) % 9) + 1 : v)
  const lp = toSingle(n.date.lifePath.value)
  const pairs: ['lifePath' | 'cheiro', number][] = [['lifePath', lp]]
  if (n.chaldean.birth.birthNumber !== lp) pairs.push(['cheiro', n.chaldean.birth.birthNumber])
  for (const [what, single] of pairs) {
    const planet = cheiroPlanet(single)
    const row = wc.planets.find((p) => p.key === planet)
    if (!row) continue
    const links: WesternLink[] = []
    if (planet === sunRuler) links.push({ kind: 'sun', sign: sun.sign })
    if (wc.chartRuler === planet) links.push({ kind: 'ruler' })
    if (row.dignity === 'domicile' || row.dignity === 'exaltation') links.push({ kind: 'strong', sign: row.sign, own: row.dignity === 'domicile' })
    out.push({
      kind: links.length ? 'agree' : 'note',
      title: w.westernTitle({ what, single, planet }),
      text: w.western({ single, planet, sign: row.sign, house: row.house, dignity: row.dignity, links }),
    })
  }
  return out
}

/** Where each culture's arts meet. A culture added later brings its own, with its art (ArtAnswers.togetherNotes). */
const NOTES: Partial<Record<GroupId, (x: Context) => TogetherNote[]>> = {
  chinese: chineseNotes,
  japanese: japaneseNotes,
  korean: koreanNotes,
  thai: (x) => siderealNotes(x, 'thai'),
  indian: (x) => siderealNotes(x, 'vedic'),
  western: westernNotes,
}

const notesFor = (g: GroupId, arts: readonly ArtId[], x: Context): TogetherNote[] => NOTES[g]?.(x) ?? arts.flatMap((id) => ART_ANSWERS[id]?.togetherNotes?.(x) ?? [])

/** Summaries of every art in a group and the points where they meet, in the reader's language. A failing art is skipped, not fatal. */
export function readTogether(group: GroupId, arts: ArtId[], base: ChartResult, opts: TogetherOptions = {}, lang: Lang = 'en'): Together {
  const x = new Context(base, opts.today ?? new Date(), opts, lang)
  const out: ArtSummary[] = []
  for (const id of arts) {
    const info = systemText(id, lang)
    const native = info.native.split(' · ')[0]
    const read = ART_ANSWERS[id]?.together
    if (!read) continue // an art with no results for the card: its full reading is still below it
    try {
      const s = read(x)
      out.push({ id, name: info.name, native, headline: s.headline, facts: s.facts.map((f) => ({ label: f.label, value: capital(f.value) })) })
    } catch (e) {
      out.push({ id, name: info.name, native, headline: x.w.couldNot((e as Error).message), facts: [] })
    }
  }
  let notes: TogetherNote[] = []
  try {
    notes = notesFor(group, arts, x)
  } catch {
    notes = []
  }
  return { arts: out, notes }
}
