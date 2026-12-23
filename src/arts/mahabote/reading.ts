// Mahabote's reading: the person's house, their house this year, their birthday corner, a second answer
// where some would count the birth another way, and how it was worked out. A house's old name stands
// only in the detail, with the same note for all seven.
import { lowerFirst } from '../../core/text/index.ts'
import { burmeseNewYear, burmeseYear } from '../../core/burmese/calendar.ts'
import { addDays } from '../../core/time/index.ts'
import { todayYmd } from '../../core/time/today.ts'
import { shortDate } from '../../i18n/dates.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import type { Reading, ReadingSection } from '../../reading/types.ts'
import { HOUSES, chartOf, houseOf, remainderOf, type Mahabote } from './mahabote.ts'
import { MAHABOTE_WORDS } from './words.ts'

export const nameLine = (house: Mahabote['house'], lang: Lang): string => {
  const w = pick(MAHABOTE_WORDS, lang)
  return `${w.house[house].name} ${w.nameNote}`
}

export function mahaboteReading(me: Mahabote, today = new Date(), lang: Lang = 'en'): Reading {
  const w = pick(MAHABOTE_WORDS, lang)
  const r = w.reading
  const h = w.house[me.house]
  const now = burmeseYear(todayYmd(today))
  const house = houseOf(now, me.weekday)
  const next = houseOf(now + 1, me.weekday)
  const lower = (s: string) => (lang === 'th' ? s : lowerFirst(s))
  const until = r.year.until(lower(w.house[house].year), shortDate(addDays(burmeseNewYear(now + 1), -1), lang))
  const then = r.year.next(lower(w.house[next].year))
  const year = [until, ...(w.house[house].yearTodo ? [w.house[house].yearTodo!] : []), then]
  const day = w.weekday[me.weekday]
  const corners = me.days.map((d) => w.birthDay[d])
  const corner = [r.corner.about, corners.length > 1 ? r.corner.either(corners[0].corner, corners[1].corner) : r.corner.yours(corners[0].corner, corners[0].animal)]
  const sections: ReadingSection[] = [
    { id: 'house', title: r.house.title, plain: [h.is, h.todo], paragraphs: [h.is, h.todo, r.adds, nameLine(me.house, lang)] },
    { id: 'year', title: r.year.title, plain: year, paragraphs: [...year, r.year.shared(day), nameLine(house, lang)] },
    { id: 'corner', title: r.corner.title, plain: corner, paragraphs: corner.concat(corners.length > 1 ? corners.map((c) => `${c.on}: ${r.corner.yours(c.corner, c.animal)}`) : []) },
    { id: 'how', title: r.how.title, plain: [r.how.plain], fold: true, paragraphs: [r.how.plain, r.how.steps(me.year, remainderOf(me.year), day), r.how.teachers, r.how.unread, r.how.lifePeriods] },
  ]
  // The two lines of one teacher stand between his name and the house's.
  sections[0].paragraphs.splice(3, 0, ...h.adds)
  const others = me.others.map((o) => r.other[o.why](w.house[o.house].title))
  if (others.length) sections.splice(3, 0, { id: 'other', title: r.other.title, plain: others, paragraphs: others, fold: true })
  return { system: r.system, headline: h.title, plainHeadline: h.title, sections }
}

/** The person's results as plain text, for "Copy" and Export: English. */
export function mahaboteText(me: Mahabote, name = 'you'): string {
  const w = MAHABOTE_WORDS.en
  const h = w.house[me.house]
  const chart = chartOf(me.year)
  return [
    `Burmese Mahabote (မဟာဘုတ်) for ${name}`,
    `Burmese year ${me.year}, remainder ${remainderOf(me.year)}; born on a ${me.days.length > 1 ? 'Wednesday (half unknown)' : w.birthDay[me.days[0]].on}`,
    `Birth house: ${h.title}. ${nameLine(me.house, 'en')}`,
    `${h.is} ${h.todo}`,
    ...me.others.map((o) => w.reading.other[o.why](w.house[o.house].title)),
    `The chart, house by house (the weekday in each): ${HOUSES.map((k) => `${w.house[k].box}: ${w.weekday[chart[k]]}`).join('; ')}`,
  ].join('\n')
}
