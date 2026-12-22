// What Sukuyō weighs when it picks a day, for the Good days page (pages/gooddays/ArtMethods.tsx).
import type { GoodDaysMethod } from '../types.ts'

export const sukuyoMethod: GoodDaysMethod = {
  plain: {
    en: 'Every day has one of 27 moon stations, counted from the old Japanese calendar. An old Buddhist text says what each one’s day is good for. With your birth date it also counts from your own station to the day’s, which tells you if the day is for travel, study, friends or rest.',
    th: 'ทุกวันมีกลุ่มดาวหนึ่งใน 27 กลุ่ม นับจากปฏิทินเก่าของญี่ปุ่น คัมภีร์เก่าทางพุทธบอกว่าวันของแต่ละกลุ่มเหมาะกับอะไร ถ้ามีวันเกิดจะนับจากกลุ่มดาวของคุณด้วย แล้วบอกว่าวันนั้นเหมาะจะเดินทาง เรียน เจอเพื่อน หรือพัก',
  },
  terms: {
    en: '宿曜 (sukuyō): the station 宿 of the day by the 二十七宿 month table, the 宿曜経’s list of uses for each station and for its seven kinds, and 三九の秘法, three rounds of nine from your birth station 本命宿 (命 業 胎, 栄 衰 安 危 成 壊 友 親). The spells 凌犯期間 are noted and not counted.',
    th: '宿曜 (ซูกูโย): กลุ่มดาว 宿 ของวันตามตารางเดือนของ 二十七宿 รายการในคัมภีร์ 宿曜経 ว่าแต่ละกลุ่มและแต่ละแบบเหมาะกับอะไร และ 三九の秘法 คือนับสามรอบ รอบละเก้า จากกลุ่มดาววันเกิด 本命宿 (命 業 胎, 栄 衰 安 危 成 壊 友 親) ช่วง 凌犯期間 บอกไว้แต่ไม่ได้เอามาคิด',
  },
}
