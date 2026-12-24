// What to watch for each birth day's stem, in one short Thai line: the readings' own points without the
// advice that follows them there, which made a flag as long as a paragraph. The English texts are cut at
// their semicolon instead (systems/flagLine.ts); Thai has no such mark. Used by Bazi and Saju.
import type { Stem } from '../../core/ganzhi/index.ts'

export const STEM_CARE_TH: Record<Stem, string> = {
  甲: 'ดื้อและยอมเปลี่ยนยาก',
  乙: 'พึ่งคนอื่นมากไป หรือยอมเพื่อรักษาบรรยากาศ',
  丙: 'รับปากเกินตัว และเบื่อเมื่อไม่มีใครสนใจแล้ว',
  丁: 'อารมณ์ขึ้นลงตามสิ่งรอบตัวได้ง่าย',
  戊: 'ยึดความคิดตัวเองและลงมือช้า',
  己: 'รับภาระมากไปและกังวลเก่ง',
  庚: 'พูดแรงหรือห้วน',
  辛: 'น้อยใจง่ายเวลามีคนติหรือพูดจาไม่ดีด้วย',
  壬: 'อยู่ไม่สุขและทำหลายอย่างพร้อมกันเกินไป',
  癸: 'เก็บตัวและท้อใจง่าย',
}
