// Korean moving day (J103). The days without the wandering spirit (손 없는 날) are worked out in the Saju
// art's good days; the card names the lunar dates only.
import type { HouseTip } from './types.ts'
import { SRC, b } from './sources.ts'

export const KOREAN_TIPS: readonly HouseTip[] = [
  {
    id: 'korean-rice-cooker',
    names: { en: 'Carry the rice cooker in first', th: 'ยกหม้อหุงข้าวเข้าบ้านก่อน' },
    tradition: 'korean',
    topic: 'moving',
    terms: '밥솥 · 손 없는 날',
    summary: b('Fill the rice cooker with raw rice and carry it into the new home before anything else.', 'ใส่ข้าวสารในหม้อหุงข้าว แล้วยกเข้าบ้านใหม่ก่อนของชิ้นอื่น'),
    belief: b(
      'A full rice pot is a wish for a home that never runs short. Koreans like to move on a day when “son”, a wandering spirit that spoils things, is away: the 9th, 10th, 19th, 20th, 29th and 30th of the lunar month. If the day you want is taken, some carry in the full rice cooker on a good day and count that as the move.',
      'หม้อที่มีข้าวเต็มเป็นการขอให้บ้านไม่ขาดแคลน คนเกาหลีชอบย้ายในวันที่ "ซน" ผีเร่ร่อนที่ชอบทำให้เสียเรื่องไม่อยู่ คือวันที่ 9 10 19 20 29 และ 30 ตามปฏิทินจันทรคติ ถ้าจองวันนั้นไม่ได้ บางคนยกหม้อหุงข้าวเข้าไปก่อนในวันดี แล้วถือว่าย้ายแล้ว',
    ),
    doThis: [b('Take in the rice cooker first, then the boxes.', 'ยกหม้อหุงข้าวเข้าไปก่อน แล้วค่อยขนกล่อง'), b('Bring a small treat to the people next door. Koreans used to share red-bean rice cake.', 'เอาขนมไปฝากห้องข้างๆ คนเกาหลีสมัยก่อนแจกขนมถั่วแดง')],
    avoid: [b('Paying much more just for the date. Movers in Korea charge 10 to 20 per cent extra on those days.', 'จ่ายแพงขึ้นมากเพียงเพราะอยากได้วันนั้น ที่เกาหลีค่าขนย้ายวันแบบนี้แพงขึ้น 10 ถึง 20 เปอร์เซ็นต์')],
    goodDay: 'housewarming',
    sources: [SRC.heraldLuck, SRC.ajdRice],
  },
]
