// The small arts (ROADMAP J98, docs/world-2026/arts/app-fit.md part 5): one list, which the Short
// readings page (#short), Readings and Year ahead all read. A small art is one card that answers one
// question. It has no ArtId, can't be ticked in "What to see", and never joins the combined answer.
//
// To add one: its rules and words in this folder, its card in src/pages/small/, and one entry here
// (HANDOVER "Short readings (J98)"). An art that answers two questions, such as what your birth day
// means and what today is, has two entries, one for each card.
import type { ReactNode } from 'react'
import type { CultureId } from '../../arts/ids.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import type { YMD } from '../../core/time/date.ts'
import { SMALL_WORDS } from '../../pages/small/words.ts'
import { ORIGINS, REGIONS, shownWith, type OriginId, type Region } from '../../systems/regions.ts'
import { CAREFUL_YEARS_WORDS } from './carefulYearsWords.ts'
import { LIFE_WORDS } from './lifeGraphText.ts'
import { YEAR_WEEKDAYS_WORDS } from './yearWeekdaysWords.ts'
import type { Both } from '../content.types.ts'

/** What a person comes to ask, in the order of the page's headings. */
export const SMALL_QUESTIONS = ['birth', 'today', 'year'] as const
export type SmallQuestion = (typeof SMALL_QUESTIONS)[number]

/** A birth detail a card can't do without. A time that only makes it finer is not a need. */
export type SmallNeed = 'date' | 'time' | 'sex'

/** What a card is given. */
export interface SmallCardProps {
  /** The birth date, by the calendar where the person was born. */
  birth: YMD
  chart: ChartResult
}

export type SmallCard = (props: SmallCardProps) => ReactNode

export interface SmallArt {
  /** Lower case with hyphens. Never change one. */
  id: string
  /** Whose art it is. The page prints this people's name over the card. */
  origin: OriginId
  /** Cultures whose Readings and Year ahead show it too, without its people's festivals and charms following (regions.ts `withCultures`). */
  beside?: readonly CultureId[]
  name: Both
  /** One line on what the card tells you. */
  note: Both
  answers: SmallQuestion
  /**
   * Empty for a card that rests on today's date alone: it shows before anyone has given their birth
   * details, so it takes no props.
   */
  needs: readonly SmallNeed[]
  /** Fetches the card, so an art costs nothing until a page shows it. */
  load: () => Promise<SmallCard>
}

/**
 * In the order they are shown. Readings and Year ahead stop after two, and somebody who sees everything
 * gets the first two of a question, so add a new one below the three that stood on those pages first.
 */
export const SMALL_ARTS: readonly SmallArt[] = [
  {
    id: 'seven',
    origin: 'thai',
    name: { en: SMALL_WORDS.en.seven.title, th: SMALL_WORDS.th.seven.title },
    note: { en: SMALL_WORDS.en.seven.note, th: SMALL_WORDS.th.seven.note },
    answers: 'birth',
    needs: ['date'],
    load: () => import('../../pages/small/SevenNumbers.tsx').then((m) => m.SevenNumbers),
  },
  {
    id: 'maya',
    origin: 'maya',
    name: { en: SMALL_WORDS.en.maya.title, th: SMALL_WORDS.th.maya.title },
    note: { en: SMALL_WORDS.en.maya.note, th: SMALL_WORDS.th.maya.note },
    answers: 'birth',
    needs: ['date'],
    load: () => import('../../pages/small/MayaDay.tsx').then((m) => m.MayaDay),
  },
  {
    id: 'korean',
    origin: 'korean',
    name: { en: SMALL_WORDS.en.book.title, th: SMALL_WORDS.th.book.title },
    note: { en: SMALL_WORDS.en.book.note, th: SMALL_WORDS.th.book.note },
    answers: 'year',
    needs: ['date'],
    load: () => import('../../pages/small/KoreanYearBook.tsx').then((m) => m.default),
  },
  {
    id: 'life-graph',
    origin: 'thai',
    name: { en: LIFE_WORDS.en.title, th: LIFE_WORDS.th.title },
    note: { en: LIFE_WORDS.en.note, th: LIFE_WORDS.th.note },
    answers: 'birth',
    needs: ['date'],
    load: () => import('../../pages/small/LifeGraph.tsx').then((m) => m.LifeGraph),
  },
  // The old European beliefs (J62), kept together. Each is its own people's and has its own card.
  {
    id: 'moon-book',
    origin: 'medieval-europe',
    name: { en: 'The medieval moon book', th: 'ตำราดวงจันทร์ยุโรปยุคกลาง' },
    note: { en: 'What old books say of your birth day, counted by the Moon', th: 'ตำราเก่าพูดถึงวันเกิดของคุณ นับตามดวงจันทร์' },
    answers: 'birth',
    needs: ['date'],
    load: () => import('../../pages/small/OldEurope.tsx').then((m) => m.MoonBookBirth),
  },
  {
    id: 'moon-baltic',
    origin: 'lithuanian',
    name: { en: 'The Moon when you were born', th: 'ดวงจันทร์ตอนคุณเกิด' },
    note: { en: 'A folk belief from Lithuania and Latvia', th: 'ความเชื่อชาวบ้านจากลิทัวเนียและลัตเวีย' },
    answers: 'birth',
    needs: ['date'],
    load: () => import('../../pages/small/OldEurope.tsx').then((m) => m.BalticMoon),
  },
  {
    id: 'moon-book-today',
    origin: 'medieval-europe',
    name: { en: 'Today in the medieval moon book', th: 'วันนี้ในตำราดวงจันทร์ยุโรปยุคกลาง' },
    note: { en: 'What the day suits, and last night’s dream', th: 'วันนี้เหมาะกับอะไร และฝันเมื่อคืน' },
    answers: 'today',
    needs: [],
    load: () => import('../../pages/small/OldEurope.tsx').then((m) => m.MoonBookToday),
  },
  {
    id: 'greek-days',
    origin: 'ancient-greek',
    name: { en: 'Good days in an old Greek poem', th: 'วันดีในบทกวีกรีกโบราณ' },
    note: { en: 'What today suits, by the poet Hesiod', th: 'วันนี้เหมาะกับงานอะไร ตามกวีเฮสิออด' },
    answers: 'today',
    needs: [],
    load: () => import('../../pages/small/OldEurope.tsx').then((m) => m.GreekDays),
  },
  {
    id: 'unlucky-dates',
    origin: 'medieval-europe',
    name: { en: 'Medieval Europe’s unlucky dates', th: 'วันไม่ค่อยดีในปฏิทินยุโรปยุคกลาง' },
    note: { en: 'Is today one of the 24?', th: 'วันนี้อยู่ใน 24 วันนั้นไหม' },
    answers: 'today',
    needs: [],
    load: () => import('../../pages/small/OldEurope.tsx').then((m) => m.UnluckyDates),
  },
  // The larger Maya day count (J63): today and the year, beside the birth day above. Both rest on today's date alone.
  {
    id: 'maya-today',
    origin: 'maya',
    name: { en: SMALL_WORDS.en.maya.todayTitle, th: SMALL_WORDS.th.maya.todayTitle },
    note: { en: SMALL_WORDS.en.maya.todayNote, th: SMALL_WORDS.th.maya.todayNote },
    answers: 'today',
    needs: [],
    load: () => import('../../pages/small/MayaToday.tsx').then((m) => m.MayaToday),
  },
  {
    id: 'maya-year',
    origin: 'maya',
    name: { en: SMALL_WORDS.en.maya.yearTitle, th: SMALL_WORDS.th.maya.yearTitle },
    note: { en: SMALL_WORDS.en.maya.yearNote, th: SMALL_WORDS.th.maya.yearNote },
    answers: 'year',
    needs: [],
    load: () => import('../../pages/small/MayaYear.tsx').then((m) => m.MayaYear),
  },
  {
    id: 'careful-years',
    origin: 'korean',
    name: { en: CAREFUL_YEARS_WORDS.en.title, th: CAREFUL_YEARS_WORDS.th.title },
    note: { en: CAREFUL_YEARS_WORDS.en.note, th: CAREFUL_YEARS_WORDS.th.note },
    answers: 'year',
    needs: ['date'],
    load: () => import('../../pages/small/CarefulYears.tsx').then((m) => m.default),
  },
  {
    id: 'year-weekdays',
    origin: 'thai',
    name: { en: YEAR_WEEKDAYS_WORDS.en.title, th: YEAR_WEEKDAYS_WORDS.th.title },
    note: { en: YEAR_WEEKDAYS_WORDS.en.note, th: YEAR_WEEKDAYS_WORDS.th.note },
    answers: 'year',
    needs: [],
    load: () => import('../../pages/small/YearWeekdays.tsx').then((m) => m.YearWeekdays),
  },
  // More small arts from around the world (J108). Each rests on its own file in this folder.
  {
    id: 'turkic-year',
    origin: 'turkic',
    name: { en: 'The Turkic animal year', th: 'ปีนักษัตรของชาวเติร์ก' },
    note: { en: 'The same twelve animals, with a new year in spring', th: 'สัตว์ 12 ตัวเหมือนกัน แต่ปีใหม่อยู่ในฤดูใบไม้ผลิ' },
    answers: 'birth',
    needs: ['date'],
    load: () => import('../../pages/small/TurkicYear.tsx').then((m) => m.TurkicYear),
  },
  {
    id: 'akan-weekday',
    origin: 'akan',
    name: { en: 'The Akan birth weekday', th: 'วันเกิดแบบชาวอาคัน' },
    note: { en: 'Your nature by the day of the week you were born', th: 'นิสัยตามวันในสัปดาห์ที่คุณเกิด' },
    answers: 'birth',
    needs: ['date'],
    load: () => import('../../pages/small/AkanWeekday.tsx').then((m) => m.AkanWeekday),
  },
  {
    id: 'zoroastrian-day',
    origin: 'zoroastrian',
    name: { en: 'Today’s name in the Zoroastrian calendar', th: 'ชื่อของวันนี้ในปฏิทินโซโรอัสเตอร์' },
    note: { en: 'Each day of the month has a name of its own', th: 'ทุกวันของเดือนมีชื่อเป็นของตัวเอง' },
    answers: 'today',
    needs: [],
    load: () => import('../../pages/small/ZoroastrianDay.tsx').then((m) => m.ZoroastrianDay),
  },
  {
    id: 'new-moon-sight',
    origin: 'iranian',
    name: { en: 'First sight of the new moon', th: 'เห็นจันทร์เสี้ยวแรก ควรมองอะไร' },
    note: { en: 'An old Iranian way to make a wish', th: 'วิธีขอพรแบบเก่าของอิหร่าน' },
    answers: 'today',
    needs: [],
    load: () => import('../../pages/small/NewMoonSight.tsx').then((m) => m.NewMoonSight),
  },
  {
    id: 'benin-days',
    origin: 'fon',
    name: { en: 'The nine-day count of Bénin', th: 'การนับ 9 วันของเบนิน' },
    note: { en: 'Is today a good day to start something?', th: 'วันนี้เหมาะจะเริ่มเรื่องใหม่ไหม' },
    answers: 'today',
    needs: [],
    load: () => import('../../pages/small/BeninDays.tsx').then((m) => m.BeninDays),
  },
  {
    id: 'hawaiian-night',
    origin: 'native-hawaiian',
    name: { en: 'The nights of the moon in Hawaiʻi', th: 'คืนของดวงจันทร์ในฮาวาย' },
    note: { en: 'What growers and fishers said of tonight', th: 'ชาวสวนและคนหาปลาพูดถึงคืนนี้ว่าอย่างไร' },
    answers: 'today',
    needs: [],
    load: () => import('../../pages/small/HawaiianNight.tsx').then((m) => m.HawaiianNight),
  },
  {
    id: 'vainakh-week',
    origin: 'vainakh',
    name: { en: 'The old Chechen and Ingush week', th: 'วันในสัปดาห์แบบเก่าของชาวเชเชนและอินกุช' },
    note: { en: 'Whose day is today?', th: 'วันนี้เป็นวันของใคร' },
    answers: 'today',
    needs: [],
    load: () => import('../../pages/small/VainakhWeek.tsx').then((m) => m.VainakhWeek),
  },
  // Four old arts rebuilt from their books (J109, docs/world-2026/arts/), each with its own rules file.
  {
    id: 'egypt-days',
    origin: 'ancient-egyptian',
    name: { en: 'The ancient Egyptian book of days', th: 'ตำราวันดีของอียิปต์โบราณ' },
    note: { en: 'Is today good in the morning, at midday and in the evening?', th: 'วันนี้ช่วงไหนดี เช้า กลางวัน หรือเย็น' },
    answers: 'today',
    needs: [],
    load: () => import('../../pages/small/EgyptDays.tsx').then((m) => m.EgyptDays),
  },
  {
    id: 'aztec-day',
    origin: 'nahua',
    name: { en: 'Your day in the Aztec day count', th: 'วันเกิดตามการนับวันของชาวแอซเท็ก' },
    note: { en: 'Was it a lucky day, and which day did families wait for?', th: 'เกิดในวันดีไหม และพ่อแม่สมัยนั้นรอวันไหน' },
    answers: 'birth',
    needs: ['date'],
    load: () => import('../../pages/small/AztecDay.tsx').then((m) => m.AztecDay),
  },
  {
    id: 'babylon-days',
    origin: 'ancient-mesopotamian',
    name: { en: 'Babylonian lucky days', th: 'วันดีของชาวบาบิโลน' },
    note: { en: 'Is today on the list, and what does the month suit?', th: 'วันนี้อยู่ในรายชื่อไหม และเดือนนี้เหมาะกับงานอะไร' },
    answers: 'today',
    needs: [],
    load: () => import('../../pages/small/BabylonDays.tsx').then((m) => m.BabylonDays),
  },
  {
    id: 'eight-stars',
    origin: 'turkic',
    name: { en: 'The Eight Stars', th: 'ดาวแปดดวงของชาวเติร์ก' },
    note: { en: 'Which way not to set out today', th: 'วันนี้ไม่ควรออกเดินทางไปทิศไหน' },
    answers: 'today',
    needs: [],
    load: () => import('../../pages/small/EightStars.tsx').then((m) => m.EightStars),
  },
  {
    id: 'mongolian-seat',
    origin: 'mongolian',
    beside: ['tibetan'],
    name: { en: 'The eight Mongolian seats', th: 'ที่นั่งทั้งแปดของมองโกเลีย' },
    note: { en: 'Which seat is yours until the next Mongolian New Year', th: 'ปีนี้คุณอยู่ที่นั่งไหน จนถึงปีใหม่มองโกเลียครั้งหน้า' },
    answers: 'year',
    needs: ['date'],
    load: () => import('../../pages/small/MongolianSeat.tsx').then((m) => m.MongolianSeat),
  },
]

/** The small arts that answer one question. */
export const smallArtsOn = (question: SmallQuestion, list: readonly SmallArt[] = SMALL_ARTS): SmallArt[] => list.filter((a) => a.answers === question)

/** The same arts with those of the person's own peoples first, each group in the list's order. */
export function yoursFirst(list: readonly SmallArt[], own: readonly OriginId[]): SmallArt[] {
  const yours = (a: SmallArt) => shownWith({ origins: [a.origin] }).some((o) => own.includes(o))
  return [...list.filter(yours), ...list.filter((a) => !yours(a))]
}

/** The parts of the world the arts come from, each with its own of them. */
export const smallRegions = (list: readonly SmallArt[]): { region: Region; arts: SmallArt[] }[] =>
  REGIONS.map((region) => ({ region, arts: list.filter((a) => ORIGINS[a.origin].region === region.id) })).filter((r) => r.arts.length)

/** How many small arts a page other than Short readings shows. */
export const SMALL_MOST = 2

/**
 * The small arts Readings or Year ahead shows for a question: those of the cultures on the page, or of
 * any people when the page shows everything. Two at most; the page links to Short readings for the rest.
 */
export function smallArtsBeside(question: SmallQuestion, cultures: readonly CultureId[], everything: boolean, list: readonly SmallArt[] = SMALL_ARTS): SmallArt[] {
  const fits = (o: OriginId) => everything || cultures.some((c) => c === o || ORIGINS[o].withCultures.includes(c))
  return smallArtsOn(question, list)
    .filter((a) => fits(a.origin) || a.beside?.some((c) => cultures.includes(c)))
    .slice(0, SMALL_MOST)
}
