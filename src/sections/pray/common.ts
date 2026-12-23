// What many places share: the dress, the manners, the usual offerings and the way to pray, each written once.
import { b } from './sources.ts'

export const TEMPLE_DRESS = b('Cover your shoulders and knees, and take off your shoes before going into a hall.', 'แต่งกายสุภาพ ปิดไหล่และเข่า ถอดรองเท้าก่อนเข้าโบสถ์หรือวิหาร')
export const TEMPLE_DRESS_ABROAD = b('Cover your shoulders and knees, and take off your shoes where people do.', 'แต่งกายสุภาพ ปิดไหล่และเข่า ถอดรองเท้าตรงที่คนอื่นถอด')
/** For the open-air shrines on a street or square only. */
export const SHRINE_DRESS = b('Dress politely. It is an open-air shrine, so shoes can stay on.', 'แต่งกายสุภาพ ศาลอยู่กลางแจ้ง ใส่รองเท้าได้')
export const POLITE = b('Dress politely.', 'แต่งกายสุภาพ')
export const QUIET = b('Keep your voice down and don’t stand in front of people who are praying.', 'พูดเบาๆ และอย่ายืนบังคนที่กำลังไหว้')
export const ONE_WISH = b('Say your name, then ask for one thing, clearly.', 'บอกชื่อ นามสกุล แล้วขอเรื่องเดียวให้ชัด')
export const THREE_INCENSE = b('Light three sticks of incense, a candle, and offer flowers.', 'จุดธูป 3 ดอก เทียน 1 เล่ม และถวายดอกไม้')
export const LIGHT_INCENSE = b('Light incense and a candle, and offer flowers.', 'จุดธูปเทียน แล้วถวายดอกไม้')
export const SET_SOLD_THERE = b('A set of incense, candles and flowers, sold at the temple.', 'ชุดธูปเทียนดอกไม้ ที่วัดมีขาย')
export const INCENSE_AND_FLOWERS = b('Incense, candles and flowers.', 'ธูป เทียน และดอกไม้')
export const RELIC_PRAYER = b('Say the short opening prayer, the Namo, three times (“Namo tassa bhagavato arahato samma sambuddhassa”). Add the prayer for the relic if you know it, then make a wish.', 'ตั้งนะโม 3 จบ สวดบทบูชาพระธาตุถ้าสวดได้ แล้วอธิษฐาน')
export const SHINTO_BOW = b('At the main hall: drop a coin in the box, bow twice, clap twice, make your wish, then bow once more.', 'ที่หน้าศาลหลัก หยอดเหรียญลงกล่อง โค้ง 2 ครั้ง ตบมือ 2 ครั้ง อธิษฐาน แล้วโค้งอีก 1 ครั้ง')
export const SHINTO_WASH = b('Rinse your hands and mouth at the water basin (temizuya) by the entrance.', 'ล้างมือและบ้วนปากที่อ่างน้ำ (เทมิซึยะ) ตรงทางเข้า')
export const FREE = b('Free.', 'ไม่เสียค่าเข้า')
export const HOURS_NOT_KNOWN = b('The hours are not known. Go in daylight.', 'ยังไม่รู้เวลาเปิดปิดแน่ชัด ควรไปตอนกลางวัน')
export const NO_MEAT = b('Don’t offer meat, or any food made with it.', 'ไม่ถวายเนื้อสัตว์หรือของคาว')
export const NO_SHORTS = b('No shorts, short skirts, sleeveless tops or see-through clothes.', 'ไม่ใส่กางเกงขาสั้น กระโปรงสั้น เสื้อแขนกุด หรือผ้าบางมองทะลุ')
export const NO_FEET = b('Don’t point your feet at the Buddha image, and don’t climb on it for a photo.', 'ไม่ชี้เท้าไปทางพระพุทธรูป และไม่ปีนขึ้นไปถ่ายรูป')
