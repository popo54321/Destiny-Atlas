// The Thai words of how the arts are combined. The English is in words.ts.
import { thaiList } from '../../i18n/thai.ts'
import { sidesTaken } from './engine.ts'
import { CUT, SOLO_CUT } from './types.ts'
import type { AgreeWords } from './words.types.ts'

export const TH: AgreeWords = {
  verdict: { veryGood: 'ดีมาก', good: 'ดี', split: 'เห็นต่าง', mixed: 'กลางๆ', avoid: 'ต้องระวัง' },
  noView: 'ไม่มีความเห็น',
  topic: { work: 'การงาน', money: 'การเงิน', love: 'ความรัก', health: 'สุขภาพ', travel: 'การเดินทาง', study: 'การเรียน', home: 'บ้านและครอบครัว' },
  topicIn: { work: 'การงาน', money: 'การเงิน', love: 'ความรัก', health: 'สุขภาพ', travel: 'การเดินทาง', study: 'การเรียน', home: 'บ้านและครอบครัว' },
  match: { overall: 'ภาพรวม', talking: 'การพูดคุย', money: 'เรื่องเงิน', family: 'ครอบครัว', passion: 'ความดึงดูดใจ' },
  tradition: { chinese: 'จีน', japanese: 'ญี่ปุ่น', korean: 'เกาหลี', thaiIndian: 'ไทยและอินเดีย', western: 'ตะวันตก', burmese: 'พม่า', tibetan: 'ทิเบต', javabali: 'ชวาและบาหลี' },
  traditionNative: { chinese: '中華', japanese: '日本', korean: '한국', thaiIndian: 'ไทย · भारत', western: 'Western', burmese: 'မြန်မာ', tibetan: 'བོད', javabali: 'weton · dewasa' },
  agreeCount: (r) => {
    const total = r.traditions.length
    if (total === 1) return 'มีตำราเดียวที่ดูเรื่องนี้'
    const says = { good: 'ว่าดี', mixed: 'ว่ากลางๆ', avoid: 'ว่าไม่ดี' }
    const [first, ...rest] = sidesTaken(r)
    return `${first.n} ใน ${total} ตำรา${says[first.side]}${rest.length ? ` อีก ${rest.map(({ side, n }) => `${n} ตำรา${says[side]}`).join(' และ ')}` : ''}`
  },
  forPurpose: (v, p) =>
    ({
      veryGood: `ดีมากสำหรับ${p}`,
      good: `ดีสำหรับ${p}`,
      split: `แต่ละตำราเห็นไม่ตรงกันเรื่อง${p}`,
      mixed: `ไม่ดีไม่ร้ายสำหรับ${p}`,
      avoid: `ไม่เหมาะกับ${p}`,
    })[v],
  noViewFor: (p) => `ไม่มีตำราไหนดูเรื่อง${p}`,
  fromTopics: ({ good, split, avoid, mixed }) => {
    const parts = [good.length ? `ดีเรื่อง${thaiList(good)}` : '', split.length ? `เรื่อง${thaiList(split)}แต่ละตำราเห็นไม่ตรงกัน` : '', avoid.length ? `ไม่เหมาะกับ${thaiList(avoid)}` : ''].filter(Boolean)
    if (!parts.length) return mixed.length ? 'วันธรรมดา ไม่มีเรื่องไหนเด่น' : 'ไม่มีตำราไหนดูวันนี้'
    return parts.join(' ')
  },
  mostlySplit: 'แต่ละตำราเห็นไม่ตรงกันเกือบทุกเรื่อง',
  splitLine: (yes, no) => `ตำรา${thaiList(yes)}ว่าดี ส่วนตำรา${thaiList(no)}ว่าไม่ดี`,
  saysYes: (t, why) => `ตำรา${t}ว่าดี${why ? `: ${why}` : ''}`,
  saysNo: (t, why) => `ตำรา${t}ว่าไม่ดี${why ? `: ${why}` : ''}`,
  settled: (own, others) => `ตัดสินตามตำราที่คุณเชื่อที่สุด คือตำรา${own}${others.length ? ` ส่วนตำรา${thaiList(others)}เห็นตรงข้าม` : ''}`,
  follow: (t) => `เชื่อตำรา${t}ที่สุด`,
  nearestDay: (d) => `วันดีที่ใกล้ที่สุดที่ไม่มีตำราไหนค้าน: ${d}`,
  noNearestDay: (n) => `อีก ${n} วันข้างหน้าไม่มีวันดีที่ทุกตำรายอมรับ`,
  noNearestMonth: 'เดือนถัดไปในหน้านี้ไม่มีเดือนดีที่ทุกตำรายอมรับ',
  nearestMonth: (m) => `เดือนดีที่ใกล้ที่สุดที่ไม่มีตำราไหนค้าน: ${m}`,
  firmHead: 'มีข้อห้าม',
  firmNote: 'มีสองตำรา (หรือตำราที่คุณเชื่อที่สุด) ห้ามเรื่องนี้ไว้ ผลรวมจึงไม่เกินกลางๆ แม้ตำราอื่นจะว่าดี',
  firmSoft: 'มีตำราเดียวที่ห้าม จึงเตือนไว้ แต่ไม่ได้เปลี่ยนผลรวม',
  firmBy: (art) => `${art}มีข้อห้ามเรื่องนี้`,
  whereHead: 'เรื่องไหนเห็นตรงกัน เรื่องไหนเห็นต่าง',
  whereHelp: '👍 ว่าดี 👎 ว่าไม่ดี ส่วน — คือกลางๆ กดแถวไหนก็ได้เพื่อดูว่าแต่ละตำราและแต่ละศาสตร์ว่าอย่างไร',
  tradSays: (s) => (s >= CUT.strong ? 'ว่าดีมาก' : s >= CUT.good ? 'ว่าดี' : s <= -CUT.strong ? 'ว่าไม่ดีเลย' : s <= CUT.avoid ? 'ว่าไม่ดี' : 'กลางๆ'),
  artSays: (s) => (s == null ? 'ไม่มีความเห็น' : s >= SOLO_CUT.strong ? 'ว่าดีมาก' : s >= SOLO_CUT.yes ? 'ว่าดี' : s <= -SOLO_CUT.strong ? 'ว่าไม่ดีเลย' : s <= -SOLO_CUT.yes ? 'ว่าไม่ดี' : 'กลางๆ'),
  halfMood: 'นับครึ่งเดียว เพราะให้ผลเดียวทั้งวัน',
  halfVoice: 'นับครึ่งเดียว เพราะมีกฎข้อเดียว',
  halfHour: 'นับครึ่งเดียว เพราะไม่รู้เวลาเกิด',
  double: (why) => `นับสองเท่า: ${why}`,
  forPurposeWhy: 'ตำรานี้ขึ้นชื่อเรื่องนี้',
  ownWhy: 'ตำราที่คุณเชื่อที่สุด',
  pickerLabel: 'เชื่อตำราไหนมากที่สุด',
  pickerNone: 'เชื่อทุกตำราเท่ากัน',
  pickerHelp: 'มีผลเฉพาะตอนที่แอปรวมทุกตำราเป็นคำตอบเดียว ตำราที่เลือกจะนับสองเท่า และใช้ตัดสินเมื่อแต่ละตำราเห็นไม่ตรงกัน ถ้าตำรานี้มีข้อห้าม ผลจะได้ไม่เกินกลางๆ ส่วนข้อห้ามของตำราอื่นจะเตือนให้เห็นเสมอ',
  hideSplit: 'ซ่อนวันที่เห็นต่างกัน',
  splitOn: (ts) => `เห็นต่างเรื่อง${thaiList(ts)}`,
  calendarKey: 'มุมสองสีคือวันที่แต่ละตำราเห็นไม่ตรงกัน',
  monthSides: (topic, yes, no) => `${topic}: ตำรา${thaiList(yes)}ว่าเดือนนี้ดี ส่วนตำรา${thaiList(no)}ว่าต้องระวัง`,
  matchSplit: 'เรื่องนี้แต่ละตำราเห็นไม่ตรงกัน เลยบอกไว้ทั้งสองฝ่าย เรื่องคู่จะไม่ตัดสินตามตำราที่คุณเชื่อที่สุด',
  splitHour: 'เห็นต่าง',
}
