// What Indian astrology weighs when it picks a day, for the Good days page (pages/gooddays/ArtMethods.tsx):
// everyday words first, then the art's own terms under "Details".
import type { GoodDaysMethod } from '../types.ts'

export const vedicMethod: GoodDaysMethod = {
  plain: {
    en: 'Indian almanac timing: the day of the moon, the star group the Moon is in, the weekday, lucky and unlucky pairings of Sun and Moon, how the Moon stands to your birth Moon, and the seasons when weddings and house-warmings wait. It picks a time clear of the day’s unlucky stretches, and judges the day by how things stand at that time.',
    th: 'ใช้ปฏิทินอินเดียหาเวลา ดูข้างขึ้นข้างแรม กลุ่มดาวที่ดวงจันทร์อยู่ วันในสัปดาห์ ดวงอาทิตย์กับดวงจันทร์จับคู่ดีหรือร้าย ดวงจันทร์วันนั้นกับดวงจันทร์ตอนเกิดของคุณ และฤดูที่งานแต่งกับขึ้นบ้านใหม่ต้องรอ แล้วเลือกเวลาที่พ้นช่วงร้ายประจำวัน และดูว่าวันดีหรือไม่จากเวลานั้น',
  },
  terms: {
    en: 'Indian muhurta: tithi (lunar day), a nakshatra suited to the activity, weekday, yoga and karana (avoiding Vishti, also called Bhadra), Tara Bala and Chandra Bala for your birth Moon, season bars on weddings and house-warming, and a time window clear of Rahu Kalam, Yamaganda, Gulika and Dur Muhurta. The limbs are read at the time picked, not at sunrise.',
    th: 'มุหูรตะแบบอินเดีย: ดิถี (วันทางจันทรคติ) นักษัตรที่เหมาะกับเรื่องนั้น วันในสัปดาห์ โยคะและกรณะ (เลี่ยงวิษฏิ หรือภัทรา) ตาราพละและจันทรพละเทียบกับดวงจันทร์ตอนเกิดของคุณ ช่วงฤดูที่ห้ามแต่งงานและขึ้นบ้านใหม่ และช่วงเวลาที่พ้นราหูกาล ยมคัณฑะ คุลิกกาล และทุรมุหูรตะ อ่านดิถีและนักษัตร ณ เวลาที่เลือก',
  },
}
