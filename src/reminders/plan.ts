// What each day's notice says (ROADMAP J40), worked out on the phone from the same rules as the
// pages: Today's colours, the Festivals page's dates and the Good days finder. One notice a day at
// most, with a line for each thing that day has. No React, and nothing about the phone here:
// notify.ts hands the notices to Android, calendar.ts writes them into a calendar file.
import { holyDays } from 'suriyayatra'
import type { ArtId } from '../arts/ids.ts'
import { artNameIn } from '../calendar/gooddays/types.ts'
import { findDays, type DayResult } from '../calendar/gooddays/finder.ts'
import type { GdPerson } from '../calendar/gooddays/person.ts'
import { PURPOSES, purposeById, type Purpose } from '../calendar/purposes.ts'
import type { TraditionId } from '../core/agree/index.ts'
import { birthdayIn } from '../core/time/age.ts'
import { BANGKOK, addDays, isoOf, type YMD } from '../core/time/index.ts'
import { longDate, shortDate } from '../i18n/dates.ts'
import { pick, tr, type Lang } from '../i18n/lang.ts'
import { dayLuck } from '../lucky/forPerson.ts'
import type { OriginId } from '../systems/regions.ts'
import { kindOf, nameOn, startingOn } from '../sections/festivals/upcoming.ts'
import type { ReminderKind, ReminderSettings } from './settings.ts'
import { REMINDER_LINES } from './lines.ts'

export interface Notice {
  /** The day it is shown. */
  date: YMD
  /** Minutes after midnight. */
  minute: number
  title: string
  body: string
  /** The page it opens. */
  tab: string
}

export interface PlanInput {
  settings: ReminderSettings
  person: GdPerson | null
  /** The person's name, when they may not be the reader: several people are saved and none is marked “me”. */
  who?: string
  /** The arts and cultures in the header's "What to see". */
  arts: readonly ArtId[]
  /** The arts the good days are read with: all of them when the person combines the arts, else the one the Good days page shows (input.ts). */
  goodDayArts: readonly ArtId[]
  /** The cultures in the choice and, when the reader asked for them too, the peoples followed for their customs. The followed ones' festivals must be here first (sections/world.ts, loadToldFestivals). */
  cultures: readonly string[]
  own: TraditionId | null
  lang: Lang
  /** The days of thanks still open. */
  vows: readonly string[]
}

/** From this time on, a notice speaks of the next day: at eight in the evening, today's colour is no use. */
export const EVENING = 17 * 60
/** Days before a festival or a vow's day with a notice, besides the day itself: enough time to buy the offerings. */
const FESTIVAL_AHEAD = [3, 0]
/** A god's day gets one notice, the day before: there are too many in a year for two each. */
const SHRINE_AHEAD = [1]
const VOW_AHEAD = [7, 1, 0]
/** One notice a year, a week before the birthday. */
const BIRTHDAY_AHEAD = 7

/**
 * The birthday that begins a new year of life, when one of the chosen arts reads that year on the Year
 * ahead page: Thai astrology from the birth date, Western from the birth time and place. Null otherwise.
 */
function newYearOfLife(day: YMD, { person, arts }: PlanInput): YMD | null {
  if (!person || !((arts.includes('thai') && person.thaiPlanet) || (arts.includes('western') && person.western?.asc))) return null
  const at = addDays(day, BIRTHDAY_AHEAD)
  const birthday = birthdayIn(person.birth, at.year)
  return at.year > person.birth.year && isoOf(birthday) === isoOf(at) ? birthday : null
}

export const minuteOf = (time: string): number => Number(time.slice(0, 2)) * 60 + Number(time.slice(3))
const weekdayOf = (d: YMD) => new Date(Date.UTC(d.year, d.month - 1, d.day)).getUTCDay()

/** Every line for one day, by kind; `day` is the day the notice speaks of, `good` the days found for it. */
function lines(day: YMD, p: PlanInput, purpose: Purpose, good: ReadonlyMap<string, DayResult>): { kind: ReminderKind; head: string; text: string }[] {
  const w = pick(REMINDER_LINES, p.lang)
  const on = (k: ReminderKind) => p.settings.on.includes(k)
  const out: { kind: ReminderKind; head: string; text: string }[] = []
  if (on('vow'))
    for (const n of VOW_AHEAD) {
      const due = isoOf(addDays(day, n))
      if (p.vows.includes(due)) out.push({ kind: 'vow', head: w.vowHead, text: w.vow(n === 0 ? null : longDate(due, p.lang)) })
    }
  if (on('festival'))
    for (const n of [3, 1, 0]) {
      const at = addDays(day, n)
      // Not the monthly days: วันพระ has its own reminder, and the rest come too often to be news.
      for (const { f, date } of startingOn(at, p.cultures as readonly OriginId[])) {
        const kind = kindOf(f)
        if (kind === 'monthly' || f.notice === 'none' || !(kind === 'shrine' ? SHRINE_AHEAD : FESTIVAL_AHEAD).includes(n)) continue
        const first = isoOf(date.start) === isoOf(at)
        // Ahead of time, only the first day counts. On the day, the day that counts is named too.
        if (n && !first) continue
        const name = tr(n ? f.names : nameOn(f, date, at), p.lang)
        out.push({ kind: 'festival', head: name, text: w.festival(name, n ? longDate(at, p.lang) : null, !!date.end && first && !(date.days && !n), f.notice === 'plain') })
      }
    }
  const birthday = on('birthYear') ? newYearOfLife(day, p) : null
  if (birthday) out.push({ kind: 'birthYear', head: w.birthYearHead(p.who ?? null), text: w.birthYear(longDate(birthday, p.lang), p.who ?? null) })
  if (on('holyDay') && holyDays(day, day).length) out.push({ kind: 'holyDay', head: w.holyDayHead, text: w.holyDay })
  if (on('goodDay')) {
    const next = addDays(day, 1)
    const r = good.get(isoOf(next))
    if (r && (r.grade === 'Good' || r.grade === 'Excellent'))
      out.push({ kind: 'goodDay', head: w.goodDayHead, text: w.goodDay(longDate(next, p.lang), p.lang === 'th' ? purpose.th : purpose.en, r.grade === 'Excellent', p.goodDayArts.length === 1 && p.arts.length > 1 ? artNameIn(p.goodDayArts[0], p.lang) : null) })
  }
  if (on('colour')) {
    const art = dayLuck(day, weekdayOf(day), p.person, p.arts).find((a) => a.rows.some((r) => !r.avoid && r.colours.length))
    if (art) {
      const names = (list: { name: { en: string; th?: string } }[]) => list.map((c) => tr(c.name, p.lang)).join(w.or)
      const wear = art.rows.filter((r) => !r.avoid && r.colours.length).slice(0, 2)
      const skip = [...new Set(art.rows.filter((r) => r.avoid).flatMap((r) => r.colours.map((c) => tr(c.name, p.lang))))]
      out.push({ kind: 'colour', head: w.colourHead, text: w.colour(wear.map((r) => ({ colour: names(r.colours), what: tr(r.occasion, p.lang) })), skip) })
    }
  }
  return out
}

const TAB: Record<ReminderKind, string> = { vow: 'vows', festival: 'festivals', birthYear: 'year', holyDay: 'pray', goodDay: 'gooddays', colour: 'today' }

/** The notices for `days` days from `from`, in order. A day with nothing to say has none. */
export function planNotices(p: PlanInput, from: YMD, days: number): Notice[] {
  if (!p.settings.on.length) return []
  const minute = minuteOf(p.settings.time)
  const shift = minute >= EVENING ? 1 : 0
  const purpose = purposeById(p.settings.purpose) ?? PURPOSES[0]
  // The good days are the slow part, so they are looked up once for the whole stretch.
  const good = p.settings.on.includes('goodDay') && p.goodDayArts.length
    ? findDays([...p.goodDayArts], { purpose, from: addDays(from, shift + 1), days, person: p.person, place: BANGKOK, daytimeOnly: false, lang: p.lang, own: p.own })
    : []
  const byDay = new Map(good.map((d) => [d.iso, d]))
  const out: Notice[] = []
  for (let i = 0; i < days; i++) {
    const date = addDays(from, i)
    const day = addDays(date, shift)
    const list = lines(day, p, purpose, byDay)
    if (!list.length) continue
    // The date, never "today": a phone that was off shows the notice late.
    out.push({ date, minute, title: `${shortDate(day, p.lang)} · ${list[0].head}`, body: list.map((l) => l.text).join('\n'), tab: TAB[list[0].kind] })
  }
  return out
}
