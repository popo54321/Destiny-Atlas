// Tuesdays and Saturdays on Good days (ROADMAP J80): the days of the two harsh planets, which the books
// don't choose for happy events. Told, never counted (ArtDay.notes): many families go ahead on them.
// Sources: พลูหลวง, การให้ฤกษ์ฉบับง่าย, p. 2 ("วันอังคารกับวันเสาร์ เป็นวันของดาวบาปเคราะห์ ไม่นิยมให้ฤกษ์มงคล");
// hora.in.th/reuk, which lets วันธงชัย or วันอธิบดี cancel it.
import { ruleId } from '../../calendar/purposes.ts'
import type { DayCtx, DayNote } from '../../calendar/gooddays/types.ts'
import type { Grade } from '../../core/tone/index.ts'
import type { S } from './thai.ts'

/** Happy events, by the purpose's own id. */
export const HAPPY_EVENTS: readonly string[] = ['wedding', 'engagement', 'proposal', 'marriagereg', 'banquet', 'soninlaw', 'move', 'housewarming', 'moveoffice', 'groundbreaking', 'firstpillar', 'business', 'signboard', 'car', 'ordination', 'shrine', 'spirithouse']

const TEXT = {
  en: 'The old Thai books don’t choose Tuesdays or Saturdays for happy events. If your family keeps this rule, pick another day. (It isn’t counted in the rating.)',
  th: 'ตำราไทยไม่นิยมจัดงานมงคลวันอังคารกับวันเสาร์ ถ้าที่บ้านถือ เลือกวันอื่นดีกว่า (ไม่คิดเป็นคะแนน)',
}

export function weekdayNote(ctx: DayCtx, grade: Grade, kala: readonly S.KalaKey[]): DayNote | null {
  if ((ctx.weekday !== 2 && ctx.weekday !== 6) || !HAPPY_EVENTS.includes(ctx.purpose.id)) return null
  // A day to avoid has a bigger reason, and the Saturday rule for a new home already has its own line.
  if (grade === 'Avoid' || (ctx.weekday === 6 && ruleId(ctx.purpose) === 'move')) return null
  if (kala.includes('thongchai') || kala.includes('athibodi')) return null
  return { kind: 'weekday', text: TEXT[ctx.lang ?? 'en'] }
}
