// One line for a day on which ดวงไทย and Indian astrology, asked side by side, say opposite things (ROADMAP J95).
// Both verdicts stay as they are; this only says why they can differ.
import type { Lang } from '../../i18n/lang.ts'
import type { ArtDay } from './types.ts'

const WHY: Record<Lang, string> = {
  en: 'Thai and Indian astrology disagree about this day. The Thai one goes mostly by the weekday and the Thai lunar date, the Indian one by the Moon’s star at the hour. Neither is wrong; follow the one you believe in.',
  th: 'ดวงไทยกับดวงอินเดียมองวันนี้ไม่ตรงกัน ดวงไทยดูวันในสัปดาห์และวันข้างขึ้นข้างแรมเป็นหลัก ดวงอินเดียดูกลุ่มดาวที่ดวงจันทร์อยู่ในชั่วโมงนั้น ไม่มีดวงไหนผิด เลือกดวงที่คุณเชื่อได้เลย',
}

export function thaiIndianSplit(arts: readonly Pick<ArtDay, 'art' | 'grade'>[], lang: Lang): string | null {
  const grade = (art: ArtDay['art']) => arts.find((a) => a.art === art)?.grade
  const [thai, indian] = [grade('thai'), grade('vedic')]
  const good = (g?: string) => g === 'Good' || g === 'Excellent'
  return (good(thai) && indian === 'Avoid') || (good(indian) && thai === 'Avoid') ? WHY[lang] : null
}
