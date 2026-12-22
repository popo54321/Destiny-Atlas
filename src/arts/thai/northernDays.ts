// Northern Thai (Lanna) days (ROADMAP J57): the weekdays each northern month keeps free of celebrations
// (วันเสีย) and the days Chiang Mai's calendar suggests for weddings (วันหัวเรียงหมอน). Counted only for
// people who chose the north (shared/thaiRegion). The days without cremations (วันเก้ากอง) are only ever
// told, and only for a cremation. Tables, sources and checks: docs/world-2026/arts/lanna/, rules.md as
// corrected by sources.md; words from culture.md. The Tai Lue month count waits (Po, 22 December 2026).
import type { Lang } from '../../i18n/lang.ts'
import { withTerm } from '../../calendar/gooddays/term.ts'
import type { DayCtx, DayNote, Tally } from '../../calendar/gooddays/types.ts'
import { addDays, type YMD } from '../../core/time/index.ts'
import { S } from './thai.ts'

export interface NorthernDay {
  /** The northern month, two ahead of the central one. Both months of a leap year's pair are 10. */
  month: number
  /** วันเสีย: kept free of celebrations. */
  free: boolean
  /** On Chiang Mai's wedding list, and not held back. */
  wedding: boolean
  /** วันพญาวัน, the northern New Year: never วันเสีย, whatever the table says. */
  newYear: boolean
  /** วันเก้ากอง, by Chiang Mai University's calendar or by the other count. */
  noCremation: 'chiangmai' | 'other' | null
}

/** วันเสีย weekdays (0 Sunday) by northern month modulo 4. */
const FREE: readonly (readonly number[])[] = [[3, 5], [0, 1], [2], [4, 6]]
const WEDDING = { waxing: [2, 7, 10, 11, 12, 13], waning: [4, 7, 10, 13, 14] } as const
/**
 * Lunar days by weekday, and by northern month, on which Chiang Mai's calendar leaves its wedding mark off
 * (sources.md section 5). Worked out from its printed days, so good enough for holding a suggestion back
 * and not for warning anyone: never show these or their names.
 */
const HELD_BY_WEEKDAY: readonly (readonly number[])[] = [[12, 1], [11, 4], [10, 6], [9, 9], [8, 5], [7, 3], [6, 7]]
const HELD_BY_MONTH: readonly number[] = [9, 10, 7, 8]

/** The first day of a new จุลศักราช. False at the edge of the library's years. */
function isNewYear(date: YMD): boolean {
  try {
    return S.csOfDay(date) !== S.csOfDay(addDays(date, -1))
  } catch {
    return false
  }
}

export function northernDay(date: YMD): NorthernDay {
  const l = S.toThaiLunar(date)
  const w = S.weekday(date)
  const month = ((l.month + 1) % 12) + 1
  const newYear = isNewYear(date)
  const free = !newYear && FREE[month % 4].includes(w)
  const listed = (WEDDING[l.phase] as readonly number[]).includes(l.day)
  const held = HELD_BY_WEEKDAY[w].includes(l.day) || HELD_BY_MONTH[Math.floor((month - 1) / 3)] === l.day || isNewYear(addDays(date, 1)) || isNewYear(addDays(date, 2))
  // The twelve-day round: 0 is ไจ้ (子), and 1 January 2026 is ไค้ (亥).
  const round = (S.toJdn(date) + 1) % 12
  const noCremation = round === (20 - month) % 12 ? 'chiangmai' : round === (21 - month) % 12 ? 'other' : null
  return { month, free, wedding: listed && !free && !held, newYear, noCremation }
}

/** A day kept free is a firm "no" for these. By the purpose's own id, never through its base. */
export const NORTH_COUNTS: readonly string[] = ['wedding', 'banquet', 'soninlaw', 'engagement', 'housewarming', 'move', 'business', 'car', 'groundbreaking', 'firstpillar', 'beam', 'ordination', 'comingofage', 'babyhair', 'spirithouse']
/** Told and not counted for these. */
export const NORTH_TELLS: readonly string[] = ['marriagereg', 'bridalbed']
/** The wedding list speaks for these. */
export const NORTH_WEDDINGS: readonly string[] = ['wedding', 'banquet', 'soninlaw']

/** Every purpose the setting changes something for. */
export const NORTH_PURPOSES: readonly string[] = [...NORTH_COUNTS, ...NORTH_TELLS]

interface NorthWords {
  free: string
  freeTerm: string
  /** The small grey note in the calendar: the name, and the month it goes by. */
  calendarTerm: (month: number) => string
  wedding: string
  weddingTerm: string
  newYear: string
  usual: string
  register: string
  central: string
  centralSkips: string
  cremation: Record<'chiangmai' | 'other', string>
  cremationSet: string
}
export const NORTH_WORDS: Record<Lang, NorthWords> = {
  en: {
    free: 'Northern custom: no celebrations',
    freeTerm: 'wan sia',
    calendarTerm: (m) => `wan sia, northern month ${m}`,
    wedding: 'Northern calendars suggest this day for weddings',
    weddingTerm: 'wan hua riang mon',
    newYear: 'Today is Phaya Wan, the northern New Year. Northern custom counts it as a good day.',
    usual: 'Everyday life goes on as usual. If you’ve already booked, go ahead. Families differ.',
    register: 'It says nothing about signing the register.',
    central: 'The central books call today good (วันธงชัย), but northern custom keeps it free of celebrations (วันเสีย). If you have older relatives from the north, ask them before you choose.',
    centralSkips: 'Central Thai custom avoids this day. The two count days differently, so go with what your family follows.',
    cremation: {
      chiangmai: 'Chiang Mai University’s calendar leaves this day free of cremations (wan kao kong). Other northern calendars count it differently, so ask the temple or an older relative.',
      other: 'Some northern calendars leave this day free of cremations (wan kao kong). They don’t all count it the same way, so ask the temple or an older relative.',
    },
    cremationSet: 'If the date is already set, it’s fine to keep it.',
  },
  th: {
    free: 'ทางเหนือเว้นงานมงคล',
    freeTerm: 'วันเสีย',
    calendarTerm: (m) => `วันเสีย เดือน ${m} แบบเหนือ`,
    wedding: 'ปฏิทินเหนือแนะนำวันนี้สำหรับงานแต่ง',
    weddingTerm: 'วันหัวเรียงหมอน',
    newYear: 'วันนี้เป็นวันพญาวัน ปีใหม่เมืองของทางเหนือ ถือเป็นวันดี',
    usual: 'ใช้ชีวิตตามปกติได้ ถ้าจองวันไว้แล้วก็จัดได้เลย แต่ละบ้านถือไม่เหมือนกัน',
    register: 'ถ้าไปจดทะเบียนอย่างเดียว ไม่มีข้อไหนพูดถึง',
    central: 'ตำราภาคกลางว่าวันนี้ดี (วันธงชัย) แต่ธรรมเนียมเหนือเว้นงานมงคล (วันเสีย) ถ้ามีญาติผู้ใหญ่ทางเหนือ ลองถามก่อนเลือกวัน',
    centralSkips: 'ธรรมเนียมภาคกลางให้เลี่ยงวันนี้ สองทางนับวันคนละแบบ เลือกตามที่บ้านถือได้เลย',
    cremation: {
      chiangmai: 'ปฏิทินของมหาวิทยาลัยเชียงใหม่เว้นพิธีฌาปนกิจวันนี้ (วันเก้ากอง) ปฏิทินเหนือบางฉบับนับวันต่างกัน ถามวัดหรือผู้ใหญ่ในบ้านได้เลย',
      other: 'ปฏิทินเหนือบางฉบับเว้นพิธีฌาปนกิจวันนี้ (วันเก้ากอง) แต่ละฉบับนับวันต่างกัน ถามวัดหรือผู้ใหญ่ในบ้านได้เลย',
    },
    cremationSet: 'ถ้ากำหนดวันไว้แล้ว จัดตามนั้นได้เลย',
  },
}

/** What the day panel and the Thai calendar say of a day for someone who chose the north. */
export function northSaid(date: YMD, lang: Lang): { text: string; term?: string } | null {
  const n = northernDay(date)
  const w = NORTH_WORDS[lang]
  return n.free ? { text: w.free, term: w.calendarTerm(n.month) } : n.newYear ? { text: w.newYear } : null
}

/** Told to anyone choosing a cremation day, unless they follow Isan. Never counted, and no reason given. */
export function cremationNote(ctx: DayCtx): DayNote | null {
  if (ctx.purpose.id !== 'cremation') return null
  const by = northernDay(ctx.date).noCremation
  const w = NORTH_WORDS[ctx.lang ?? 'en']
  return by && { kind: 'cremation', text: `${w.cremation[by]} ${w.cremationSet}` }
}

/** Counts the northern day into `t` for its purposes and returns what to tell. `rules` are the central books' for the day. */
export function countNorth(ctx: DayCtx, t: Tally, rules: S.ThaiDayRules, victory: boolean): DayNote | null {
  const id = ctx.purpose.id
  const tells = NORTH_TELLS.includes(id)
  if (!tells && !NORTH_COUNTS.includes(id)) return null
  const n = northernDay(ctx.date)
  const lang = ctx.lang ?? 'en'
  const w = NORTH_WORDS[lang]
  const line = (text: string, term: string) => (ctx.plain ? withTerm(text, term) : `${text} (${term})`)
  if (n.free) {
    if (tells) return { kind: 'north', text: `${w.free} (${w.freeTerm})${lang === 'en' ? '.' : ''} ${id === 'marriagereg' ? w.register : w.usual}` }
    t.block(line(w.free, w.freeTerm))
    return { kind: 'north', text: w.usual, ...(victory ? { more: w.central } : {}) }
  }
  const told: string[] = []
  if (n.newYear) told.push(w.newYear)
  if (n.wedding && NORTH_WEDDINGS.includes(id)) {
    // The central list (ดิถีเรียงหมอน) has given its two points already on the days both name: one of the two counts.
    t.good(rules.riangmon ? 0 : 2, line(w.wedding, w.weddingTerm))
    const l = S.toThaiLunar(ctx.date)
    if (ctx.weekday === 3 || l.day === 7 || l.holyDay || rules.bans.length || rules.kala.some((k) => k === 'ubat' || k === 'lokawinat')) told.push(w.centralSkips)
  }
  return told.length ? { kind: 'north', text: told.join(' ') } : null
}
