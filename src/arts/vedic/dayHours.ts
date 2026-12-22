// The Indian day hour by hour, sunrise to sunrise, for the calendar (ROADMAP J93). The stretches and the time
// to start are the ones Good days gives for "Any important matter", so the two pages can't disagree.
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import { purposeById } from '../../calendar/purposes.ts'
import type { DayCtx, Grade, SlotRating, TimeSlot } from '../../calendar/gooddays/types.ts'
import { addTerm, termOf, textOf } from '../../calendar/gooddays/term.ts'
import { sunDay } from '../../calendar/gooddays/sun.ts'
import { addDays, isoOf, type Place } from '../../core/time/index.ts'
import type { Lang } from '../../i18n/lang.ts'
import { judge, keepDays } from './goodDays.ts'
import { moonReaches, type PanchangDay } from './panchang.ts'

type Range = [number, number]
/** The person's birth star and Moon sign, all these hours need of them. */
export interface MoonPerson {
  nak: number
  moonSign: number
}

export interface HourPart {
  from: number
  to: number
  rating: SlotRating
  /** Plain words with the art's term after the TERM mark (term.ts). */
  label: string
  note?: string
}

const MIN = 60_000
const ctxFor = (d: PanchangDay['date'], place: Place, me: MoonPerson | null, lang: Lang): DayCtx => ({
  date: d,
  iso: isoOf(d),
  weekday: new Date(Date.UTC(d.year, d.month - 1, d.day)).getUTCDay(),
  purpose: purposeById('any')!,
  // The Indian rules read nothing else of the person.
  person: me ? ({ vedic: me } as GdPerson) : null,
  place,
  daytimeOnly: false,
  lang,
  plain: true,
})

/** How each day of a month stands for starting something, for anyone: the calendar's squares. `days` are kept, so nothing is worked out twice. */
export function monthGrades(days: PanchangDay[], place: Place): Map<string, Grade> {
  keepDays(days, place)
  return new Map(days.map((d) => [d.iso, judge(ctxFor(d.date, place, null, 'en')).day.grade]))
}

export interface DayHours {
  parts: HourPart[]
  /** The best time to start something that matters; null when there is none. */
  start: Range | null
  /** There is a time for other people, but the day is wrong for this person. */
  othersOnly: boolean
}

export function dayHours(d: PanchangDay, place: Place, me: MoonPerson | null, lang: Lang): DayHours {
  const mine = judge(ctxFor(d.date, place, me, lang))
  const any = me ? judge(ctxFor(d.date, place, null, lang)) : mine
  const next = addDays(d.date, 1)
  const parts: HourPart[] = []
  const add = (slots: TimeSlot[], midnight: number, [a, b]: Range) => {
    for (const s of slots) {
      const from = Math.max(a, midnight + s.from * MIN)
      const to = Math.min(b, midnight + s.to * MIN)
      if (to - from < 5 * MIN) continue // too short to use: the stretch after it takes it in
      const label = s.label.replace(NIGHT[lang], '')
      const last = parts[parts.length - 1]
      // Two marks in a row that say the same in plain words are one stretch with both names (only so-so ones show a reason).
      if (last && last.rating === s.rating && textOf(last.label) === textOf(label) && (s.rating !== 'fair' || textOf(last.note ?? '') === textOf(s.note ?? ''))) {
        last.to = to
        last.label = addTerm(last.label, ...(termOf(label) ?? '').split(' · ').filter((x) => !termOf(last.label)?.includes(x)))
      } else parts.push({ from: last?.to ?? from, to, rating: s.rating, label, note: s.note })
    }
  }
  const midnight = sunDay(next, place).midnight
  add(mine.day.slots ?? [], sunDay(d.date, place).midnight, [d.sunrise, midnight])
  add(judge(ctxFor(next, place, me, lang)).day.slots ?? [], midnight, [midnight, d.nextSunrise])
  const open = (x: ReturnType<typeof judge>) => (x.day.grade === 'Avoid' ? null : x.window)
  const start = open(any) && open(mine)
  return { parts, start, othersOnly: !!open(any) && !start }
}

/** The words a night choghadiya's label carries on Good days (", night", ", Monday's night"); the strip shows whose night it is by itself. */
const NIGHT: Record<Lang, RegExp> = { en: /, (?:\w+'s )?night(?=\u2063|$)/, th: / กลางคืน(?:ของวัน[ก-๙]+)?(?=\u2063|$)/ }

/** The weekday lords in the order the hours follow (hora), and the lord each weekday begins with. */
export const HORA_ORDER = ['Sun', 'Venus', 'Mercury', 'Moon', 'Saturn', 'Jupiter', 'Mars'] as const
const HORA_FIRST = [0, 3, 6, 2, 5, 1, 4]
/** The 24 planetary hours: twelve equal parts of the daylight, then twelve of the night. */
export function horas(d: PanchangDay): { from: number; to: number; lord: (typeof HORA_ORDER)[number] }[] {
  return Array.from({ length: 24 }, (_, i) => {
    const [a, b] = i < 12 ? [d.sunrise, d.sunset] : [d.sunset, d.nextSunrise]
    const len = (b - a) / 12
    return { from: a + (i % 12) * len, to: a + ((i % 12) + 1) * len, lord: HORA_ORDER[(HORA_FIRST[d.weekday] + i) % 7] }
  })
}

/** The quiet time before sunrise (Brahma Muhurta): 96 to 48 minutes before. */
export const beforeDawn = (d: PanchangDay): Range => [d.sunrise - 96 * MIN, d.sunrise - 48 * MIN]

/** Where the bad stretch of each star (Varjyam) begins, in sixtieths of the star, Ashwini to Revati. Mula has two. */
const VARJYAM: number[][] = [[50], [24], [30], [40], [14], [21], [30], [20], [32], [30], [20], [18], [21], [20], [14], [14], [10], [14], [20, 56], [24], [20], [10], [10], [18], [16], [24], [30]]
/** Those stretches that touch the day, each four sixtieths of its star long. */
export function varjyam(d: PanchangDay): Range[] {
  const DAY = 86_400_000
  return d.nakshatras.flatMap(({ index, ends }, i) => {
    const from = i ? d.nakshatras[i - 1].ends! : moonReaches((index * 40) / 3, d.sunrise - 1.25 * DAY, d.sunrise)
    const to = ends ?? moonReaches(((index + 1) * 40) / 3, d.nextSunrise, d.nextSunrise + 1.25 * DAY)
    const part = (to - from) / 60
    return VARJYAM[index].map((n): Range => [from + n * part, from + (n + 4) * part])
  }).filter(([a, b]) => b > d.sunrise && a < d.nextSunrise)
}
