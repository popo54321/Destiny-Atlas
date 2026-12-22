// The Thai words for two Zi Wei charts read together (couple.ts). The English is in coupleWords.ts.
import type { PalaceName } from './chart.ts'
import type { CoupleWords } from './coupleWords.types.ts'
import { PLAIN_AREA_TH, PLAIN_STAR_TH } from './plainTexts.th.ts'
import { yearIn } from '../../i18n/years.ts'
import { thaiList } from '../../i18n/thai.ts'
import type { Purpose } from '../../match/kinds.ts'

const area = (p: PalaceName) => (p === '命宮' ? 'แผนของตัวเอง' : p === '夫妻' ? 'ความรัก' : PLAIN_AREA_TH[p].area)
const ABOUT: Record<Purpose, string> = { love: 'ความรัก', business: 'เงิน', coworker: 'งาน', friend: 'เพื่อน', parent: 'พ่อแม่ลูก', siblings: 'พี่น้อง' }

export const TH: CoupleWords = {
  shared: (stars, purpose) =>
    `ในส่วนที่บอกตัวตนและเรื่อง${ABOUT[purpose]} ดวงของทั้งสองคนมีดาวหลักเหมือนกัน ${stars.length} ดวง จึงน่าจะเข้าใจกันได้เร็ว สิ่งที่เก่งเหมือนกันคือ${stars.slice(0, 2).map((s) => PLAIN_STAR_TH[s].gift).join(' รวมทั้ง')} ลองหาอะไรทำด้วยกันสักอย่างที่ได้ใช้ข้อดีนี้`,
  sharedTerm: (stars) => `ดาวหลักที่เหมือนกัน: ${stars.join(' ')}`,
  sharedFull: (a, b, stars, boxA, boxB) => `命宮 และ ${boxA} ของ ${a} กับ 命宮 และ ${boxB} ของ ${b} มีดาวหลักเหมือนกัน คือ ${thaiList(stars)}`,

  lives: 'ช่วงสิบปีของแต่ละคนตอนนี้',
  stretch: ({ from, to }, p, rating) => `ปี ${yearIn(from, 'th')}–${yearIn(to, 'th')} เรื่องหลักคือ${area(p)} ${rating === 'good' ? 'ช่วงนี้ค่อนข้างราบรื่น' : 'ช่วงนี้ต้องเหนื่อยกว่าปกติ'}`,
  child: (year) => `ยังเป็นเด็กเล็ก ช่วงสิบปีแรกจะเริ่มราวปี ${yearIn(year, 'th')}`,
  bothGood: 'ช่วงนี้เหมาะจะทำแผนร่วมกัน ตกลงกันก่อนเริ่มว่าใครทำอะไร',
  bothHard: 'ช่วงนี้อาจมีเรื่องให้เหนื่อยทั้งสองคน เรื่องใหญ่ให้ทำทีละเรื่อง และชวนคนรอบตัวมาช่วยแต่เนิ่นๆ',
  oneEach: (easier, harder) => `ช่วงนี้อะไรๆ อาจง่ายกับ ${easier} มากกว่า ให้ ${harder} บอกว่าอยากให้ช่วยอะไร ให้ ${easier} บอกว่าช่วยได้แค่ไหน แล้วค่อยคุยกันใหม่เมื่อช่วงของใครคนหนึ่งจบลง`,
  withChild: 'ชีวิตเด็กเล็กขึ้นอยู่กับบ้าน จะวางแผนอะไรให้ดูว่าผู้ใหญ่มีเวลาแค่ไหน',
  noScore: 'ส่วนนี้ไม่ได้คิดเป็นคะแนน',

  school: 'อาจารย์อีกแนวดูทั้งสองคนอย่างไร',
  flight: {
    祿: (me, o) => `${me} มักคอยดูแล ${o} และให้โดยไม่คิดมาก`,
    權: (me, o) => `${me} มักเป็นคนนำเวลาอยู่กับ ${o}`,
    科: (me, o) => `${me} มักชื่นชม ${o} และพูดถึงในทางที่ดี`,
    忌: (me, o) => `${me} มักเป็นห่วงและอยากให้ ${o} อยู่ใกล้ตลอด`,
  },
  flightTerm: (xs) => xs.map((x) => `${x.from} → ${x.star}化${x.hua} → ${x.to}`).join(' '),
  more: (giver, o) => `ตามแนวนี้ ${giver} เป็นฝ่ายทุ่มเทมากกว่า อยากได้อะไรกลับมาบ้างก็บอกได้เลย ส่วน ${o} ลองถามดูก่อนก็ได้`,
  even: 'ตามแนวนี้ทั้งสองคนทุ่มเทพอๆ กัน',
  none: 'แนวนี้ไม่เจออะไรที่ส่งถึงกันระหว่างดวงของทั้งสองคน ซึ่งเป็นเรื่องปกติและไม่ได้แปลว่าไม่ดี',
  schoolNote: 'อาจารย์แนวนี้ดูว่าแต่ละช่องในดวงส่งผลไปที่ช่องไหน คำทำนายหลักของแอปไม่ได้ใช้วิธีนี้ จึงไม่คิดเป็นคะแนน และไม่ว่าดวงจะว่าอย่างไร ใครอยากมีเวลาส่วนตัวหรืออยากตัดสินใจเองก็บอกกันได้เสมอ',
}
