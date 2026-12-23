// Good days and Today as calendar events, for a calendar file a phone can open.
import type { DayResult } from '../../calendar/gooddays/finder.ts'
import type { PairDay, Stretch } from '../../calendar/gooddays/pair.ts'
import { ART_NAMES, type ArtDay, type Place, type TimeSlot, type YMD } from '../../calendar/gooddays/types.ts'
import { GRADE_WORD, type Grade } from '../../core/tone/index.ts'
import type { Lang } from '../../i18n/lang.ts'
import { notesTh, pairNotesTh, titleTh, todayNotesTh } from './calendarFile.th.ts'
import { type IcsEvent } from '../../calendar/ics.ts'
import { bestStretch, goodStretches, hhmmWrap } from './stretches.ts'

export type EventShape = 'day' | 'best'

interface Common {
  purpose: { id: string; en: string; th?: string }
  /** The language of the titles and notes (English when left out). The date and time fields are the same in both. */
  lang?: Lang
  place: Place
  /** Whose chart the days were picked for, if anyone's. */
  name?: string
  waking: boolean
}

/** The calendar's name, which some apps show above the events. */
export const fileName = (p: Common['purpose'], lang: Lang) => (lang === 'th' ? `วันดีสำหรับ${p.th ?? p.en}` : `Good days: ${p.en}`)

const MAX_REASONS = 3

/** Text ending in a full stop (or the bracket or mark it already ends with). */
const sentence = (t: string) => (/[.!?)]$/.test(t.trim()) ? t.trim() : `${t.trim()}.`)

const inEnglish = (g: Grade) => GRADE_WORD[g].en
const DAY: Record<Grade, string> = { Excellent: 'very good day', Good: 'good day', Fair: 'mixed day', Avoid: 'a day that needs care' }

/** One art's line in an event's notes. */
function artLine(a: ArtDay): string {
  const why = [...a.reasons.slice(0, MAX_REASONS), ...a.warnings.slice(0, 1).map((w) => `Watch: ${w}`)]
  return [`${ART_NAMES[a.art].name}: ${inEnglish(a.grade)}.`, a.best ? `Best time ${sentence(a.best)}` : (a.anyTime ?? ''), ...why.map(sentence), ...(a.notes ?? []).filter((n) => n.kind !== 'cremation').map((n) => sentence(n.text))].filter(Boolean).join(' ')
}

function notes(d: DayResult, c: Common, slot?: TimeSlot): string {
  const head = [
    `Picked by Holy Moo${c.name ? ` for ${c.name}` : ''}, for: ${c.purpose.en}.`,
    d.arts.length > 1 ? `${d.agree} of ${d.arts.length} arts say good${d.against ? `, ${d.against} say it needs care` : ''}.` : '',
    slot ? `${hhmmWrap(slot.from)}–${hhmmWrap(slot.to)} is the longest stretch the ${d.arts.length > 1 ? 'arts rate good together' : 'art rates good'}. Times are for ${c.place.name}.` : '',
  ].filter(Boolean)
  return [...head, '', ...d.arts.map(artLine), '', 'A tradition to reflect on, not a promise of how things will go.'].join('\n')
}

// The UID keeps the old name (@destiny-atlas), so a calendar that already holds an event
// updates it rather than adding a copy.
const uidOf = (date: YMD, purposeId: string, key: string) => `${date.year}${String(date.month).padStart(2, '0')}${String(date.day).padStart(2, '0')}-${purposeId}-${key}@destiny-atlas`

/**
 * One event per chosen day. With shape 'best' the event covers the day's longest good stretch
 * (falling back to the whole day when no stretch is good); with 'day' it is an all-day event.
 * `key` tells apart the same day picked by different arts, so their events do not overwrite each other.
 */
export function dayEvents(days: DayResult[], c: Common & { shape: EventShape; key: string }): IcsEvent[] {
  return days.map((d) => {
    const slot = c.shape === 'best' ? bestStretch(d.arts, c.waking) : undefined
    return {
      uid: uidOf(d.date, c.purpose.id, c.key),
      date: d.date,
      from: slot?.from,
      to: slot?.to,
      timeZone: c.place.timeZone,
      title: c.lang === 'th' ? titleTh(c.purpose, d.grade, slot && 'ช่วงเวลาดี') : `${c.purpose.en}: ${slot ? 'good time' : DAY[d.grade]}`,
      description: c.lang === 'th' ? notesTh(d, c, slot) : notes(d, c, slot),
    }
  })
}

/**
 * Days for two people: one event each, over the longest stretch good for both (or the whole day),
 * with each person's arts in the notes.
 */
export function pairEvents(days: { d: PairDay; best?: Stretch }[], names: { a: string; b: string }, c: Omit<Common, 'name' | 'waking'> & { key: string }): IcsEvent[] {
  return days.map(({ d, best }) => ({
    uid: uidOf(d.a.date, c.purpose.id, c.key),
    date: d.a.date,
    from: best?.from,
    to: best?.to,
    timeZone: c.place.timeZone,
    title: c.lang === 'th' ? titleTh(c.purpose, d.grade, best && 'เวลาที่ดีกับทั้งคู่') : `${c.purpose.en}: ${best ? 'good time for both' : DAY[d.grade]}`,
    description: c.lang === 'th' ? pairNotesTh(d, names, c, best) : [
      `Picked by Holy Moo for ${names.a} and ${names.b}, for: ${c.purpose.en}.`,
      d.fit === 'both' ? 'Good for both.' : `${names.a}: ${inEnglish(d.a.grade)}. ${names.b}: ${inEnglish(d.b.grade)}.`,
      best ? `${hhmmWrap(best.from)}–${hhmmWrap(best.to)} is the longest daytime stretch good for both. Times are for ${c.place.name}.` : '',
      '',
      `For ${names.a}`,
      ...d.a.arts.map(artLine),
      '',
      `For ${names.b}`,
      ...d.b.arts.map(artLine),
      '',
      'A tradition to reflect on, not a promise of how things will go.',
    ].join('\n'),
  }))
}

/** One event per good stretch still ahead today (the one running now counts), for the Today page. */
export function todayEvents(date: YMD, slots: TimeSlot[], minute: number, arts: ArtDay[], c: Common): IcsEvent[] {
  return goodStretches(slots, c.waking)
    .filter((s) => s.to > minute)
    .map((s) => ({
      uid: uidOf(date, c.purpose.id, `today-${s.from}`),
      date,
      from: s.from,
      to: s.to,
      timeZone: c.place.timeZone,
      title: c.lang === 'th' ? titleTh(c.purpose, 'Good', 'ช่วงเวลาดี') : `${c.purpose.en}: good time`,
      description: c.lang === 'th' ? todayNotesTh(date, s, arts, c) : [
        `Picked by Holy Moo${c.name ? ` for ${c.name}` : ''}, for: ${c.purpose.en}.`,
        `${s.label || 'A good stretch'}. Times are for ${c.place.name}.`,
        '',
        ...arts.map(artLine),
        '',
        'A tradition to reflect on, not a promise of how things will go.',
      ].join('\n'),
    }))
}
