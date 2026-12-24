// What Home's "Your day" card says (ROADMAP J30), as facts: the hours, one thing to do, one to
// leave for another day, and the lucky colour, direction and number. It reads the day's answer
// from dayAnswer.ts, like the Today page, and adds no judgement of its own: the arts' topic
// results choose the lines, and what the arts do not say is left out.
import type { ArtId } from '../../arts/types.ts'
import { purposeById, PURPOSES, type Purpose } from '../../calendar/purposes.ts'
import { dayWord, wakingSlots, type TimeSlot } from '../../calendar/gooddays/types.ts'
import { AGREE_WORDS, DAY_TOPICS, hasPurpose, type DayTopic, type RowResult, type TraditionId } from '../../core/agree/index.ts'
import { DAY_TOPIC_PURPOSE } from '../../core/agree/purposes.ts'
import { ART_BASE } from '../../arts/registry.ts'
import { KEYS, readJson } from '../../core/store/index.ts'
import { tr, type Lang, type Tr } from '../../i18n/lang.ts'
import type { DayDirection } from '../../lucky/direction.ts'
import { dayDirections, dayLuck, personLuck } from '../../lucky/forPerson.ts'
import { GRADE_WORD } from '../../core/tone/index.ts'
import type { ArtLuck, LuckRow, Swatch } from '../../lucky/lucky.ts'
import type { DayAnswer } from './dayAnswer.ts'
import { combinedSlots } from './today.ts'
import type { DayMood } from './yourDayWords.types.ts'

/** What to do, or to leave: a topic, the purpose chosen on Today, one mood's own words, or a plain line. */
export type Act = { kind: 'topic'; topic: DayTopic } | { kind: 'purpose' } | { kind: 'suits'; what: Tr } | { kind: 'any' } | { kind: 'everyday' }

interface DayActs {
  mood: DayMood
  doIt: Act
  /** Null when nothing needs putting off. */
  leave: Act | null
  /** The purpose to look for the next good day for, when something is left for another day. */
  waitFor: Purpose | null
}

const GOOD = (r: RowResult) => r.verdict === 'good' || r.verdict === 'veryGood'

/** One thing to do and one to leave, from the day read topic by topic. `suits`: a one-mood art's own words. */
export function dayActs(a: DayAnswer, suits?: ArtLuck['suits']): DayActs | null {
  const { ag, grade, ctx } = a
  if (!ag || !grade) return null
  const mood: DayMood = ag.head.verdict === 'split' ? 'split' : grade
  const chosen = hasPurpose(ctx.purpose)
  const careful = grade === 'Avoid'
  const fine = grade === 'Good' || grade === 'Excellent'
  const rows = DAY_TOPICS.flatMap((topic) => (ag.topics[topic]?.verdict ? [{ topic, r: ag.topics[topic]! }] : []))
  // Every topic the same: the day has one mood, so no topic stands out.
  const distinct = new Set(rows.map((x) => x.r.verdict)).size > 1
  // Topics as strong as each other take turns by the day of the month.
  const turn = (t: DayTopic) => (DAY_TOPICS.indexOf(t) + ctx.date.day) % DAY_TOPICS.length
  const best = distinct ? rows.filter((x) => GOOD(x.r)).sort((x, y) => y.r.score - x.r.score || turn(x.topic) - turn(y.topic))[0] : undefined
  // Health comes last: putting off a doctor is never the first thing to say.
  const worst = distinct
    ? rows.filter((x) => x.r.verdict === 'avoid').sort((x, y) => +(x.topic === 'health') - +(y.topic === 'health') || x.r.score - y.r.score || turn(x.topic) - turn(y.topic))[0]
    : undefined

  const doIt: Act = chosen && fine ? { kind: 'purpose' } : suits ? { kind: 'suits', what: suits.yes } : best ? { kind: 'topic', topic: best.topic } : fine ? { kind: 'any' } : { kind: 'everyday' }
  if (careful) return { mood, doIt, leave: chosen ? { kind: 'purpose' } : { kind: 'any' }, waitFor: ctx.purpose }
  if (suits) return { mood, doIt, leave: { kind: 'suits', what: suits.no }, waitFor: null }
  if (worst) return { mood, doIt, leave: { kind: 'topic', topic: worst.topic }, waitFor: purposeById(DAY_TOPIC_PURPOSE[worst.topic]) ?? PURPOSES[0] }
  return { mood, doIt, leave: null, waitFor: null }
}

/** The day in a word: how the arts agree, or the one art's own word, or the grade. */
export function gradeText({ ag, grade, arts }: DayAnswer, lang: Lang): string {
  if (ag?.head.verdict && !ag.head.solo) return AGREE_WORDS[lang].verdict[ag.head.verdict]
  return arts.length === 1 ? dayWord(arts[0], lang) : grade ? tr(GRADE_WORD[grade], lang) : ''
}

export interface DayHours {
  /** The arts read hours, not only the whole day. */
  read: boolean
  /** The good stretch on now, if any, and the next ones: two in all. */
  good: { slot: TimeSlot; now: boolean }[]
  /** Whether today had good hours at all while people are up, gone by or still to come. */
  had: boolean
}

/** Whether any of these arts reads single hours. */
export const readsHours = (arts: DayAnswer['arts']): boolean => arts.some((x) => (x.slots?.length ?? 0) > 1)

/** Minutes between two good stretches that are told as one. */
const SMALL_GAP = 10

/** The day's hours, every art read laid over each other, as Today shows them. */
export const slotsOf = (a: Pick<DayAnswer, 'arts' | 'ctx'>, own: TraditionId | null) => combinedSlots(a.arts, a.ctx.lang ?? 'en', { person: a.ctx.person, purpose: a.ctx.purpose, own })

/** A day's good stretches. Those a few minutes apart (where two arts' hours change) read as one. */
export function goodStretches(a: Pick<DayAnswer, 'arts' | 'ctx'>, own: TraditionId | null, slots: TimeSlot[] = slotsOf(a, own)): TimeSlot[] {
  const good: TimeSlot[] = []
  for (const s of slots.filter((x) => x.rating === 'good')) {
    const last = good[good.length - 1]
    if (last && s.from - last.to < SMALL_GAP) good[good.length - 1] = { ...last, to: s.to }
    else good.push(s)
  }
  return good
}

/** The good hours still to come today, the same stretches the Today page counts. */
export function dayHours(a: DayAnswer, own: TraditionId | null, minute: number): DayHours {
  const slots = slotsOf(a, own)
  const good = goodStretches(a, own, slots)
  return {
    // A day whose hours are all alike is one long stretch when put together, and was still read by the hour.
    read: readsHours(a.arts),
    had: wakingSlots(good).length > 0,
    good: good
      .filter((s) => s.to > minute)
      .slice(0, 2)
      .map((slot) => ({ slot, now: slot.from <= minute })),
  }
}

export interface DayLucky {
  art: ArtId | null
  /** All of that art's colours for the day, when it has more than `wear` shows. */
  all: ArtLuck | null
  /** The colours to wear: two rows at most (Thai gives one for each kind of matter). */
  wear: LuckRow[]
  skip: Swatch[]
  numbers: number[]
  dir: { art: ArtId; dir: DayDirection } | null
  suits?: ArtLuck['suits']
}

/** The first of `arts` with colours of its own for the day, or for life when its rules know no day. */
export function dayLucky(a: DayAnswer, arts: readonly ArtId[]): DayLucky {
  const { date, weekday, person } = a.ctx
  const luck = dayLuck(date, weekday, person, arts)[0] ?? (person ? personLuck(person.chart, arts)[0] : undefined)
  const wear = luck?.rows.filter((r) => !r.avoid).slice(0, luck.art === 'thai' ? 2 : 1) ?? []
  const avoid = luck?.rows.filter((r) => r.avoid && r.colours.length) ?? []
  return {
    art: luck?.art ?? null,
    all: luck && luck.rows.filter((r) => !r.avoid && r.colours.length).length > wear.length ? luck : null,
    wear,
    skip: avoid[avoid.length - 1]?.colours ?? [],
    numbers: [...new Set(wear.flatMap((r) => r.numbers ?? []))],
    dir: dayDirections(date, person, arts)[0] ?? null,
    suits: luck?.suits,
  }
}

/** Several arts, each on its own: which one a single card shows. The person's pick on Home, else Thai for Thai readers, else the first. */
export const artShown = (names: readonly ArtId[], arts: readonly ArtId[], lang: Lang, picked = readJson<ArtId | null>(KEYS.homeArt, null)): ArtId =>
  picked && names.includes(picked) ? picked : lang === 'th' && names.includes('thai') ? 'thai' : arts.find((a) => names.includes(a))!

/** Colours come from the reader's own tradition first when the arts are put together. */
export const luckOrder = (arts: readonly ArtId[], own: TraditionId | null): ArtId[] => [...arts].sort((a, b) => +(ART_BASE[b].tradition === own) - +(ART_BASE[a].tradition === own))
