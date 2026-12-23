// The reading of a birth day: one for Java and one for Bali, each from its own list and its own day, never put
// together. The four names of the Balinese steps and the eight of the couple sum stand only under "How this is
// counted", all of them at once (culture.md 6 and 7).
import { MARKET, dayName, weekLine } from './calendarWords.ts'
import { marketOf, nextReturn, pairOf, valueOf, weekdayOf } from '../../core/javabali/cycle.ts'
import { isoOf, type YMD } from '../../core/time/index.ts'
import { todayYmd } from '../../core/time/today.ts'
import { longDate } from '../../i18n/dates.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import type { Reading, ReadingSection } from '../../reading/types.ts'
import type { Days, Island } from './birth.ts'
import { SUBJECTS, isSlow, keyOf, lineOf, listsDiffer, nextToAct, sidesOf, stepOn } from './javabali.ts'
import { JAVABALI_WORDS, type JavaBaliWords } from './words.ts'

/** The weekdays by their own names, for "How this is counted" alone. */
const LOCAL: Record<Lang, Record<Island, readonly string[]>> = {
  en: { java: ['Minggu', 'Senin', 'Selasa', 'Rebo', 'Kemis', 'Jemuwah', 'Setu'], bali: ['Redite', 'Soma', 'Anggara', 'Buda', 'Wraspati', 'Sukra', 'Saniscara'] },
  th: { java: ['มิงกู', 'เซอนิน', 'เซอลาซา', 'เรอโบ', 'เกอมิส', 'เจอมูวะฮ์', 'เซอตู'], bali: ['เรดิเต', 'โซมา', 'อังการา', 'พุธ', 'วรัสปาตี', 'ซูกรา', 'ซานิสจารา'] },
}
const localName = (d: YMD, island: Island, lang: Lang) => `${LOCAL[lang][island][weekdayOf(d)]} ${MARKET[lang][island][marketOf(d)]}`

/** What the list says of a day, as rows: the two sides, then work, money and family where the day has a line. */
export function rowsOf(w: JavaBaliWords, island: Island, day: YMD): { head: string; text: string }[] {
  const r = w.reading
  const [good, care] = sidesOf(w, island, day)
  // Javanese pages contradict each other on Monday Pahing; Wednesday Legi has no weak side in the source.
  const weak = care || (keyOf(pairOf(day)) === '1P' ? r.disagree : r.noCare)
  return [{ head: r.good, text: good }, { head: r.care, text: weak }, ...SUBJECTS.flatMap((s) => {
    const text = lineOf(w, s, island, day)
    return text ? [{ head: w.subject[s], text }] : []
  })]
}

/** Why the day isn't the date on the birth certificate, or which other day it could be. */
export function whyLines(days: Days, island: Island, lang: Lang): string[] {
  const r = pick(JAVABALI_WORDS, lang).reading
  const me = days[island]
  const other = me.other && dayName(me.other.day, island, lang)
  return [
    ...(me.other?.why === 'near' ? [r.near(dayName(me.day, island, lang), other!)] : me.other ? [r.dateOnly, r.noTime[island](other!)] : me.moved ? [r.why[island]] : []),
    ...(me.byClock ? [r.byClock] : []),
  ]
}

export function islandReading(days: Days, island: Island, now: Date, lang: Lang = 'en'): Reading {
  const w = pick(JAVABALI_WORDS, lang)
  const r = w.reading
  const me = days[island]
  const { day } = me
  const name = dayName(day, island, lang)
  const today = todayYmd(now)
  const said = (d: YMD) => rowsOf(w, island, d)
  const flat = (d: YMD) => said(d).map((x) => `${x.head}: ${x.text}`)
  const same = isoOf(days.java.day) === isoOf(days.bali.day)
  const differ = same && listsDiffer(day) ? [r.differ] : []
  const list = r.list[island]
  const sections: ReadingSection[] = [
    { id: 'list', title: list.title, plain: [list.from(name)], rows: said(day), note: r.old, paragraphs: [list.from(name), ...flat(day), r.old, ...differ, list.credit] },
  ]
  if (differ.length) sections[0].plain!.push(...differ)
  if (me.other) {
    const d = me.other.day
    const other = dayName(d, island, lang)
    sections.push({ id: 'other', title: r.other.title(other), plain: [r.other.line], rows: said(d), paragraphs: [r.other.line, ...flat(d)], fold: me.other.why === 'noTime' })
  }
  if (island === 'java') {
    const lines = [w.weekday[weekdayOf(day)], w.market[marketOf(day)]]
    sections.push({ id: 'more', title: r.more.title, plain: lines, paragraphs: [...lines, r.more.colour(w.colour[marketOf(day)], w.side[marketOf(day)])], fold: true })
  } else {
    const step = stepOn(day, today)
    const lines = [r.count.today(w.step[step].head), w.step[step].say, ...(isSlow(step) ? [r.count.usual, r.count.next(longDate(nextToAct(day, today), lang))] : [])]
    sections.push({ id: 'count', title: r.count.title, plain: lines, paragraphs: [...lines, r.count.from] })
  }
  const again = nextReturn(day, today, island === 'java' ? 35 : 210)
  const back = [r.again[island](longDate(again, lang))]
  sections.push({ id: 'again', title: r.again.title, plain: back, paragraphs: [...back, r.again.range[island]] })
  const h = r.how
  const how = [h.names[island](name, localName(day, island, lang)), h.when[island], h.family]
  sections.push({ id: 'how', title: h.title, plain: how, fold: true, paragraphs: [...how, h.number(valueOf(day)), ...(island === 'bali' ? [h.week(weekLine(day, lang)), r.count.names] : [h.couples]), list.credit, h.lists, h.left] })
  return { system: `javabali-${island}`, headline: name, plainHeadline: name, sections }
}

/** Both islands one after the other, for Export: every section says which island it is from. */
export function javabaliReading(days: Days, now: Date, lang: Lang = 'en'): Reading {
  const w = pick(JAVABALI_WORDS, lang)
  const both = (['java', 'bali'] as const).map((island) => ({ island, r: islandReading(days, island, now, lang) }))
  return {
    system: 'javabali',
    headline: both.map(({ island, r }) => `${w.island[island]}: ${r.headline}`).join(' · '),
    sections: both.flatMap(({ island, r }) => r.sections.map((s) => ({ ...s, id: `${island}-${s.id}`, title: `${w.island[island]}: ${s.title}` }))),
  }
}

/** The person's results as plain text, for "Copy" and Export: English. */
export function javabaliText(days: Days, now: Date, name = 'you'): string {
  const w = JAVABALI_WORDS.en
  const part = (island: Island) => {
    const { day } = days[island]
    return [
      `In ${w.island[island]}: ${dayName(day, island, 'en')}, number ${valueOf(day)}${island === 'bali' ? `, ${weekLine(day, 'en')}` : ''}`,
      ...whyLines(days, island, 'en'),
      `What an old ${island === 'java' ? 'Javanese' : 'Balinese'} list says: ${rowsOf(w, island, day).map((x) => `${x.head}: ${x.text}`).join(' ')}`,
      `Comes round again on ${isoOf(nextReturn(day, todayYmd(now), island === 'java' ? 35 : 210))}`,
    ]
  }
  return [`Java and Bali day counts for ${name}`, ...part('java'), ...part('bali'), w.reading.old].join('\n')
}
