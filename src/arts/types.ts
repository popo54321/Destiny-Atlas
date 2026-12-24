// The shape of one art in the registry (docs/architecture.md, section 8).
// Types only: every file may import this without pulling in any art's code.
import type { ComponentType, ReactNode } from 'react'
import type { ChartResult } from '../chart/engine/chart.ts'
import type { ArtDay, DayCtx, YMD } from '../calendar/gooddays/types.ts'
import type { ArtDaily } from './daily.types.ts'
import type { Purpose as DayPurpose } from '../calendar/purposes.ts'
import type { GdPerson } from '../calendar/gooddays/person.ts'
import type { ArtExport } from '../export/calendar/arts/types.ts'
import type { Lang, Tr } from '../i18n/lang.ts'
import type { ArtLuck } from '../lucky/lucky.ts'
import type { DayDirection } from '../lucky/direction.ts'
import type { ArtMatch, MatchPerson } from '../match/types.ts'
import type { Purpose } from '../match/kinds.ts'
import type { MatchNames } from '../match/names.ts'
import type { ArtPeriods } from '../lifeperiods/types.ts'
import type { ArtResult, Context, TogetherNote } from '../systems/context.ts'
import type { ReadFlags } from '../systems/flags.types.ts'
import type { ArtSubjects } from '../systems/subjectRead.ts'
import type { SystemInfo } from '../systems/systems.types.ts'
import type { SystemText } from '../systems/systems.th.ts'
import type { ArtBase } from './base.types.ts'
import type { DayTopic } from '../core/agree/types.ts'
import type { ArtMonth, ArtYear, YaEvent } from '../yearahead/types.ts'
import type { YaWords } from '../yearahead/words.types.ts'

export type { ArtId } from './ids.ts'

/**
 * How an art reads a day topic by topic when the arts are combined (core/agree, HANDOVER
 * "How the arts are combined"). Kept in the art's own folder (src/arts/<id>/topics.ts).
 */
export interface ArtTopics {
  /**
   * Days and hours: the purpose each topic is read by, so the art judges the topic with its own
   * rules for that purpose (core/agree DAY_TOPIC_PURPOSE, with the art's swaps); or 'mood' for an
   * art that gives one mood for the whole day, which then counts half in every topic.
   */
  day: Record<DayTopic, string> | 'mood'
  /**
   * How much the art's tradition counts when it stands alone in it, 1 when left out: 0.5 for a tradition whose
   * one art gives every kind of start the same mark (Mahabote). Unlike 'mood' it keeps each topic's own view.
   */
  voice?: number
  /** The art leans on the birth hour, so it counts half when the hour is not known. */
  hour?: boolean
  /** One line on how the topics were mapped, for whoever edits it. */
  why: string
}

/** What an art weighs when it picks a day: in everyday words, and in its own terms. */
export interface GoodDaysMethod {
  plain: Tr
  terms: Tr
}

/**
 * One art in the registry: its light part plus the art's own code for each page. Only the reading
 * (views.ts), the texts about the art and the light part are always there. An art without one of
 * the optional parts is left out of that part's list in ORDER (base.ts), and the page says so.
 */
export interface ArtModule extends ArtBase {
  /** The All systems page text: origin, how it works, strengths and limits. */
  info: { en: SystemInfo; th: SystemText }
  /** Good days: the art's verdict on one day, or null outside its date range. */
  goodDays?: (ctx: DayCtx) => ArtDay | null
  /**
   * The day for one person in plain sentences: how it feels, what it suits, and money, work and love
   * (Home, Today and the week; pages/today/daily.ts). It never moves the grade goodDays gives. Without
   * it the pages fill the three rows from the art's topics alone. Null with no person to read.
   */
  daily?: (ctx: DayCtx) => ArtDaily | null
  /** Good days: what the art weighs, under the art buttons. */
  goodDaysMethod?: GoodDaysMethod
  /**
   * Good days: the parts of the chart a purpose is read from, for the note under the search
   * (Zi Wei only): their own names and the same in everyday words.
   */
  goodDaysFocus?: (purpose: DayPurpose, lang: Lang) => { names: string[]; plain: string[] }
  /** Compatibility: the art's reading of two people, and why it is left out when it cannot read them. */
  match?: {
    names: MatchNames
    read: (a: MatchPerson, b: MatchPerson, purpose: Purpose, opts: { today: Date; lang: Lang }) => ArtMatch | null
    skip: 'unread' | 'needsTime'
  }
  /**
   * Export: the art's section of the document, its rough size for the length estimate, and the rough
   * milliseconds one day takes on a fast computer (measured 21 December 2026), to share out the work.
   */
  export?: ArtExport
  exportSize?: { perDay: number; profile: number; msPerDay: number }
  /** Lucky colours and numbers: for a person, and for a day (with or without a person). */
  lucky?: {
    person?: (p: GdPerson) => ArtLuck | null
    day?: (date: YMD, weekday: number, p: GdPerson | null) => ArtLuck | null
  }
  /** The day's lucky direction, for an art whose own rules give one for a day (src/lucky/direction.ts). */
  dayDirection?: (date: YMD, p: GdPerson | null) => DayDirection | null
  /**
   * Year ahead: the art's word on one month and its turning dates between two times.
   * The page reads them in ORDER.yearAhead. `mid` is noon on the month's 15th, Bangkok time;
   * `from` and `to` are the whole window, for an art that works it out once.
   */
  yearAhead?: {
    month?: (p: GdPerson, ym: { year: number; month: number; mid: number; from: number; to: number }, w: YaWords) => ArtMonth | null
    keyDates?: (p: GdPerson, from: number, to: number, w: YaWords) => YaEvent[]
    /** The art has no months for a birth whose time isn't known. */
    needsTime?: true
    /** What each year of the art's own counting is about, for every one that touches the window. No mark or score is read from it. */
    year?: (p: GdPerson, from: number, to: number, w: YaWords) => ArtYear[]
  }
  /** How the art reads a day topic by topic when the arts are combined: needed by an art with goodDays, match or yearAhead. */
  topics?: ArtTopics
}

/** What an art says on Readings beside its full reading (answers.ts); each part may be missing. */
export interface ArtAnswers {
  /** The card of main results on Readings (systems/together.ts): the art's headline and facts. */
  together?: (x: Context) => ArtResult
  /** For the art of a culture added later: where it agrees or differs with others on that card (the first six cultures' are in together.ts). */
  togetherNotes?: (x: Context) => TogetherNote[]
  /** Readings by subject (systems/subjects.ts): love, work, money, health and family. */
  subjects?: ArtSubjects
  /** Green flags and red flags on Readings (systems/flags.ts): the person's best points and what to watch, for an art that describes a person's nature. */
  flags?: ReadFlags
  /** Life periods (src/lifeperiods/): the art's long stretches of life. In ORDER.lifePeriods when it has them. */
  lifePeriods?: ArtPeriods
}

/** An art's full reading on the Readings page (views.ts; React, so kept out of the registry). */
export type ArtView = ComponentType<{ chart: ChartResult; name?: string; personId: string }>

/**
 * What the Calendar tab adds to a tapped day: `onPick` hears which day (ISO
 * date) was tapped, and `panel` is drawn under the calendar's own day detail
 * (the person's Today-style reading for that day).
 */
export interface CalendarDayHook {
  onPick: (iso: string) => void
  panel: (iso: string) => ReactNode
  /** A class for a day's cell, if any: `agree-split` draws a two-colour corner on a day the traditions disagree on. */
  mark?: (iso: string) => string | undefined
}

/** An art's calendar on the Calendar tab (calendars.ts). */
export type ArtCalendar = ComponentType<{ day?: CalendarDayHook }>
