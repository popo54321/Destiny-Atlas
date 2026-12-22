// What the main results (together.ts) and the readings by subject (subjects.ts) are worked out from:
// one person's charts, each made once and only when an art asks for it. Kept apart from both so the
// arts' own files (src/arts/<id>/together.ts and subjects.ts) can use it without an import loop.
// An art added later keeps its own chart here with `once`, under its id.
import type { ChartResult } from '../chart/engine/chart.ts'
import { pick, type Lang } from '../i18n/lang.ts'
import { baziReading } from '../arts/bazi/reading.ts'
import { stretchNow } from '../arts/bazi/luckNow.ts'
import { assessPillar } from '../arts/bazi/flow.ts'
import { kuaProfile } from '../arts/flyingstars/flyingstars.ts'
import { loadHomes } from '../arts/flyingstars/home.ts'
import { nineStarChart, solarYearMonth } from '../arts/ninestar/ninestar.ts'
import type { NameEntry } from '../arts/numerology/names.ts'
import { numerologyChart } from '../arts/numerology/reading.ts'
import { sajuChart } from '../arts/saju/chart.ts'
import { thaiChart } from '../arts/thai/thai.ts'
import { vedicExtras, vedicFromChart } from '../arts/vedic/reading.ts'
import { westernFromChart } from '../arts/western/western.ts'
import { lunarOf, ziweiChart } from '../arts/ziwei/chart.ts'
import { periodFor } from '../arts/ziwei/flow.ts'
import type { Reading } from '../reading/types.ts'
import { TOGETHER_WORDS, type TogetherWords } from './togetherWords.ts'

export interface TogetherOptions {
  today?: Date
  personId?: string
  /** Numerology names for this person, as the numerology page keeps them. */
  names?: NameEntry
}

export interface Fact {
  label: string
  value: string
}

export type NoteKind = 'agree' | 'differ' | 'note'

/** A point where a culture's arts agree or differ. */
export interface TogetherNote {
  kind: NoteKind
  title: string
  text: string
}

/** One art's main results: its headline in everyday words, and its facts. */
export interface ArtResult {
  headline: string
  facts: Fact[]
}

/** Everything an art's summary might need, built once and only when asked for. */
export class Context {
  private cache = new Map<string, unknown>()
  readonly base: ChartResult
  readonly today: Date
  readonly opts: TogetherOptions
  readonly lang: Lang
  readonly w: TogetherWords
  constructor(base: ChartResult, today: Date, opts: TogetherOptions, lang: Lang) {
    this.base = base
    this.today = today
    this.opts = opts
    this.lang = lang
    this.w = pick(TOGETHER_WORDS, lang)
  }
  /** Works a thing out the first time it is asked for, and keeps it. */
  once<T>(key: string, make: () => T): T {
    if (!this.cache.has(key)) this.cache.set(key, make())
    return this.cache.get(key) as T
  }
  bazi = () => this.once('bazi', () => baziReading(this.base, undefined, this.lang))
  strength = () => this.base.analysis.strength
  luckNow = () =>
    this.once('luck', () => {
      const l = this.base.luck && stretchNow(this.base.luck, this.today)
      if (!l) return null
      const simple = this.base.pillars.map((p) => ({ key: p.key, stem: p.stem, branch: p.branch }))
      return { l, a: assessPillar(l.stem, l.branch, simple, this.strength()) }
    })
  ziwei = () => this.once('ziwei', () => ziweiChart(this.base))
  ziweiNow = () =>
    this.once('ziweiNow', () => {
      const c = this.ziwei()
      if (!c) return null
      const t = this.today
      return periodFor(c, lunarOf(t.getFullYear(), t.getMonth() + 1, t.getDate()).year)
    })
  kua = () => this.once('kua', () => kuaProfile(solarYearMonth(this.base.utcMillis).year, this.base.input.gender === 'female' ? 'female' : 'male'))
  homes = () => this.once('homes', () => (this.opts.personId ? loadHomes(this.opts.personId) : []))
  nineStar = () => this.once('ns', () => nineStarChart(this.base))
  saju = () => this.once('saju', () => sajuChart(this.base))
  thai = () => this.once('thai', () => thaiChart(this.base, this.today))
  vedic = () => this.once('vedic', () => vedicFromChart(this.base))
  vedicEx = () => this.once('vedicEx', () => vedicExtras(this.vedic(), this.today))
  western = () =>
    this.once('western', () => westernFromChart(this.base))
  numerology = () => this.once('num', () => numerologyChart(this.base, this.opts.names ?? {}, this.today))
}

/** The everyday headline, which every reader can follow; the art's own terms stay in its reading. */
export const plainFirst = (r: Reading): string => r.plainHeadline || r.headline
