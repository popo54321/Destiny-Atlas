// Plain words for the Japanese calendar's day cells and day detail (ROADMAP 8e):
// the six-day luck cycle (六曜) and the special days as a short everyday word, so a
// cell reads without knowing the kanji. The kanji stay as small grey notes.
import type { Lang, Tr } from '../../i18n/lang.ts'

/** 六曜 as two or three words for a day cell. */
export const ROKUYO_SHORT: Record<string, { word: Tr; tone: 'good' | 'bad' | '' }> = {
  大安: { word: { en: 'Lucky all day', th: 'ดีทั้งวัน' }, tone: 'good' },
  赤口: { word: { en: 'Only noon is good', th: 'ดีแค่ตอนเที่ยง' }, tone: 'bad' },
  先勝: { word: { en: 'Act early', th: 'ดีช่วงเช้า' }, tone: '' },
  友引: { word: { en: 'Good for parties', th: 'ดีกับงานฉลอง' }, tone: '' },
  先負: { word: { en: 'Best after noon', th: 'ดีช่วงบ่าย' }, tone: '' },
  仏滅: { word: { en: 'Least lucky', th: 'โชคน้อยสุด' }, tone: 'bad' },
}

/** The special days as one or two words for a day cell. */
export const MARK_SHORT: Record<string, Tr> = {
  天赦日: { en: 'Best day', th: 'ดีที่สุด' },
  一粒万倍日: { en: 'Things grow', th: 'ทวีคูณ' },
  寅の日: { en: 'Money returns', th: 'เงินวนกลับ' },
  巳の日: { en: 'Money, arts', th: 'เงิน ศิลปะ' },
  己巳の日: { en: 'Big money luck', th: 'โชคเงินแรง' },
  不成就日: { en: 'Plans fail', th: 'ไม่สำเร็จ' },
  三隣亡: { en: 'No building', th: 'งดก่อสร้าง' },
}

/** Thai for the six-day cycle (六曜), same keys as ROKUYO_TEXT. */
export const ROKUYO_TH: Record<string, { en: string; text: string }> = {
  大安: { en: 'สงบสุขใหญ่', text: 'ดีทั้งวัน เป็นวันยอดนิยมสำหรับแต่งงาน เปิดร้าน และย้ายบ้าน' },
  赤口: { en: 'ปากแดง', text: 'ไม่ดี ยกเว้นช่วงเที่ยง (11 ถึง 13 นาฬิกา) ระวังไฟ ของมีคม และการทะเลาะ' },
  先勝: { en: 'ชนะก่อน', text: 'ดีช่วงเช้า ไม่ดีช่วงบ่าย ทำอะไรให้ทำแต่เช้า' },
  友引: { en: 'ดึงเพื่อน', text: 'ดีช่วงเช้าและเย็น ไม่ดีตอนเที่ยง เหมาะกับงานฉลอง คนมักเลี่ยงจัดงานศพ' },
  先負: { en: 'แพ้ก่อน', text: 'ไม่ดีช่วงเช้า ช่วงบ่ายใช้ได้ อยู่เงียบ ๆ และรอจังหวะ' },
  仏滅: { en: 'วันพระพุทธเจ้าดับขันธ์', text: 'วันที่โชคน้อยที่สุด เลี่ยงงานฉลองและการเริ่มเรื่องใหม่' },
}
/** Thai for the special days, same keys as MARK_TEXT. */
export const MARK_TH: Record<string, { en: string; text: string }> = {
  天赦日: { en: 'วันสวรรค์อภัย', text: 'วันที่ดีที่สุดในปฏิทิน มีไม่กี่วันต่อปี เริ่มอะไรวันนี้ก็ราบรื่น' },
  一粒万倍日: { en: 'เมล็ดเดียวงอกเป็นหมื่น', text: 'เริ่มอะไรไว้จะงอกเงยหลายเท่า เหมาะกับเปิดร้าน เริ่มออม หรือซื้อกระเป๋าเงิน แต่หนี้ที่ยืมก็งอกเงยเหมือนกัน' },
  寅の日: { en: 'วันเสือ', text: 'เงินที่จ่ายออกไปจะวนกลับมา เหมาะกับเดินทางและซื้อของ' },
  巳の日: { en: 'วันงู', text: 'วันของเทพีเบ็นไซเท็น เทพแห่งเงินและศิลปะ เหมาะกับเรื่องเงิน ดนตรี และการเรียน' },
  己巳の日: { en: 'วันงูดิน', text: 'วันงูที่แรงที่สุด มีทุก 60 วัน โชคดีมากเรื่องเงิน' },
  不成就日: { en: 'วันไม่สำเร็จ', text: 'เริ่มอะไรไว้มักไม่เป็นผล เลี่ยงการเริ่มเรื่องใหม่และเซ็นสัญญา' },
  三隣亡: { en: 'หายนะสามบ้าน', text: 'คนเลี่ยงงานก่อสร้างและย้ายบ้านในวันนี้' },
}
export interface NineStarCalendarWords {
  art: string
  you: { good: string; bad: string; neutral: string }
  dayStar: string
  sixDay: string
}

const EN: NineStarCalendarWords = {
  art: 'Japanese calendar',
  you: {
    good: 'the day’s star supports yours, so things go smoothly for you.',
    bad: 'the day’s star presses on yours: expect some friction and go gently.',
    neutral: 'the day’s star neither helps nor hinders you much.',
  },
  dayStar: 'Day star',
  sixDay: 'Six-day luck cycle',
}

const TH: NineStarCalendarWords = {
  art: 'ปฏิทินญี่ปุ่น',
  you: {
    good: 'ดาวประจำวันหนุนดาวของคุณ วันนี้ทำอะไรก็ลื่น',
    bad: 'ดาวประจำวันกดดาวของคุณ อาจมีเรื่องขัดใจ ทำอะไรให้ใจเย็น',
    neutral: 'ดาวประจำวันไม่ค่อยช่วยและไม่ค่อยขวางคุณ',
  },
  dayStar: 'ดาวประจำวัน',
  sixDay: 'รอบโชคหกวัน',
}

export const NS_CAL: Record<Lang, NineStarCalendarWords> = { en: EN, th: TH }
