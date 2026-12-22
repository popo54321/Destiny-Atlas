// Plain words for the Japanese calendar's day cells and day detail (ROADMAP 8e):
// the six-day luck cycle (六曜) and the special days as a short everyday word, so a
// cell reads without knowing the kanji. The kanji stay as small grey notes.
import type { Lang, Tr } from '../../i18n/lang.ts'
import type { Choku, Mark, Rokuyo, Spell } from './almanac.ts'

/** 六曜 as two or three words for a day cell. */
export const ROKUYO_SHORT: Record<string, { word: Tr; tone: 'good' | 'bad' | '' }> = {
  大安: { word: { en: 'Lucky all day', th: 'ดีทั้งวัน' }, tone: 'good' },
  赤口: { word: { en: 'Only noon is good', th: 'ดีแค่ตอนเที่ยง' }, tone: 'bad' },
  先勝: { word: { en: 'Act early', th: 'ดีช่วงเช้า' }, tone: '' },
  友引: { word: { en: 'Good for parties', th: 'ดีกับงานฉลอง' }, tone: '' },
  先負: { word: { en: 'Best after noon', th: 'ดีช่วงบ่าย' }, tone: '' },
  仏滅: { word: { en: 'Least lucky', th: 'ควรเลี่ยง' }, tone: 'bad' },
}

/** The special days as one or two words for a day cell. */
export const MARK_SHORT: Record<string, Tr> = {
  天赦日: { en: 'Best day', th: 'ดีที่สุด' },
  一粒万倍日: { en: 'Things grow', th: 'งอกเงยหลายเท่า' },
  寅の日: { en: 'Money returns', th: 'เงินกลับมา' },
  巳の日: { en: 'Money, arts', th: 'เงิน ศิลปะ' },
  己巳の日: { en: 'Big money luck', th: 'โชคเงินแรง' },
  不成就日: { en: 'Plans fail', th: 'ไม่สำเร็จ' },
  三隣亡: { en: 'No building', th: 'งดก่อสร้าง' },
  甲子の日: { en: 'New round, wealth', th: 'โชคเรื่องเงิน' },
  鬼宿日: { en: '28-day lucky day', th: 'วันดีรอบ 28 วัน' },
}

/** A word short enough for a day on a phone (the month grid), and what it means for the list under the grid. */
export interface GridWord {
  word: Tr
  means: Tr
}

/** 六曜 on the month grid, beside its kanji. */
export const ROKUYO_WORD: Record<Rokuyo, GridWord> = {
  大安: { word: { en: 'Lucky', th: 'ดี' }, means: { en: 'good all day', th: 'ดีทั้งวัน' } },
  赤口: { word: { en: 'Noon', th: 'เที่ยง' }, means: { en: 'only the hours around noon are good', th: 'ดีแค่ช่วงเที่ยง' } },
  先勝: { word: { en: 'Early', th: 'เช้า' }, means: { en: 'do things before noon', th: 'ทำก่อนเที่ยงดีกว่า' } },
  友引: { word: { en: 'Party', th: 'ฉลอง' }, means: { en: 'good for a party, never for a funeral', th: 'ดีกับงานฉลอง ห้ามจัดงานศพ' } },
  先負: { word: { en: 'Late', th: 'บ่าย' }, means: { en: 'wait until after noon', th: 'รอหลังเที่ยงดีกว่า' } },
  仏滅: { word: { en: 'Avoid', th: 'ไม่ดี' }, means: { en: 'the least lucky day, put off celebrations', th: 'วันที่โชคน้อยที่สุด งานฉลองให้เลื่อนไปก่อน' } },
}

/** The special days worth a label on the month grid, in the order they win the one place. */
export const MARK_WORD: Partial<Record<Mark, GridWord & { good: boolean }>> = {
  天赦日: { word: { en: 'Best day', th: 'ดีที่สุด' }, means: { en: 'the luckiest day of the calendar', th: 'วันที่ดีที่สุดในปฏิทิน' }, good: true },
  不成就日: { word: { en: 'No start', th: 'งดเริ่ม' }, means: { en: 'what you start comes to nothing', th: 'เริ่มอะไรก็มักไม่สำเร็จ' }, good: false },
  一粒万倍日: { word: { en: 'Grow', th: 'งอกเงย' }, means: { en: 'what you start grows, and so do debts', th: 'เริ่มอะไรก็งอกเงย หนี้ก็ด้วย' }, good: true },
  己巳の日: { word: { en: 'Money', th: 'เงิน' }, means: { en: 'the strongest day for money luck', th: 'วันโชคเรื่องเงินที่แรงที่สุด' }, good: true },
  甲子の日: { word: { en: 'Wealth', th: 'รวย' }, means: { en: 'the day of the god of wealth', th: 'วันของเทพเจ้าแห่งโชคลาภ' }, good: true },
}

/** The other special days in one short word, for a cell of the Japanese calendar. */
const MARK_CELL: Partial<Record<Mark, Tr>> = {
  鬼宿日: { en: 'Lucky', th: 'วันดี' },
  三隣亡: { en: 'No build', th: 'งดสร้าง' },
  寅の日: { en: 'Travel', th: 'เดินทาง' },
  巳の日: { en: 'Arts', th: 'ศิลปะ' },
}
export const cellWord = (m: Mark): Tr => MARK_WORD[m]?.word ?? MARK_CELL[m] ?? MARK_SHORT[m]

/** The spells of several days as a few words, for the day's panel. */
export const SPELL_SHORT: Record<Spell, Tr> = {
  天一天上: { en: 'All directions open', th: 'ไปได้ทุกทิศ' },
  大犯土: { en: 'No digging', th: 'งดขุดดิน' },
  小犯土: { en: 'No digging', th: 'งดขุดดิน' },
  土用: { en: 'Leave the ground alone', th: 'อย่ายุ่งกับดิน' },
}

/** Thai for the six-day cycle (六曜), same keys as ROKUYO_TEXT. */
export const ROKUYO_TH: Record<string, { en: string; text: string }> = {
  大安: { en: 'สงบสุขใหญ่', text: 'ดีทั้งวัน เป็นวันยอดนิยมสำหรับแต่งงาน เปิดร้าน และย้ายบ้าน' },
  赤口: { en: 'ปากแดง', text: 'ไม่ดี ยกเว้นช่วงเที่ยง (11 ถึง 13 นาฬิกา) ระวังไฟ ของมีคม และการทะเลาะ' },
  先勝: { en: 'ชนะก่อน', text: 'ดีช่วงเช้า ไม่ดีช่วงบ่าย ทำอะไรให้ทำแต่เช้า' },
  友引: { en: 'ดึงเพื่อน', text: 'ดีช่วงเช้าและเย็น ไม่ดีตอนเที่ยง เหมาะกับงานฉลอง คนมักเลี่ยงจัดงานศพ' },
  先負: { en: 'แพ้ก่อน', text: 'ไม่ดีช่วงเช้า ช่วงบ่ายใช้ได้ อยู่เงียบๆ และรอจังหวะ' },
  仏滅: { en: 'วันบุทสึเมตสึ', text: 'วันที่โชคน้อยที่สุด เลี่ยงงานฉลองและการเริ่มเรื่องใหม่' },
}
/** Thai for the special days, same keys as MARK_TEXT. */
export const MARK_TH: Record<string, { en: string; text: string }> = {
  天赦日: { en: 'วันสวรรค์อภัย', text: 'วันที่ดีที่สุดในปฏิทิน มีไม่กี่วันต่อปี เริ่มอะไรวันนี้ก็ราบรื่น' },
  一粒万倍日: { en: 'เมล็ดเดียวงอกเป็นหมื่น', text: 'เริ่มอะไรไว้จะงอกเงยหลายเท่า เหมาะกับเปิดร้าน เริ่มออม หรือซื้อกระเป๋าเงิน แต่หนี้ที่ยืมก็งอกเงยเหมือนกัน' },
  寅の日: { en: 'วันเสือ', text: 'เงินที่จ่ายออกไปจะวนกลับมา เหมาะกับเดินทางและซื้อของ' },
  巳の日: { en: 'วันงู', text: 'วันของเทพีเบ็นไซเท็น เทพแห่งเงินและศิลปะ เหมาะกับเรื่องเงิน ดนตรี และการเรียน' },
  己巳の日: { en: 'วันงูดิน', text: 'วันงูที่แรงที่สุด มีทุก 60 วัน โชคดีมากเรื่องเงิน' },
  不成就日: { en: 'วันไม่สำเร็จ', text: 'เริ่มอะไรไว้มักไม่เป็นผล เลี่ยงการเริ่มเรื่องใหม่และเซ็นสัญญา' },
  三隣亡: { en: 'วันงดก่อสร้าง', text: 'คนญี่ปุ่นเลี่ยงงานก่อสร้างและย้ายบ้านในวันนี้' },
  甲子の日: { en: 'วันชวด', text: 'วันของไดโกกุเท็น เทพเจ้าแห่งโชคลาภ และเป็นวันแรกของรอบ 60 วัน เหมาะกับเริ่มเรื่องใหม่หรือไปไหว้ศาลของท่าน' },
  鬼宿日: { en: 'วันยักษ์อยู่บ้าน', text: 'ยักษ์อยู่บ้าน ไม่ออกมารบกวนใคร ทำอะไรก็ดีเกือบทุกเรื่อง แต่หลายคนยังเลี่ยงงานแต่ง' },
}
/** Thai for the spells of several days, same keys as SPELL_TEXT. */
export const SPELL_TH: Record<Spell, { en: string; text: string }> = {
  天一天上: { en: 'เทพผู้เฝ้าทิศขึ้นสวรรค์', text: 'ช่วง 16 วันนี้เทพผู้เฝ้าทิศกลับขึ้นสวรรค์ จึงไม่มีทิศไหนต้องห้ามเพราะเทพองค์นี้ ปฏิทินโบราณเลี่ยงงานแต่งในช่วงนี้' },
  大犯土: { en: 'ช่วงงดขุดดิน (รอบใหญ่)', text: 'สัปดาห์ที่ปล่อยดินให้พัก งานขุดดิน ขุดบ่อ ทำหลุมศพ และปลูกต้นไม้ให้เลื่อนไปก่อน' },
  小犯土: { en: 'ช่วงงดขุดดิน (รอบเล็ก)', text: 'อีกสัปดาห์ที่ปล่อยดินให้พัก งานขุดดิน ขุดบ่อ ทำหลุมศพ และปลูกต้นไม้ให้เลื่อนไปก่อน' },
  土用: { en: 'ช่วงของเทพเจ้าแห่งดิน', text: 'ราว 18 วันก่อนขึ้นฤดูใหม่ งานขุดดิน เทฐานราก ลงเสาแรก และฉาบผนังให้เลื่อนไปก่อน' },
}
/** Thai for the twelve day officers, same keys as CHOKU_TEXT. */
export const CHOKU_TH: Record<Choku, { en: string; text: string }> = {
  建: { en: 'ตั้ง', text: 'ดีกับยกโครงบ้าน เปิดธุรกิจ งานแต่ง และออกทริป แต่อย่าขุดดิน' },
  除: { en: 'ล้าง', text: 'ดีกับหว่านเมล็ด ขุดบ่อ และหาหมอ แต่ไม่ดีกับงานแต่ง' },
  満: { en: 'เต็ม', text: 'ดีกับย้ายบ้าน เดินทาง งานแต่ง และก่อสร้าง' },
  平: { en: 'ราบ', text: 'ดีกับปรับพื้นที่ ลงเสา ย้ายบ้าน และงานแต่ง' },
  定: { en: 'ลงตัว', text: 'ดีกับย้ายบ้าน งานแต่ง และซื้อขาย แต่ไม่ดีกับงานก่อสร้าง' },
  執: { en: 'ถือไว้', text: 'ดีกับงานแต่ง หว่านเมล็ด และแต่งบ้าน แต่อย่าจัดการเรื่องเงิน' },
  破: { en: 'แตก', text: 'ดีแค่เรื่องคดีความ อย่าก่อสร้าง ย้ายบ้าน หรือจัดงานแต่ง' },
  危: { en: 'อันตราย', text: 'อย่าทำเรื่องเสี่ยง ตำราเก่าให้ทำได้แค่หมักสาเก' },
  成: { en: 'สำเร็จ', text: 'ดีกับงานหมั้น งานแต่ง เปิดร้าน ก่อสร้าง และย้ายบ้าน แต่อย่าฟ้องร้อง' },
  収: { en: 'เก็บ', text: 'ดีกับเก็บเกี่ยว ซื้อของ และสร้างบ้านใหม่ แต่ไม่ดีกับงานแต่ง' },
  開: { en: 'เปิด', text: 'ดีกับงานแต่ง ขุดบ่อ และแต่งบ้าน แต่ไม่ดีกับงานศพ' },
  閉: { en: 'ปิด', text: 'ดีกับเก็บเงินและทำหลุมศพ แต่ไม่ดีกับเดินทางและแต่งบ้าน' },
}
export interface NineStarCalendarWords {
  art: string
  you: { good: string; bad: string; neutral: string }
  dayStar: string
  sixDay: string
  building: string
  leap: string
  more: (n: number) => string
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
  building: 'In the old almanac',
  leap: 'leap ',
  more: (n) => `+${n} more`,
}

const TH: NineStarCalendarWords = {
  art: 'ปฏิทินญี่ปุ่น',
  you: {
    good: 'ดาวประจำวันหนุนดาวของคุณ วันนี้ทำอะไรก็ราบรื่น',
    bad: 'ดาวประจำวันกดดาวของคุณ อาจมีเรื่องขัดใจ ทำอะไรให้ใจเย็น',
    neutral: 'ดาวประจำวันไม่ค่อยช่วยและไม่ค่อยขวางคุณ',
  },
  dayStar: 'ดาวประจำวัน',
  sixDay: 'รอบโชคหกวัน',
  building: 'ปฏิทินโบราณว่า',
  leap: 'เดือนซ้ำ ',
  more: (n) => `อีก ${n}`,
}

export const NS_CAL: Record<Lang, NineStarCalendarWords> = { en: EN, th: TH }
