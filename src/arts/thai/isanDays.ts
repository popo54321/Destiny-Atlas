// Isan วันจม and วันฟู (ROADMAP J66): in each lunar month one weekday the Isan books keep free of
// celebrations and one they like for them. Counted only for people who chose Isan (shared/thaiRegion);
// for everyone else nothing about them is shown, since the calendars most people use give the same two
// words to other days, often the opposite ones. The table, its sources and the clash are in
// docs/world-2026/arts/thaimore/rules.md section 3 and sources.md section 5. Always name the book.
import type { Lang } from '../../i18n/lang.ts'
import { withTerm } from '../../calendar/gooddays/term.ts'
import type { DayCtx, DayNote, Tally } from '../../calendar/gooddays/types.ts'
import type { YMD } from '../../core/time/index.ts'
import { S } from './thai.ts'

export type IsanDay = 'chom' | 'fu'

/** The weekday (0 Sunday) of วันจม by lunar month, 1 to 12, counted as central Thailand counts them. */
const CHOM: readonly number[] = [5, 6, 0, 1, 2, 3, 4, 0, 1, 2, 3, 4]
/** And of วันฟู, always three days after. */
const FU: readonly number[] = [1, 2, 3, 4, 5, 6, 0, 3, 4, 5, 6, 0]

/** A second eighth month counts as the eighth. No source says so: it is what the app's textbook rules do. */
export function isanDay(date: YMD): IsanDay | null {
  const month = S.toThaiLunar(date).month
  const w = S.weekday(date)
  return CHOM[month - 1] === w ? 'chom' : FU[month - 1] === w ? 'fu' : null
}

/** Counted for these: วันจม is a firm "no", วันฟู adds a little. By the purpose's own id. */
export const ISAN_COUNTS: readonly string[] = ['wedding', 'banquet', 'soninlaw', 'engagement', 'housewarming', 'move', 'groundbreaking', 'firstpillar', 'beam', 'business', 'ordination']
/** Told and not counted for these. */
export const ISAN_TELLS: readonly string[] = ['car', 'comingofage', 'babyhair', 'spirithouse', 'marriagereg', 'bridalbed']

/** Every purpose the Isan days have a word on. */
export const ISAN_PURPOSES: readonly string[] = [...ISAN_COUNTS, ...ISAN_TELLS]

interface IsanWords {
  day: Record<IsanDay, string>
  term: Record<IsanDay, string>
  usual: string
  central: string
  centralSkips: string
}
export const ISAN_WORDS: Record<Lang, IsanWords> = {
  en: {
    day: { chom: 'Isan custom: no celebrations', fu: 'Isan custom: good for celebrations' },
    term: { chom: 'wan chom, by the Isan books', fu: 'wan fu, by the Isan books' },
    usual: 'Everyday life goes on as usual. If you’ve already booked, go ahead. Families differ.',
    central: 'The central books call today good (วันธงชัย). The Isan books skip it for celebrations (วันจม). Go by the one your family follows.',
    centralSkips: 'The Isan books call today good (วันฟู). The central books skip it for celebrations. If the two families follow different books, another day may be easier for everyone.',
  },
  th: {
    day: { chom: 'ตำราอีสาน: เว้นงานมงคล', fu: 'ตำราอีสาน: เหมาะกับงานมงคล' },
    term: { chom: 'วันจม ตามตำราอีสาน', fu: 'วันฟู ตามตำราอีสาน' },
    usual: 'ใช้ชีวิตตามปกติได้ ถ้าจองวันไว้แล้วก็จัดได้เลย แต่ละบ้านถือไม่เหมือนกัน',
    central: 'ตำราภาคกลางว่าวันนี้ดี (วันธงชัย) ส่วนตำราอีสานให้เว้นงานมงคล (วันจม) ใช้ตำราที่บ้านคุณถือได้เลย',
    centralSkips: 'ตำราอีสานว่าวันนี้ดี (วันฟู) ส่วนตำราภาคกลางให้เว้นงานมงคล ถ้าสองครอบครัวถือคนละแบบ เลือกวันอื่นจะสบายใจกว่า',
  },
}

/** Counts the Isan day into `t` for its purposes and returns what to tell. Called last among the day rules, so `t.blocked` is the central books' own ban. */
export function countIsan(ctx: DayCtx, t: Tally, victory: boolean): DayNote | null {
  const counts = ISAN_COUNTS.includes(ctx.purpose.id)
  if (!counts && !ISAN_TELLS.includes(ctx.purpose.id)) return null
  const day = isanDay(ctx.date)
  if (!day) return null
  const lang = ctx.lang ?? 'en'
  const w = ISAN_WORDS[lang]
  const named = `${w.day[day]} (${w.term[day]})${lang === 'en' ? '.' : ''}`
  if (!counts) return { kind: 'isan', text: day === 'chom' ? `${named} ${w.usual}` : named }
  const line = ctx.plain ? withTerm(w.day[day], w.term[day]) : `${w.day[day]} (${w.term[day]})`
  if (day === 'fu') {
    // It never lifts a ban of the central books: when both speak, say how to choose.
    const banned = t.blocked
    t.good(1, line)
    return banned ? { kind: 'isan', text: w.centralSkips } : null
  }
  t.block(line)
  return { kind: 'isan', text: w.usual, ...(victory ? { more: w.central } : {}) }
}
