// Shared types for the Good days finder across every art.
import { getLang, tr, type Lang, type Tr } from '../../i18n/lang.ts'
import type { Purpose } from '../purposes.ts'
import type { Almanac } from '../../core/almanac/almanac.ts'
import type { GdPerson } from './person.ts'
import { WAKING, pad2, type Place, type YMD } from '../../core/time/index.ts'
import { ART_BASE, ORDER } from '../../arts/base.ts'
import type { ArtId } from '../../arts/ids.ts'
import { GRADE_WORD, type Grade, type SlotRating } from '../../core/tone/index.ts'

export type { Place, YMD } from '../../core/time/index.ts'

export type { Grade, SlotRating } from '../../core/tone/index.ts'

/** One stretch of the day in an art's own hour system, rated for the purpose. */
export interface TimeSlot {
  /** Minutes after local midnight, 0 to 1440. A stretch that crosses midnight is split in two. */
  from: number
  to: number
  rating: SlotRating
  /** The art's name for the stretch, e.g. "午 Horse hour", "Day watch 3", "Hour of Venus". */
  label: string
  /** Why it is rated so, in a few plain words. */
  note?: string
  /** What this kind of hour is good for, in plain words (hourUse.ts). */
  use?: Tr
  /** All arts together: the traditions split on this stretch (drawn half and half). */
  split?: boolean
}

/**
 * Something an art tells about a day and never counts: no grade, score, reason or best time comes from
 * it (ROADMAP J66). The pages draw it as a plain line. Any art may add a kind of its own.
 */
export interface DayNote {
  /** 'cremation' belongs to the Good days page alone: Today and calendar files leave it out (ROADMAP J57). */
  kind: 'setout' | 'isan' | 'north' | 'cremation' | 'weekday' | 'ryohan' | 'burmese' | 'tibetan' | 'javabali'
  /** The line itself, the same for everyone. */
  text: string
  /** One more sentence that depends on the person. */
  own?: string
  /** An explanation, for the opened day only. */
  more?: string
}

/** One art's verdict on one day. */
export interface ArtDay {
  art: ArtId
  score: number
  grade: Grade
  reasons: string[]
  warnings: string[]
  /**
   * The warnings the art treats as a ban for this purpose (the day is then Avoid whatever else it
   * says): a firm don't when the arts are combined (core/agree). Among `warnings` too.
   */
  bans?: string[]
  /** Best time of day, where the art has one, in plain words. */
  best?: string
  /**
   * For a day that may be used but has no hour above the rest, and so no `best`: a whole sentence with
   * the hours to use all the same (ROADMAP J69). Never counted, and never on a day to avoid.
   */
  anyTime?: string
  /**
   * The whole day broken into the art's own time slots, each rated for the
   * purpose, in time order from 00:00 to 24:00. Missing when the art has no
   * hour system; then slotsNote says why.
   */
  slots?: TimeSlot[]
  /** A plain note on the breakdown: what the slots are, or why there are none. */
  slotsNote?: string
  /** Told and never counted; missing when there is nothing to tell. */
  notes?: DayNote[]
  /** The Chinese almanac for the day (Chinese art only), for the detail view. */
  almanac?: Almanac
  /** The art has no rule for this matter: the day is shown as Mixed with a line that says so, and is left out when the arts are combined. */
  noView?: true
  /** The art's own word for the day in place of the grade's ("Nothing marked"), where "Mixed" would say more than the art does. */
  word?: Tr
  /** The rule behind this day is another art's too: with that art in the choice this one has no view, so the rule counts once. */
  sharedWith?: ArtId
}

export interface DayCtx {
  date: YMD
  iso: string
  /** 0 Sunday … 6 Saturday. */
  weekday: number
  purpose: Purpose
  person: GdPerson | null
  place: Place
  /** Pick the best time between 07:00 and 21:00 (slots still cover the whole day). */
  daytimeOnly: boolean
  /** The language the reasons, notes and labels are written in (default English). */
  lang?: Lang
  /** Plain words for the Good days screen, with the art's terms kept apart (term.ts). Off for calendar files, Export and Today. */
  plain?: boolean
}

/** Each art's Good days name, native name and method, from the registry. */
export const ART_NAMES = Object.fromEntries(
  ORDER.info.map((id) => [id, { name: ART_BASE[id].names.short.en, native: ART_BASE[id].names.native, method: ART_BASE[id].names.method }]),
) as Record<ArtId, { name: string; native: string; method: string }>

/** The art names above in Thai, for the views (Export keeps the English). */
export const ART_NAMES_TH = Object.fromEntries(ORDER.info.map((id) => [id, ART_BASE[id].names.short.th])) as Record<ArtId, string>

/** An art's short name in the language shown. */
export const artNameIn = (a: ArtId, lang: Lang = getLang()): string => (lang === 'th' ? ART_NAMES_TH[a] : ART_NAMES[a].name)

/** The arts that choose days, in the page's order. */
export const ART_ORDER: ArtId[] = [...ORDER.goodDays]

/** The word for an art's day: its own where it has one, else the grade's. */
export const dayWord = (a: Pick<ArtDay, 'grade' | 'word'>, lang: Lang = getLang()): string => tr(a.word ?? GRADE_WORD[a.grade], lang)

/**
 * What to say for a day when none of the arts read has a rule for the matter (ArtDay.noView), in place of "an
 * ordinary day": each art's own line, after what it does say of that day (a note of its own kind). Null when any of
 * them has a view. `day: false` leaves out what is about the one day, for an answer over many.
 */
export function noViewLine(arts: readonly ArtDay[], day = true): string | null {
  if (!arts.length || !arts.every((a) => a.noView && a.slotsNote)) return null
  return arts.flatMap((a) => [...(day ? (a.notes ?? []).filter((n) => n.kind === a.art).map((n) => n.text) : []), a.slotsNote!]).join(' ')
}

export const GRADE_POINTS: Record<Grade, number> = { Excellent: 3, Good: 2, Fair: 1, Avoid: -2 }

/** A grade from a score: blocked days are Avoid whatever the score. */
function gradeOf(score: number, blocked: boolean, cut: [number, number, number]): Grade {
  if (blocked) return 'Avoid'
  return score >= cut[0] ? 'Excellent' : score >= cut[1] ? 'Good' : score >= cut[2] ? 'Fair' : 'Avoid'
}

export const round1 = (n: number) => Math.round(n * 10) / 10
export const hm = (minutes: number) => `${pad2(Math.floor((((minutes % 1440) + 1440) % 1440) / 60))}:${pad2(((Math.round(minutes) % 60) + 60) % 60)}`

/** Minimal builder for an ArtDay: collect points, reasons and warnings. */
export class Tally {
  score = 0
  blocked = false
  private held: number | null = null
  reasons: string[] = []
  warnings: string[] = []
  bans: string[] = []
  private points = new Map<string, number>()
  good(points: number, text: string) {
    this.score += points
    this.reasons.push(text)
    this.points.set(text, points)
  }
  bad(points: number, text: string) {
    this.score -= points
    this.warnings.push(text)
    this.points.set(text, points)
  }
  block(text: string) {
    this.blocked = true
    this.warnings.push(text)
    this.bans.push(text)
  }
  /** The day is Fair at most, whatever else it has, and this says why before anything else. `points` come off after that. */
  hold(text: string, points = 0) {
    this.held = Math.max(this.held ?? 0, points)
    this.warnings.unshift(text)
  }
  /**
   * Put the reasons in the order of what they counted for, so the first one is what earned the
   * grade (the short cards show only the first). Bans come first among the warnings; ties stay as written.
   */
  heaviestFirst() {
    const weight = (s: string) => (this.bans.includes(s) ? 99 : (this.points.get(s) ?? 0))
    this.reasons.sort((a, b) => weight(b) - weight(a))
    this.warnings.sort((a, b) => weight(b) - weight(a))
  }
  done(art: ArtId, cut: [number, number, number], extra: Partial<ArtDay> = {}): ArtDay {
    if (this.held !== null) this.score = Math.min(this.score, 0) - this.held
    return { art, score: this.blocked ? -99 : round1(this.score), grade: gradeOf(this.score, this.blocked, cut), reasons: this.reasons, warnings: this.warnings, ...(this.bans.length ? { bans: this.bans } : {}), ...extra }
  }
}

/** The slots that fall in waking hours, clipped to 07:00 to 21:00. */
export function wakingSlots(slots: TimeSlot[]): TimeSlot[] {
  return slots
    .filter((s) => s.to > WAKING.from && s.from < WAKING.to)
    .map((s) => ({ ...s, from: Math.max(s.from, WAKING.from), to: Math.min(s.to, WAKING.to) }))
}
