// Hindu astrology on the Year ahead page: each month's dasha and sub-period (antardasha), and the
// dates in the window when a new dasha or sub-period begins. Over it goes gochar, where Jupiter and
// Saturn stand counted from the birth Moon, with Sade Sati and Saturn's other testing stretches and
// Jupiter's moves as dates of their own (ROADMAP J36). yearAhead.ts reads these through the
// registry (ARTS.vedic.yearAhead).
import type { ChartResult } from '../../chart/engine/chart.ts'
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import { safeOr } from '../../core/text/index.ts'
import type { Tone } from '../../core/tone/index.ts'
import { ymdOf } from '../../yearahead/dates.ts'
import type { ArtMonth, YaEvent } from '../../yearahead/types.ts'
import type { YaWords } from '../../yearahead/words.types.ts'
import type { JupiterSay } from './yearAheadWords.ts'
import { strength as grahaStrength, vedicFromChart } from './reading.ts'
import { currentDasha, siderealLon, type Graha, type VedicChart } from './vedic.ts'
import { saturnPhases } from './yogas.ts'
import type { SaturnPhase } from './yogas.types.ts'
import { bisect } from '../western/westernDays.ts'
import type { DayTopic } from '../../core/agree/types.ts'

/**
 * What each planet rules in a dasha (its karakatva, as the classical texts give it), as topics:
 * the Sun work and health, the Moon home and health, Mars work and home (land), Mercury study and
 * work (trade), Jupiter money, study and home (children), Venus love, money and home (comforts),
 * Saturn work and health, Rahu travel and work, Ketu health and study.
 */
const KARAKA: Record<Graha, DayTopic[]> = {
  Sun: ['work', 'health'],
  Moon: ['home', 'health'],
  Mars: ['work', 'home'],
  Mercury: ['study', 'work'],
  Jupiter: ['money', 'study', 'home'],
  Venus: ['love', 'money', 'home'],
  Saturn: ['work', 'health'],
  Rahu: ['travel', 'work'],
  Ketu: ['health', 'study'],
}
const LEVEL = { strong: 1, mixed: 0, weak: -1 } as const

/** The month's topics: the sub-period lord's topics count ±2 by its strength, the dasha lord's ±1; other topics have no view. */
export function vedicMonthTopics(maha: Graha, ms: keyof typeof LEVEL, antar: Graha, as: keyof typeof LEVEL): Partial<Record<DayTopic, number>> {
  const out: Partial<Record<DayTopic, number>> = {}
  for (const t of KARAKA[antar]) out[t] = 2 * LEVEL[as]
  for (const t of KARAKA[maha]) out[t] = Math.max(-2, Math.min(2, (out[t] ?? 0) + LEVEL[ms]))
  return out
}

// ---------- Gochar: Jupiter and Saturn from the Moon ----------

/** The houses from the Moon where each is held to help, and where to test (jagannathhora.com/gochara; dekhopanchang.com/en/learn/gochar). */
const GOCHAR = {
  Jupiter: { good: [2, 5, 7, 9, 11], hard: [3, 6, 8, 12] },
  Saturn: { good: [3, 6, 11], hard: [12, 1, 2, 4, 5, 8] },
} as const
const signAt = (g: 'Jupiter' | 'Saturn', t: number) => Math.floor(siderealLon(g, t) / 30)
const fromMoon = (c: VedicChart, sign: number) => ((sign - c.grahas[1].sign + 12) % 12) + 1

/** Whether Jupiter in this house helps, tests, or does neither (the 1st, 4th and 10th). */
const jupiterSay = (h: number): JupiterSay => ((GOCHAR.Jupiter.good as readonly number[]).includes(h) ? 'helps' : (GOCHAR.Jupiter.hard as readonly number[]).includes(h) ? 'tests' : 'even')

export interface Gochar {
  jupiter: number
  saturn: number
  /** +1 when both planets help, −1 when both test, 0 when they differ or one has no say. */
  shift: -1 | 0 | 1
}
export function gochar(c: VedicChart, t: number): Gochar {
  const jupiter = fromMoon(c, signAt('Jupiter', t))
  const saturn = fromMoon(c, signAt('Saturn', t))
  const of = (g: 'Jupiter' | 'Saturn', h: number) => ((GOCHAR[g].good as readonly number[]).includes(h) ? 1 : (GOCHAR[g].hard as readonly number[]).includes(h) ? -1 : 0)
  const sum = of('Jupiter', jupiter) + of('Saturn', saturn)
  return { jupiter, saturn, shift: sum >= 2 ? 1 : sum <= -2 ? -1 : 0 }
}

/** Saturn's testing stretches near a time, worked out once per chart and window. */
const phaseStore = new WeakMap<VedicChart, Map<number, SaturnPhase[]>>()
function phasesFor(c: VedicChart, from: number): SaturnPhase[] {
  let m = phaseStore.get(c)
  if (!m) phaseStore.set(c, (m = new Map()))
  let v = m.get(from)
  const Y = 31_556_952_000
  if (!v) m.set(from, (v = saturnPhases(c.grahas[1].sign, from - 9 * Y, from + 10 * Y)))
  return v
}

const LEVEL_TONE = (n: number): Tone => (n >= 1 ? 'good' : n <= -1 ? 'hard' : 'mixed')
const TONE_LEVEL = { good: 1, mixed: 0, hard: -1, neutral: 0 } as const
const clamp2 = (n: number) => Math.max(-2, Math.min(2, n))

/** The dates Saturn's testing stretches start, move on and end, and the days Jupiter changes sign. */
function gocharEvents(c: VedicChart, from: number, to: number, w: YaWords): YaEvent[] {
  const out: YaEvent[] = []
  const inside = (t: number) => t >= from && t < to
  for (const ph of phasesFor(c, from)) {
    if (ph.kind === 'sade-sati')
      ph.parts.forEach((x, i) => {
        if (inside(x.start)) out.push({ art: 'vedic', date: ymdOf(x.start), tone: 'hard', title: w.vedic.sadeTitle(x.house as 12 | 1 | 2), text: w.vedic.sadeText(x.house as 12 | 1 | 2, ymdOf(ph.parts[i + 1]?.start ?? ph.end)), term: w.vedic.sadeTerm(x.house, ymdOf(ph.end)) })
      })
    else if (inside(ph.start)) out.push({ art: 'vedic', date: ymdOf(ph.start), tone: 'hard', title: w.vedic.testTitle(ph.kind), text: w.vedic.testText(ph.kind, ymdOf(ph.end)), term: w.vedic.testTerm(ph.kind) })
    if (inside(ph.end)) out.push({ art: 'vedic', date: ymdOf(ph.end), tone: 'good', title: w.vedic.testEndTitle, text: w.vedic.testEndText, term: w.vedic.testEndTerm(ph.kind) })
  }
  const step = 5 * 86_400_000
  for (let t = from; t < to; t += step) {
    if (signAt('Jupiter', t) === signAt('Jupiter', t + step)) continue
    const at = bisect(t, t + step, (x) => signAt('Jupiter', x))
    if (!inside(at)) continue
    const house = fromMoon(c, signAt('Jupiter', at + 3_600_000))
    const say = jupiterSay(house)
    out.push({ art: 'vedic', date: ymdOf(at), tone: say === 'helps' ? 'good' : say === 'tests' ? 'mixed' : 'neutral', title: w.vedic.jupiterTitle(house, say), text: w.vedic.jupiterText(house, say), term: w.vedic.jupiterTerm(house) })
  }
  return out
}

const STRENGTH_TONE = { strong: 'good', mixed: 'mixed', weak: 'hard' } as const

function vedicMonth(c: VedicChart, t: number, w: YaWords): ArtMonth | null {
  const d = currentDasha(c, t)
  if (!d) return null
  const ms = grahaStrength(c, d.maha.lord)
  const as = grahaStrength(c, d.antar.lord)
  const g = gochar(c, t)
  const test = phasesFor(c, t - (t % (400 * 86_400_000))).find((x) => t >= x.start && t < x.end)
  const base: Tone = as === ms ? STRENGTH_TONE[as] : as === 'weak' || ms === 'weak' ? (as === 'strong' || ms === 'strong' ? 'mixed' : 'hard') : 'good'
  return {
    art: 'vedic',
    // The dasha leads; the planets in the sky move it one step, and only when both say the same.
    tone: g.shift ? LEVEL_TONE(TONE_LEVEL[base] + g.shift) : base,
    title: w.vedic.monthTitle(d.maha.lord, d.antar.lord),
    text: [w.vedic.monthText({ antar: d.antar.lord, until: ymdOf(d.antar.end), as }), w.vedic.gocharText({ jupiter: g.jupiter, jupiterGood: jupiterSay(g.jupiter) === 'helps', saturnGood: (GOCHAR.Saturn.good as readonly number[]).includes(g.saturn), test: test?.kind ?? null })].filter(Boolean).join(' '),
    term: `${w.vedic.monthTerm(d.maha.lord, d.antar.lord)}${w.vedic.gocharTerm(g.jupiter, g.saturn)}`,
    topics: Object.fromEntries(Object.entries(vedicMonthTopics(d.maha.lord, ms, d.antar.lord, as)).map(([k, v]) => [k, clamp2(v! + g.shift)])),
  }
}

function vedicEvents(c: VedicChart, from: number, to: number, w: YaWords): YaEvent[] {
  const out: YaEvent[] = []
  for (const maha of c.dasha.mahas) {
    if (maha.start >= from && maha.start < to)
      out.push({ art: 'vedic', date: ymdOf(maha.start), tone: STRENGTH_TONE[grahaStrength(c, maha.lord)], title: w.vedic.mahaTitle(maha.lord), text: w.vedic.mahaText(maha.lord, Math.round((maha.end - maha.start) / 31_556_952_000)), term: w.vedic.mahaTerm(maha.lord) })
    for (const a of maha.antars)
      if (a.start >= from && a.start < to && a.start !== maha.start)
        out.push({ art: 'vedic', date: ymdOf(a.start), tone: STRENGTH_TONE[grahaStrength(c, a.lord)], title: w.vedic.antarTitle(a.lord), text: w.vedic.antarText(a.lord, Math.max(1, Math.round((a.end - a.start) / 2_629_746_000)), grahaStrength(c, a.lord)), term: w.vedic.antarTerm(maha.lord, a.lord) })
  }
  return out
}

/** The person's Vedic chart, worked out once per chart for all the months (null if it cannot be). */
const charts = new WeakMap<ChartResult, VedicChart | null>()
function chartOf(p: GdPerson): VedicChart | null {
  if (!charts.has(p.chart)) charts.set(p.chart, safeOr(() => vedicFromChart(p.chart), null))
  return charts.get(p.chart)!
}

/** The month's word: the dasha and sub-period running at mid-month. */
export function yearMonth(p: GdPerson, { mid }: { mid: number }, w: YaWords): ArtMonth | null {
  const c = chartOf(p)
  return c ? vedicMonth(c, mid, w) : null
}

/** The dates in the window when a dasha or a sub-period begins. */
export function yearEvents(p: GdPerson, from: number, to: number, w: YaWords): YaEvent[] {
  const c = chartOf(p)
  return c ? [...vedicEvents(c, from, to, w), ...gocharEvents(c, from, to, w)] : []
}
