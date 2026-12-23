// The arts' day verdicts, read topic by topic and combined by tradition (core/agree).
// Each art reads a topic as it reads that topic's purpose (ArtModule.topics, src/arts/<id>/topics.ts):
// its grade becomes a score (Excellent +2, Good +1, Fair 0, Avoid −1, a ban −2 with a firm don't).
// With a purpose chosen, the purpose's own row is every art read for that purpose, and the
// purpose's topics are not read again; the other topics are read by their own purposes.
import { safeOr } from '../../core/text/index.ts'
import { ARTS, ART_BASE } from '../../arts/registry.ts'
import type { ArtId } from '../../arts/ids.ts'
import { allAgree, combineRow, DAY_TOPICS, hasPurpose, overall, purposeBoost, purposeTopics, type ArtScore, type DayTopic, type Overall, type RowResult, type TraditionId, WEIGHT } from '../../core/agree/index.ts'
import { addDays, isoOf, weekdayOf } from '../../core/time/index.ts'
import { purposeById, type Purpose } from '../purposes.ts'
import type { GdPerson } from './person.ts'
import { getYears } from '../../i18n/years.ts'
import { getThaiRegion } from '../../shared/thaiRegion/thaiRegion.ts'
import type { ArtDay, DayCtx, Grade } from './types.ts'

/** An art's grade on the −2 to +2 scale. A ban is −2 and a firm don't. */
const GRADE_SCORE: Record<Grade, number> = { Excellent: 2, Good: 1, Fair: 0, Avoid: -1 }

const isBanned = (a: ArtDay) => a.score <= -99 || !!a.bans?.length

/** How much an art counts: half for a one-mood art, half when it leans on an unknown birth hour. */
export function artWeight(art: ArtId, person: GdPerson | null): { weight: number; half?: 'mood' | 'hour' } {
  const t = ARTS[art].topics
  if (t?.day === 'mood') return { weight: WEIGHT.half, half: 'mood' }
  if (t?.hour && person && !person.timeKnown) return { weight: WEIGHT.half, half: 'hour' }
  return { weight: 1 }
}

/** One art's verdict as a topic score. */
export function scoreOf(a: ArtDay, person: GdPerson | null): ArtScore {
  const { voice } = ARTS[a.art].topics ?? {}
  const same = { art: a.art, tradition: ART_BASE[a.art].tradition, ...artWeight(a.art, person), ...(voice ? { voice } : {}) }
  if (a.noView) return { ...same, score: null }
  const banned = isBanned(a)
  const score = banned ? -2 : GRADE_SCORE[a.grade]
  const why = score > 0 ? a.reasons[0] : score < 0 ? (a.bans?.[0] ?? a.warnings[0]) : undefined
  return {
    ...same,
    score,
    ...(a.word ? { word: a.word } : {}),
    ...(banned ? { firm: a.bans?.length ? a.bans : a.warnings.slice(0, 1) } : {}),
    ...(why ? { why } : {}),
  }
}

/** The arts' scores for one matter. A rule two of them share counts once, for the art that had it first (ArtDay.sharedWith). */
const scoresOf = (arts: readonly ArtDay[], person: GdPerson | null): ArtScore[] =>
  arts.map((a) => scoreOf(a.sharedWith && arts.some((x) => x.art === a.sharedWith) ? { ...a, noView: true } : a, person))

/** One art speaks: the only one read, or the only one with a view. Its own answer then stands, so adding an art that has no rule for a matter changes nothing (Java and Bali). */
const speaksAlone = (scores: readonly ArtScore[]): boolean => scores.length === 1 || scores.filter((x) => x.score !== null).length === 1

/** What the combine needs beyond the day: the user's own tradition. */
export interface AgreeOptions {
  own?: TraditionId | null
}

/** A day read topic by topic. */
export interface DayAgree {
  /** The purpose chosen, or null for "Any important matter" (no purpose). */
  purpose: Purpose | null
  /** With a purpose: every art read for it, as one row. */
  purposeRow: RowResult | null
  /** The topics the purpose rests on (none with no purpose). */
  purposeTopics: DayTopic[]
  /** The other topics (all seven with no purpose); filled by withTopics when not asked for at once. */
  topics: Partial<Record<DayTopic, RowResult>>
  /** With no purpose: the topics grouped and the overall result. */
  overall: Overall<DayTopic> | null
  /** The headline result: the purpose row, or the overall result. */
  head: RowResult
}

// Readings are kept per person, so no art reads the same day twice for one purpose. The key holds
// all a reading rests on, and at most 6,000 stay (about 35 MB): enough for every topic of a month.
const NOBODY = {}
const runs = new WeakMap<object, Map<string, ArtDay | null>>()
/** One art's verdict on a day, or null where it has none. Shared by everyone who asks: never change it. */
export function run(art: ArtId, ctx: DayCtx, purpose: Purpose = ctx.purpose): ArtDay | null {
  let m = runs.get(ctx.person ?? NOBODY)
  if (!m) runs.set(ctx.person ?? NOBODY, (m = new Map()))
  const key = `${art}|${ctx.iso}|${purpose.id}|${ctx.place.timeZone}|${ctx.place.latitude}|${ctx.place.longitude}|${ctx.daytimeOnly}|${ctx.lang ?? 'en'}|${!!ctx.plain}|${getThaiRegion()}|${getYears(ctx.lang ?? 'en')}`
  if (m.has(key)) return m.get(key)!
  if (m.size > 6_000) m.clear()
  // An art outside its date range has nothing to say.
  const out = safeOr(() => ARTS[art].goodDays?.({ ...ctx, purpose }) ?? null, null)
  m.set(key, out)
  return out
}

/**
 * One topic for one day: each art read by the topic's purpose. A one-mood art keeps its verdict
 * for the purpose read (`base`); an art that cannot read the day (Zi Wei with no birth time) has no view.
 */
function topicRow(topic: DayTopic, ctx: DayCtx, arts: readonly ArtId[], base: readonly ArtDay[], opts: AgreeOptions = {}): RowResult {
  const read: ArtDay[] = []
  for (const id of arts) {
    const map = ARTS[id].topics?.day
    if (!map) continue
    const a = map === 'mood' ? base.find((x) => x.art === id) : run(id, ctx, purposeById(map[topic]) ?? ctx.purpose)
    if (a) read.push(a)
  }
  const scores = scoresOf(read, ctx.person)
  return combineRow(scores, { own: opts.own, solo: arts.length === 1 || (read.length === arts.length && speaksAlone(scores)) })
}

/**
 * Reads a day's arts (and, with no purpose, their topics) one at a time, stopping after each, so a
 * page can spread the work and stay quick on a cheap phone. The readings stay in the same store
 * dayAgree looks in, which is then quick.
 */
export function* readInSteps(ctx: DayCtx, arts: readonly ArtId[], topics = !hasPurpose(ctx.purpose)): Generator<void, void> {
  for (const id of arts) {
    run(id, ctx)
    yield
    const map = ARTS[id].topics?.day
    if (!topics || !map || map === 'mood') continue
    for (const t of DAY_TOPICS) {
      run(id, ctx, purposeById(map[t]) ?? ctx.purpose)
      yield
    }
  }
}

/** The purpose's row: every art's verdict for the purpose, the traditions known for it counting double. */
function purposeRow(arts: readonly ArtDay[], purpose: Purpose, person: GdPerson | null, opts: AgreeOptions = {}): RowResult {
  const scores = scoresOf(arts, person)
  return combineRow(scores, { own: opts.own, boost: purposeBoost(purpose), solo: speaksAlone(scores) })
}

/**
 * A day read topic by topic. `arts` are the arts' verdicts for ctx.purpose (the Good days run).
 * With no purpose every topic is read at once, as the headline needs them; with a purpose only the
 * purpose's row is, unless `topics` is set (withTopics adds the rest later).
 */
export function dayAgree(ctx: DayCtx, arts: readonly ArtDay[], opts: AgreeOptions & { topics?: boolean } = {}): DayAgree {
  const ids = arts.map((a) => a.art)
  if (!hasPurpose(ctx.purpose)) {
    const topics: Partial<Record<DayTopic, RowResult>> = {}
    for (const t of DAY_TOPICS) topics[t] = topicRow(t, ctx, ids, arts, opts)
    const scores = scoresOf(arts, ctx.person)
    const solo = speaksAlone(scores)
    const o = overall(topics, DAY_TOPICS, { own: opts.own, solo })
    // The headline result is every art's general reading of the day ("Any important matter"); the
    // sentence comes from the topics. Averaging seven topics squeezes every day towards the middle,
    // so the topics alone would almost never give Good. A mostly split day stays Split.
    const general = combineRow(scores, { own: opts.own, solo })
    const head = o.result.raw === 'split' ? o.result : general
    return { purpose: null, purposeRow: null, purposeTopics: [], topics, overall: { ...o, result: head }, head }
  }
  const row = purposeRow(arts, ctx.purpose, ctx.person, opts)
  const ag: DayAgree = { purpose: ctx.purpose, purposeRow: row, purposeTopics: purposeTopics(ctx.purpose), topics: {}, overall: null, head: row }
  return opts.topics ? withTopics(ag, ctx, arts, opts) : ag
}

/** The topics a purpose does not cover, added to a day read for a purpose. */
export function withTopics(ag: DayAgree, ctx: DayCtx, arts: readonly ArtDay[], opts: AgreeOptions = {}): DayAgree {
  if (!ag.purpose) return ag
  const ids = arts.map((a) => a.art)
  const topics: Partial<Record<DayTopic, RowResult>> = {}
  for (const t of DAY_TOPICS) if (!ag.purposeTopics.includes(t)) topics[t] = ag.topics[t] ?? topicRow(t, ctx, ids, arts, opts)
  return { ...ag, topics }
}

/** The topics left split once the purpose is settled: for the "split on love" line on Good days. */
export const splitTopics = (ag: DayAgree): DayTopic[] => DAY_TOPICS.filter((t) => ag.topics[t]?.verdict === 'split')

/** Which row of a day to look for agreement on: the purpose, or one topic. */
export type RowKey = 'purpose' | DayTopic

/** One row of one day, read on its own (for the nearest agreed day). */
function rowOn(key: RowKey, ctx: DayCtx, arts: readonly ArtId[], opts: AgreeOptions = {}): RowResult | null {
  if (key === 'purpose') {
    if (!hasPurpose(ctx.purpose)) return dayAgree(ctx, arts.map((id) => run(id, ctx)).filter((a): a is ArtDay => !!a), opts).head
    const read = arts.map((id) => run(id, ctx)).filter((a): a is ArtDay => !!a)
    return read.length ? purposeRow(read, ctx.purpose, ctx.person, opts) : null
  }
  const base = arts.map((id) => (ARTS[id].topics?.day === 'mood' ? run(id, ctx) : null)).filter((a): a is ArtDay => !!a)
  return topicRow(key, ctx, arts, base, opts)
}

/** How far ahead the nearest agreed day is looked for. */
const NEAREST_DAYS = 60

/**
 * The nearest day after `ctx`'s day, within `days`, on which every tradition says yes for a row
 * (core/agree allAgree): the ISO date, or null.
 */
export function nearestAgreedDay(key: RowKey, ctx: DayCtx, arts: readonly ArtId[], opts: AgreeOptions = {}, days = NEAREST_DAYS): string | null {
  for (let i = 1; i <= days; i++) {
    const date = addDays(ctx.date, i)
    const iso = isoOf(date)
    if (allAgree(rowOn(key, { ...ctx, date, iso, weekday: weekdayOf(date) }, arts, opts))) return iso
  }
  return null
}
