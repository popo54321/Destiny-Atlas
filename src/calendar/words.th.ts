// Thai words for the shared calendar pages (the Chinese almanac calendar and Good days).
// The English stays in the views and in almanac.ts; these tables hold only what is too long to sit inline.
import { SHORT_DAYS_EN, SHORT_DAYS_TH } from '../i18n/dates.ts'

/** Thai weekday abbreviations, keyed by the English ones the calendar code uses. */
export const WEEKDAY_TH: Record<string, string> = Object.fromEntries(SHORT_DAYS_EN.map((d, i) => [d, SHORT_DAYS_TH[i]]))

/** The 24 solar terms (二十四節氣) in Thai, keyed by their Chinese name. */
export const SOLAR_TERM_TH: Record<string, string> = {
  小寒: 'หนาวน้อย', 大寒: 'หนาวมาก', 立春: 'เริ่มฤดูใบไม้ผลิ', 雨水: 'ฝนแรก', 惊蛰: 'แมลงตื่น', 春分: 'วสันตวิษุวัต',
  清明: 'เช็งเม้ง', 谷雨: 'ฝนบำรุงข้าว', 立夏: 'เริ่มฤดูร้อน', 小满: 'รวงข้าวเริ่มเต่ง', 芒种: 'ข้าวออกรวง', 夏至: 'ครีษมายัน',
  小暑: 'ร้อนน้อย', 大暑: 'ร้อนมาก', 立秋: 'เริ่มฤดูใบไม้ร่วง', 处暑: 'สิ้นร้อน', 白露: 'น้ำค้างขาว', 秋分: 'ศารทวิษุวัต',
  寒露: 'น้ำค้างเย็น', 霜降: 'น้ำค้างแข็ง', 立冬: 'เริ่มฤดูหนาว', 小雪: 'หิมะน้อย', 大雪: 'หิมะมาก', 冬至: 'เหมายัน',
}
