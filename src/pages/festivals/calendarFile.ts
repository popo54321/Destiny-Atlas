// Festivals and holy days as a calendar file (ROADMAP J39): all-day events, one for
// each day that has its own name, with what to do in the notes. No alarms: phone
// reminders are the app's own (J40). `download` hands the file to the browser or,
// in the Android app, to Android's share sheet.
import { firstTimeOf } from '../../sections/festivals/firstTime.ts'
import type { FestivalDate } from '../../sections/festivals/dates.ts'
import type { Festival } from '../../sections/festivals/types.ts'
import { daysBetween, lastDay, nameOn } from '../../sections/festivals/upcoming.ts'
import { addDays, isoOf } from '../../core/time/date.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import type { IcsEvent } from '../../calendar/ics.ts'
import { songkranLady } from '../../sections/festivals/songkranLady.ts'
import { LADY_WORDS } from '../birth/ladyWords.ts'
import { ladyName } from '../birth/lady.ts'
import { luckyDirection } from '../../sections/festivals/luckyDirection.ts'
import { yearIn } from '../../i18n/years.ts'
import { LUCKY_DIRECTION_WORDS } from './luckyDirectionWords.ts'
import { FESTIVAL_WORDS } from './words.ts'

/** A festival of this many days or more becomes its first, main and last day only. */
const LONG = 5

export function festivalEvents(list: readonly { f: Festival; dates: readonly FestivalDate[] }[], lang: Lang): IcsEvent[] {
  const w = pick(FESTIVAL_WORDS, lang)
  const out: IcsEvent[] = []
  for (const { f, dates } of list)
    for (const date of dates) {
      // The Songkran lady of that year (ROADMAP J66), one line in the notes. The names and ids stay.
      const lady = f.id === 'songkran' ? songkranLady(date.start.year) : null
      // The way to face on Setsubun (ROADMAP J91).
      const face = f.id === 'setsubun' ? pick(LUCKY_DIRECTION_WORDS, lang).file(String(yearIn(date.start.year, lang)), pick(luckyDirection(date.start.year).name, lang)) : null
      const length = daysBetween(date.start, lastDay(date)) + 1
      const long = length >= LONG
      for (let n = 0; n < length; n++) {
        const day = addDays(date.start, n)
        const iso = isoOf(day)
        const edge = [date.start, date.main, lastDay(date)].some((d) => d && isoOf(d) === iso)
        if (long && !edge) continue
        const name = pick(nameOn(f, date, day), lang)
        const title = date.days || length === 1 ? name : long && n === 0 ? w.fileStarts(name) : long && n === length - 1 ? w.fileEnds(name) : w.fileDay(name, n + 1)
        out.push({
          uid: `festival-${f.id}-${iso}@holy-moo`,
          date: day,
          timeZone: 'Asia/Bangkok',
          title,
          description: [pick(firstTimeOf(f), lang), `${w.offerings}: ${f.offerings.map((o) => pick(o, lang)).join(' ')}`, ...(lady ? [pick(LADY_WORDS, lang).file(ladyName(lady, lang))] : []), ...(face ? [face] : []), w.notice].join('\n\n'),
        })
      }
    }
  return out.sort((a, b) => isoOf(a.date).localeCompare(isoOf(b.date)))
}
