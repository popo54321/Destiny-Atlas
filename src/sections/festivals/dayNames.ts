// The names of single days, for the festivals whose days differ and the holy
// days that come several times a year (dates.ts). Plain words first, the
// tradition's own name in brackets.
import type { Both } from '../content.types.ts'
import { b } from './sources.ts'

export const CNY_DAYS = [b('New Year shopping', 'วันจ่ายตรุษจีน'), b('New Year’s Eve offerings', 'วันไหว้ตรุษจีน'), b('Chinese New Year’s Day', 'วันตรุษจีน')]
export const SEOLLAL_DAYS = [b('Seollal eve', 'วันก่อนซอลลัล'), b('Seollal', 'ซอลลัล'), b('Day after Seollal', 'วันหลังซอลลัล')]
export const CHUSEOK_DAYS = [b('Chuseok eve', 'วันก่อนชูซ็อก'), b('Chuseok', 'ชูซ็อก'), b('Day after Chuseok', 'วันหลังชูซ็อก')]
export const PONGAL_DAYS = [b('Bhogi, clearing out the old', 'โภคี วันทิ้งของเก่า'), b('Pongal, thanks to the Sun', 'โปงกัล วันขอบคุณพระอาทิตย์'), b('Mattu Pongal, thanks to the cattle', 'มัตตุโปงกัล วันขอบคุณวัวควาย'), b('Kaanum Pongal, visiting day', 'กาณุมโปงกัล วันเยี่ยมญาติ')]
export const CHHATH_DAYS = [b('Chhath: bathing day', 'ฉัฐ วันอาบน้ำชำระกาย'), b('Chhath: fasting day', 'ฉัฐ วันอดอาหาร'), b('Chhath: evening offering', 'ฉัฐ วันบูชาพระอาทิตย์ตก'), b('Chhath: dawn offering', 'ฉัฐ วันบูชาพระอาทิตย์ขึ้น')]
export const EASTER_DAYS = [b('Good Friday', 'กู๊ดฟรายเดย์'), b('Holy Saturday', 'วันเสาร์ศักดิ์สิทธิ์'), b('Easter Sunday', 'วันอีสเตอร์'), b('Easter Monday', 'อีสเตอร์มันเดย์')]
export const MIDSUMMER_DAYS = [b('Midsummer Eve', 'คืนก่อนมิดซัมเมอร์'), b('Midsummer Day', 'วันมิดซัมเมอร์')]
export const YEAR_END_DAYS = [b('New Year’s Eve', 'คืนส่งท้ายปี'), b('New Year’s Day', 'วันขึ้นปีใหม่')]

export const SAMBOK_NAMES = [b('First hot day (Chobok)', 'วันร้อนที่ 1 (โชบก)'), b('Second hot day (Jungbok)', 'วันร้อนที่ 2 (จุงบก)'), b('Last hot day (Malbok)', 'วันร้อนสุดท้าย (มัลบก)')]
export const WEALTH_NAMES = [b('Welcoming the God of Wealth on New Year’s night', 'ไหว้รับไฉ่ซิงเอี๊ยคืนตรุษจีน'), b('Day of the God of Wealth', 'วันเทพเจ้าโชคลาภ')]
export const GUANYIN_NAMES = [b('Guanyin’s birthday', 'วันประสูติเจ้าแม่กวนอิม'), b('Guanyin’s enlightenment', 'วันบรรลุธรรมเจ้าแม่กวนอิม'), b('Guanyin takes vows', 'วันออกบวชเจ้าแม่กวนอิม')]
export const GUANYU_NAMES = [b('Guan Yu’s day in Taiwan', 'วันเทพเจ้ากวนอู (ไต้หวัน)'), b('Guan Yu’s birthday', 'วันประสูติเทพเจ้ากวนอู')]

/** วันพระ by the Moon: "Holy day, waxing 8". */
export const thaiHolyName = (waxing: boolean, day: number): Both =>
  waxing ? (day === 15 ? b('Holy day at the full moon', 'วันพระ ขึ้น 15 ค่ำ') : b('Holy day at the first half moon', 'วันพระ ขึ้น 8 ค่ำ')) : day === 8 ? b('Holy day at the last half moon', 'วันพระ แรม 8 ค่ำ') : b('Holy day at the new moon', `วันพระ แรม ${day} ค่ำ`)

/** 初一 and 十五 of a Chinese month: "1st of the 3rd Chinese month". */
export const chineseDayName = (month: number, day: number, leap: boolean): Both => {
  const nth = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'][month - 1]
  return b(`${day === 1 ? '1st' : '15th'} of the ${nth} Chinese month${leap ? ' (the extra one)' : ''}`, `วันที่ ${day} เดือน ${month} จีน${leap ? ' (เดือนที่เพิ่มมา)' : ''}`)
}

const ek = (en: string, th: string) => b(`${en} Ekadashi`, `เอกาทศี ${th}`)
/** The name of each Ekadashi by lunar month (0 Chaitra, new moon to new moon): the growing Moon's, then the shrinking Moon's. */
export const EKADASHI_NAMES: readonly (readonly [Both, Both])[] = [
  [ek('Kamada', 'กามทา'), ek('Varuthini', 'วรูถินี')],
  [ek('Mohini', 'โมหินี'), ek('Apara', 'อปรา')],
  [ek('Nirjala', 'นิรชลา'), ek('Yogini', 'โยคินี')],
  [ek('Devshayani', 'เทวศยนี'), ek('Kamika', 'กามิกา')],
  [ek('Shravana Putrada', 'ศราวณปุตรทา'), ek('Aja', 'อชา')],
  [ek('Parsva', 'ปารศวะ'), ek('Indira', 'อินทิรา')],
  [ek('Papankusha', 'ปาปางกุศา'), ek('Rama', 'รมา')],
  [ek('Devutthana', 'เทโวตถาน'), ek('Utpanna', 'อุตปันนา')],
  [ek('Mokshada', 'โมกษทา'), ek('Saphala', 'สผลา')],
  [ek('Pausha Putrada', 'เปาษปุตรทา'), ek('Shattila', 'ษัฏติลา')],
  [ek('Jaya', 'ชยา'), ek('Vijaya', 'วิชยา')],
  [ek('Amalaki', 'อามลกี'), ek('Papamochani', 'ปาปโมจนี')],
]
/** The two of a leap month. */
export const EXTRA_EKADASHI: readonly [Both, Both] = [ek('Padmini', 'ปัทมินี'), ek('Parama', 'ปรมา')]

const weekday = (d: { year: number; month: number; day: number }) => new Date(Date.UTC(d.year, d.month - 1, d.day)).getUTCDay()

/** Pradosh on a Monday or a Saturday goes by its own name. */
export const pradoshName = (d: { year: number; month: number; day: number }): Both | undefined =>
  weekday(d) === 1 ? b('Pradosh on a Monday (Soma Pradosh)', 'ประโทษวันจันทร์ (โสมประโทษ)') : weekday(d) === 6 ? b('Pradosh on a Saturday (Shani Pradosh)', 'ประโทษวันเสาร์ (ศนิประโทษ)') : undefined

/** Sankashti on a Tuesday counts most. */
export const sankashtiName = (d: { year: number; month: number; day: number }): Both | undefined => (weekday(d) === 2 ? b('Ganesha’s fast on a Tuesday (Angaraki)', 'สังกัษฏีวันอังคาร (อังคารกี)') : undefined)

