// The meanings of the two checks that add down to one digit (ROADMAP J27): house numbers and
// bank account numbers. In our own words, after the pages listed in
// sources.ts. The grades are the app's own: 'mixed' where the source tells good and bad together,
// or where two sources disagree, and then the text says so.
import type { ThaiMeaning, Verdict } from '../../arts/numerology/thaiTexts.ts'

type Table = Record<number, ThaiMeaning>
const row = (v: Verdict, en: [string, string], th: [string, string]) => ({ v, en, th })
const table = (rows: ReturnType<typeof row>[]): { en: Table; th: Table } => {
  const pick = (lang: 'en' | 'th') => Object.fromEntries(rows.map((r, i) => [i + 1, { v: r.v, title: r[lang][0], text: r[lang][1] }])) as Table
  return { en: pick('en'), th: pick('th') }
}

/** A house or flat number, 1 to 9, after Wongnai and Sanook. They disagree on 4. */
export const HOUSE = table([
  row('good', ['On your own feet', 'drive and independence; better for one person or someone building a career than for a new couple'], ['ยืนได้ด้วยตัวเอง', 'ขยัน เป็นผู้นำ รักอิสระ เหมาะกับคนอยู่คนเดียวหรือกำลังสร้างตัว มากกว่าคู่ที่เพิ่งเริ่มอยู่ด้วยกัน']),
  row('good', ['Living in harmony', 'a relaxed, close home; good for couples and families'], ['อยู่กันกลมเกลียว', 'บ้านสบายใจ คนในบ้านรักกันดี เหมาะกับคู่รักและครอบครัว']),
  row('good', ['Lively', 'a busy, creative home; it can wear you out, so leave time to rest'], ['คึกคัก', 'บ้านมีชีวิตชีวา ไอเดียเยอะ แต่อาจเหนื่อยง่าย ให้พักให้พอ']),
  row('mixed', ['Teachers disagree', 'one Thai site (Wongnai) reads 4 as security and standing earned by hard work; another (Sanook) calls it unlucky, because 4 sounds like “death” in Chinese'], ['แต่ละตำราว่าไม่เหมือนกัน', 'เว็บวงในว่าเลข 4 มั่นคง ได้บารมีจากการทำงานหนัก ส่วนเว็บสนุกว่าไม่เป็นมงคล เพราะเสียงพ้องกับคำว่าตายในภาษาจีน']),
  row('mixed', ['Many people, much change', 'contacts, travel and a good name, in a home where it is hard to switch off; go easy on parties'], ['คนเยอะ เรื่องเยอะ', 'มีเส้นสาย ชื่อเสียง ได้เดินทาง แต่งานยุ่งและพักยาก อย่าจัดเลี้ยงที่บ้านบ่อยเกินไป']),
  row('good', ['Peace and family', 'a calm, warm home; good for a couple starting a family'], ['สงบและอบอุ่น', 'บ้านร่มเย็น เหมาะกับคู่ที่กำลังเริ่มสร้างครอบครัว']),
  row('bad', ['Uphill', 'success takes extra effort here, and money may come slowly; it suits someone who likes a quiet life'], ['ต้องสู้', 'ต้องเหนื่อยหน่อยกว่าจะสำเร็จ เงินอาจมาช้า เหมาะกับคนที่ชอบอยู่เงียบๆ']),
  row('good', ['Plenty', 'comfort and money, good for business; keep some time for the family'], ['มั่งคั่ง', 'กินดีอยู่ดี เหมาะกับคนทำธุรกิจ แต่อย่าลืมแบ่งเวลาให้ครอบครัว']),
  row('good', ['Success', 'progress at work, respect and a steady rise'], ['สำเร็จ', 'การงานก้าวหน้า คนนับถือ และมั่นคงขึ้นเรื่อยๆ']),
])

/** A bank account number, 1 to 9, after ดวง Live (LINE Today); MuCraft's list is named where it differs. */
export const BANK = table([
  row('mixed', ['Comes in, goes out', 'money comes in well and is spent as quickly; put some aside first'], ['หาได้ก็ใช้ไป', 'หาเงินเก่ง รายได้ดี แต่ใช้เก่งพอกัน กันเงินเก็บไว้ก่อน']),
  row('bad', ['Easy to overspend', 'spending runs past what you have; set a monthly limit'], ['ใช้เกินตัวง่าย', 'รายจ่ายมักเกินเงินที่มี ให้ตั้งวงเงินต่อเดือน']),
  row('good', ['Enough, with help at hand', 'money is comfortable, and someone steps in when it is tight'], ['ไม่ขัดสน', 'มีกินมีใช้ ถึงคราวลำบากก็มีคนช่วย']),
  row('good', ['Steady income', 'money comes in regularly, and your own work can build something lasting'], ['เงินเข้าสม่ำเสมอ', 'มีรายรับต่อเนื่อง สร้างฐานะได้ด้วยฝีมือตัวเอง']),
  row('good', ['A careful saver', 'spends little, saves bit by bit, always has enough'], ['รู้จักเก็บ', 'ใช้ประหยัด ค่อยๆ ออม มีพอใช้เสมอ']),
  row('mixed', ['Shared decisions', 'a partner or a family member has a say in this money. Another Thai list (MuCraft) likes 6 for savings'], ['ตัดสินใจร่วมกัน', 'เรื่องเงินมักมีคู่หรือคนในบ้านร่วมตัดสินใจ ส่วนเว็บมูคราฟต์ว่าเลข 6 ดีกับบัญชีออมทรัพย์']),
  row('bad', ['Money worries', 'a lot goes out, and it eases only after a hard patch. Another Thai list (MuCraft) avoids 7 too'], ['กังวลเรื่องเงิน', 'รายจ่ายมาก ต้องผ่านช่วงลำบากก่อนจึงดีขึ้น เว็บมูคราฟต์ก็ให้เลี่ยงเลข 7 เหมือนกัน']),
  row('mixed', ['Tight for a while', 'money leaves as fast as it comes, though it does not last. Another Thai list (MuCraft) likes 8 for a business account'], ['เงินขาดมือชั่วคราว', 'เข้าเท่าไรออกเท่านั้น แต่อยู่ไม่นาน ส่วนเว็บมูคราฟต์ว่าเลข 8 ดีกับบัญชีธุรกิจ']),
  row('mixed', ['Up and down', 'money rises and falls like the tide, but you manage. Another Thai list (MuCraft) likes 9 for savings'], ['ขึ้นๆ ลงๆ', 'เงินมีขึ้นมีลง แต่เอาตัวรอดได้ ส่วนเว็บมูคราฟต์ว่าเลข 9 ดีกับบัญชีออมทรัพย์']),
])
