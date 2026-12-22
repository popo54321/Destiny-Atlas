// What people do in their unlucky years (ROADMAP J44), retold from the sources at the foot. Nothing
// here says something bad will happen: the custom is to slow down, do some good and have a check-up.
import type { Both, Source } from '../content.types.ts'

const b = (en: string, th: string): Both => ({ en, th })

export const THAI_AGE_DO: readonly Both[] = [
  b('Make merit at a temple and pray, for your own peace of mind.', 'ไปวัด ทำบุญ สวดมนต์ ให้สบายใจ'),
  b('Give blood, if you are well enough.', 'บริจาคเลือด ถ้าสุขภาพพร้อม'),
  b('Give to a hospital, or towards coffins for people who have no family to bury them.', 'บริจาคเงินให้โรงพยาบาล หรือร่วมทำบุญโลงศพให้ผู้ล่วงลับที่ไร้ญาติ'),
  b('Drive carefully, and don’t rush the big decisions.', 'ขับรถระวังๆ เรื่องใหญ่ไม่ต้องรีบตัดสินใจ'),
]
export const JAPAN_AGE_DO: readonly Both[] = [
  b('Go to a shrine for a prayer against bad luck (厄払い). Some shrines need a booking.', 'ไปศาลเจ้าให้นักบวชทำพิธีปัดเคราะห์ (厄払い ยาคุบาไร) บางแห่งต้องจองก่อน'),
  b('Have people round for a meal. Feeding guests is believed to let the bad luck drop.', 'ชวนคนรอบตัวมากินข้าว เชื่อกันว่าเลี้ยงข้าวแล้วเคราะห์จะหลุดไป'),
  b('Many places do this around Setsubun, about 3 February, when beans are thrown to drive bad luck out.', 'หลายที่ทำกันช่วงเซ็ตสึบุน ราววันที่ 3 ก.พ. ซึ่งมีการโปรยถั่วไล่สิ่งไม่ดี'),
  b('Have a health check, and keep your diary a little lighter.', 'ไปตรวจสุขภาพ และอย่ารับงานจนแน่นเกินไป'),
]

const s = (title: string, by: string, url: string): Source => ({ title, by, url })
export const AGE_SOURCES: readonly Source[] = [
  s('เบญจเพส อายุ 25 และ 5 ช่วงวัย พร้อมวิธีแก้เคล็ด', 'Wongnai', 'https://www.wongnai.com/articles/crucial-age-of-twenty-five'),
  s('รู้จัก “เบญจเพส” คืออะไร อายุเท่าไรบ้าง', 'ไทยรัฐออนไลน์', 'https://www.thairath.co.th/horoscope/belief/2727927'),
  s('แก้เคล็ดเบญจเพส วิธีแก้เบญจเพส อายุเบญจเพส', 'ไทยรัฐออนไลน์', 'https://www.thairath.co.th/horoscope/belief/2708598'),
  s('前厄・本厄・後厄とは？男性・女性の厄年や厄払いについて', 'ALSOK', 'https://www.alsok.co.jp/person/recommend/2300/'),
  s('2月 如月: 節分, 厄落とし (PDF)', '神奈川県 (Kanagawa Prefecture)', 'https://www.pref.kanagawa.jp/documents/79520/culture02.pdf'),
]
