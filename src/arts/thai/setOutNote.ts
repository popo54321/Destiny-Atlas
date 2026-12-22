// ยามอุบากอง on Good days (ROADMAP J66): one line on when to leave home, for trips, a new car and going
// to meet someone. It is told and never counted (ArtDay.notes). The narrow list follows the sources:
// one teacher says the watches are not for weddings and other ceremonies, and nobody should wait for a
// lucky hour to see a doctor or go to court.
import type { Lang } from '../../i18n/lang.ts'
import { WAKING } from '../../core/time/index.ts'
import { hm, type ArtDay, type DayCtx, type DayNote } from '../../calendar/gooddays/types.ts'
import { bothGood, goodByDay, type Watch } from './ubakong.ts'

type Lead = 'trip' | 'car' | 'meet'
/** By the purpose's own id, never the id whose rules it borrows. */
export const SET_OUT_FOR: Record<string, Lead> = {
  travel: 'trip', flight: 'trip', boat: 'trip', roadtrip: 'trip', hiking: 'trip', emigrate: 'trip',
  car: 'car',
  vip: 'meet', pitch: 'meet', interview: 'meet', visitfamily: 'meet',
}

const WORDS: Record<Lang, { lead: Record<Lead, string>; must: Record<Lead, string>; line: (lead: string, best: string, good: string) => string; both: (times: string) => string; two: string }> = {
  en: {
    lead: { trip: 'Set out', car: 'Collect the car', meet: 'Leave home' },
    must: { trip: 'If you have to go on this date', car: 'If you have to collect the car on this date', meet: 'If you have to go on this date' },
    line: (lead, best, good) => `${lead}: ${best} is best, then ${good}.`,
    both: (times) => `${times} is good in both old Thai tables (our own reading of the two).`,
    two: 'The time to leave comes from one old table (ยามอุบากอง), and the best time comes from another, which divides the day differently. If you already have an appointment, keep it.',
  },
  th: {
    lead: { trip: 'ออกเดินทาง', car: 'ออกรถ', meet: 'ออกจากบ้าน' },
    must: { trip: 'ถ้าต้องไปวันนี้', car: 'ถ้าต้องออกรถวันนี้', meet: 'ถ้าต้องไปวันนี้' },
    line: (lead, best, good) => `${lead} ${best} น. ดีที่สุด รองลงมา ${good} น.`,
    both: (times) => `${times} น. ดีทั้งสองตารางเวลาของไทย (แอปเอามาดูรวมกันเอง)`,
    two: 'เวลาออกจากบ้านมาจากตารางหนึ่ง (ยามอุบากอง) ส่วนเวลาดีที่สุดมาจากอีกตาราง ซึ่งแบ่งเวลาคนละแบบ ถ้ามีนัดแล้ว ไปตามนัดได้เลย',
  },
}

/** The day's line, or none for a purpose that has nothing to do with setting out. */
export function setOutNote(ctx: DayCtx, day: Pick<ArtDay, 'grade' | 'slots' | 'best'>): DayNote | null {
  const kind = SET_OUT_FOR[ctx.purpose.id]
  if (!kind) return null
  const w = WORDS[ctx.lang ?? 'en']
  const said = (x: { from: number; to: number }) => `${hm(ctx.daytimeOnly ? Math.max(x.from, WAKING.from) : x.from)}–${hm(x.to)}`
  const { best, good }: { best: Watch; good: Watch } = goodByDay(ctx.date)
  // A good time to leave does not rescue a day to avoid, so the line starts another way and says no more.
  const avoid = day.grade === 'Avoid'
  const both = avoid ? [] : bothGood(ctx.date, day.slots ?? [], ctx.daytimeOnly)
  const longest = [...both].sort((a, b) => b.to - b.from - (a.to - a.from) || a.from - b.from)[0]
  return {
    kind: 'setout',
    text: w.line((avoid ? w.must : w.lead)[kind], said(best), said(good)),
    ...(longest ? { own: w.both(said(longest)) } : {}),
    ...(day.best ? { more: w.two } : {}),
  }
}
