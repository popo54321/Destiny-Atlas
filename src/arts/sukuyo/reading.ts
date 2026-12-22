// Sukuyō's reading: how it counts, the person's station, its kind, and today. It says first that it
// counts differently from the Indian stars, since the two seldom agree on a person's star.
import { fromDayNumber } from '../../core/lunisolar/index.ts'
import { shortDate } from '../../i18n/dates.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import type { DayNote } from '../../calendar/gooddays/types.ts'
import type { YMD } from '../../core/time/index.ts'
import { todayYmd } from '../../core/time/today.ts'
import type { Reading, ReadingSection } from '../../reading/types.ts'
import { STATIONS, kindOf, placeOf, spellOn, stationOn, type BirthStation } from './sukuyo.ts'
import { SUKUYO_WORDS } from './words.ts'

/** "Kaku" for the plain text; "Kaku 角宿" where the character may stand too. Several stations share a spoken name. */
export const stationName = (i: number, lang: Lang) => pick(SUKUYO_WORDS, lang).stations[i].name
export const stationLabel = (i: number, lang: Lang) => `${stationName(i, lang)} ${STATIONS[i]}宿`

/** What a station's people are like, as a sentence. */
export function characterLine(i: number, lang: Lang): string {
  const s = pick(SUKUYO_WORDS, lang).stations[i]
  return lang === 'th' ? s.is : `You are ${s.is}.`
}
export const watchLine = (i: number, lang: Lang): string | null => {
  const w = pick(SUKUYO_WORDS, lang)
  const s = w.stations[i]
  return s.watch ? `${w.reading.station.watch}${lang === 'th' ? '' : ':'} ${s.watch}${lang === 'th' ? '' : '.'}` : null
}

/** The note on a day inside one of the spells 凌犯期間. It is told and never counted. */
export function spellNote(d: YMD, lang: Lang): DayNote | null {
  const s = spellOn(d)
  if (!s) return null
  const w = pick(SUKUYO_WORDS, lang).spell
  return { kind: 'ryohan', text: w.text, more: w.more(shortDate(fromDayNumber(s.from), lang), shortDate(fromDayNumber(s.to), lang)) }
}

export function sukuyoReading(me: BirthStation, today = new Date(), lang: Lang = 'en'): Reading {
  const w = pick(SUKUYO_WORDS, lang)
  const r = w.reading
  const kind = w.kind[kindOf(me.i)]
  const day = todayYmd(today)
  const now = stationOn(day)
  const place = placeOf(me.i, now.i)
  const spell = spellNote(day, lang)
  const watch = watchLine(me.i, lang)
  const character = [characterLine(me.i, lang), ...(watch ? [watch] : [])]
  const sections: ReadingSection[] = [
    { id: 'count', title: r.count.title, plain: r.count.plain, paragraphs: [...r.count.plain, ...r.count.detail(stationLabel(me.i, lang), w.stations[me.i].indian)] },
    { id: 'station', title: r.station.title, native: `${STATIONS[me.i]}宿`, plainTitle: r.station.plainTitle, plain: character, paragraphs: [...character, r.station.from] },
    { id: 'kind', title: r.kindTitle, plain: [kind.text], paragraphs: [kind.text] },
    {
      id: 'today',
      title: r.today.title,
      native: `三九の秘法 ${place}`,
      plainTitle: r.today.plainTitle,
      plain: [w.day[place].text, ...(spell ? [spell.text] : [])],
      paragraphs: [`${r.today.station(stationLabel(now.i, lang))} ${w.day[place].text}`, ...(spell ? [`${spell.text} ${spell.more}`] : [])],
    },
  ]
  if (me.other !== null) {
    const other = [characterLine(me.other, lang), watchLine(me.other, lang)].filter((x): x is string => !!x)
    sections.splice(2, 0, {
      id: 'other',
      title: r.other.title,
      native: `${STATIONS[me.other]}宿`,
      plain: [r.other.text(stationName(me.i, lang), stationName(me.other, lang)), other[0]],
      paragraphs: [r.other.text(stationLabel(me.i, lang), stationLabel(me.other, lang)), ...other],
    })
  }
  return { system: r.system, headline: r.headline(stationLabel(me.i, lang), kind.name), plainHeadline: r.headline(stationName(me.i, lang), kind.name), sections }
}

/** The person's results as plain text, for "Copy" and Export: English. */
export function sukuyoText(me: BirthStation, name = 'you'): string {
  const w = SUKUYO_WORDS.en
  const s = w.stations[me.i]
  return [
    `Sukuyō moon station (宿曜) for ${name}`,
    `Birth date in the old Japanese calendar: ${w.view.oldDate(me.lunar.month, me.lunar.day, me.lunar.leap)}`,
    `Birth station 本命宿: ${stationLabel(me.i, 'en')}, matching ${s.indian} (counted from the calendar, so it seldom equals the sidereal Moon's nakshatra)`,
    ...(me.other === null ? [] : [`Some calendars give ${stationLabel(me.other, 'en')} instead: the month turned within minutes of midnight in Japan.`]),
    `Kind: ${w.kind[kindOf(me.i)].name}`,
    `Character in the 宿曜経, softened: ${s.is}${s.watch ? `. Watch for ${s.watch}` : ''}.`,
  ].join('\n')
}
