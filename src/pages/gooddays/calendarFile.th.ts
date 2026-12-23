// The Thai titles and notes of a Good days calendar file. The arts' reasons are the screen's plain
// Thai, with each art's own term in brackets after them.
import type { DayResult } from '../../calendar/gooddays/finder.ts'
import { nameDay } from '../../calendar/gooddays/named.ts'
import type { PairDay, Stretch } from '../../calendar/gooddays/pair.ts'
import { splitTerm } from '../../calendar/gooddays/term.ts'
import { type ArtDay, type Grade, type Place, type YMD } from '../../calendar/gooddays/types.ts'
import { longDate } from '../../i18n/dates.ts'
import { artName, gradeWord } from '../../calendar/gooddays/choices.ts'
import { hhmmWrap } from './stretches.ts'
import { TH } from './words.th.ts'

interface About {
  purpose: { en: string; th?: string }
  place: Place
  name?: string
}

const MAX_REASONS = 3
const DAY: Record<Grade, string> = { Excellent: 'วันดีมาก', Good: 'วันดี', Fair: 'วันกลางๆ', Avoid: 'วันที่ต้องระวัง' }
const BELIEF = 'เป็นความเชื่อส่วนบุคคล โปรดใช้วิจารณญาณ'

const purposeTh = (p: About['purpose']) => p.th ?? p.en
export const titleTh = (p: About['purpose'], grade: Grade, time?: string) => `${purposeTh(p)} ${time ?? DAY[grade]}`

/** Plain words, then the art's term in brackets. */
const withBrackets = (s: string) => {
  const { text, term } = splitTerm(s)
  return term ? `${text} (${term})` : text
}

const artLines = (a: ArtDay): string[] => [
  '',
  `${artName(a.art, 'th')} ${gradeWord(a.grade, 'th')}`,
  ...(a.best ? [`เวลาดีที่สุด ${withBrackets(a.best)}`] : a.anyTime ? [a.anyTime] : []),
  ...a.reasons.slice(0, MAX_REASONS).map(withBrackets),
  ...a.warnings.slice(0, 1).map((w) => `ข้อควรระวัง ${withBrackets(w)}`),
  ...(a.notes ?? []).filter((n) => n.kind !== 'cremation').map((n) => n.text),
]

const stretch = (s: Stretch) => `${hhmmWrap(s.from)}–${hhmmWrap(s.to)} น.`
const placeTh = (p: Place) => `เวลาทั้งหมดเป็นเวลาที่${p.name === 'Bangkok' ? TH.bangkokPlace : ` ${p.name}`}`

export function notesTh(d: DayResult, c: About, slot?: Stretch): string {
  return [
    longDate(d.date, 'th'),
    `Holy Moo เลือกวันนี้${c.name ? `ให้ ${c.name} ` : ''}สำหรับ${purposeTh(c.purpose)}`,
    ...(d.arts.length > 1 ? [`${d.agree} จาก ${d.arts.length} ศาสตร์บอกว่าดี${d.against ? ` และ ${d.against} ศาสตร์บอกว่าต้องระวัง` : ''}`] : []),
    ...(slot ? [`${stretch(slot)} เป็นช่วงดีที่ยาวที่สุดของวัน ${placeTh(c.place)}`] : []),
    ...d.arts.flatMap(artLines),
    '',
    BELIEF,
  ].join('\n')
}

/** One good stretch of today, with every art's word on the day. */
export function todayNotesTh(date: YMD, s: Stretch & { label?: string }, arts: ArtDay[], c: About): string {
  return [
    longDate(date, 'th'),
    `Holy Moo เลือกช่วงเวลานี้${c.name ? `ให้ ${c.name} ` : ''}สำหรับ${purposeTh(c.purpose)}`,
    `${stretch(s)} ${s.label || 'เป็นช่วงเวลาดี'} ${placeTh(c.place)}`,
    ...arts.flatMap(artLines),
    '',
    BELIEF,
  ].join('\n')
}

/** Each person's arts under their name, told about them by name. */
export function pairNotesTh(d: PairDay, names: { a: string; b: string }, c: About, best?: Stretch): string {
  return [
    longDate(d.a.date, 'th'),
    `Holy Moo เลือกวันนี้ให้ ${names.a} และ ${names.b} สำหรับ${purposeTh(c.purpose)}`,
    d.fit === 'both' ? 'ดีกับทั้งคู่' : `${names.a} ${gradeWord(d.a.grade, 'th')} ${names.b} ${gradeWord(d.b.grade, 'th')}`,
    ...(best ? [`${stretch(best)} เป็นช่วงกลางวันที่ดีกับทั้งคู่และยาวที่สุด ${placeTh(c.place)}`] : []),
    ...([
      [names.a, d.a],
      [names.b, d.b],
    ] as const).flatMap(([name, x]) => ['', `สำหรับ ${name}`, ...x.arts.flatMap((a) => artLines(nameDay(a, name, 'th')))]),
    '',
    BELIEF,
  ].join('\n')
}
