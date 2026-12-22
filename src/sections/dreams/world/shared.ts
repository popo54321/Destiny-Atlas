// Where peoples agree or disagree about a dream, one line each, and the notes at the end of the Dreams page (J104).
// The Thai, Chinese, Korean and Indian halves are what the app shows on the same dream. Po allows
// one note on the dream numbers of Naples (docs/world-expansion.md): nothing to tap, no "your
// numbers" and no link to a lottery.
import type { OriginId } from '../../../systems/regions.ts'
import { from, type BookId } from '../../oldBooks.ts'
import type { WorldDreams } from '../world.ts'

const line = (dream: string, origins: OriginId[], books: BookId[], en: string, th: string) => ({ dream, origins, sources: from(...books).sources, says: { en, th } })

export default {
  shared: [
    line('excrement', ['surinamese', 'lamba'], ['suriname', 'lamba'], 'Nearly everyone agrees on this one: from Thailand and Korea to Suriname it is lucky, mostly for money. For the Lamba of Zambia it means meat for dinner.', 'ฝันนี้เกือบทุกที่ว่าตรงกัน ตั้งแต่ไทย เกาหลี ไปจนถึงซูรินามว่าโชคดี ส่วนใหญ่ว่าจะได้เงิน ส่วนชาวลัมบาในแซมเบียว่าจะได้กินเนื้อ'),
    line('crying', ['ancient-greek', 'maya'], ['artemidorus', 'toor'], 'The Thai, Chinese and Indian books and an ancient Greek one all say that crying in a dream is good. The Maya of Yucatán say the opposite.', 'ตำราไทย จีน อินเดีย และกรีกโบราณว่าร้องไห้ในฝันเป็นเรื่องดีเหมือนกัน มีแต่ชาวมายาในยูคาทานที่ว่าตรงข้าม'),
    line('water', ['ancient-greek', 'american', 'slavic'], ['artemidorus', 'kentucky', 'gura'], 'Clear water is good and muddy water is trouble, in China, India, Greece, North America and among the Slavs.', 'น้ำใสดี น้ำขุ่นไม่ค่อยดี ทั้งจีน อินเดีย กรีก อเมริกาเหนือ และชาวสลาฟพูดตรงกัน'),
    line('fruit', ['ancient-mesopotamian', 'ancient-greek'], ['assyria', 'artemidorus'], 'An apple was a good dream both in Assyria and, about 800 years later, in Greece: your heart’s wish, or love.', 'ฝันเห็นแอปเปิลดีทั้งในอัสซีเรียและในกรีกที่เขียนทีหลังราว 800 ปี ที่หนึ่งว่าจะสมหวัง อีกที่ว่าจะมีความรัก'),
    line('snake', ['ancient-mesopotamian', 'american', 'surinamese'], ['assyria', 'kentucky', 'suriname'], 'People disagree about this one: love in Thailand, money in Assyria, and somebody against you in Kentucky and Suriname.', 'ฝันนี้แต่ละที่ว่าไม่เหมือนกัน ไทยว่าจะเจอคู่ อัสซีเรียว่าจะได้เงิน ส่วนรัฐเคนทักกีและซูรินามว่ามีคนไม่หวังดี'),
    line('teeth', ['ancient-greek', 'bolivian'], ['artemidorus', 'bolivia'], 'Many people wake up worried after this dream. In Bolivia it can mean money, and in old Greece losing a bad tooth meant losing a worry.', 'หลายคนฝันแบบนี้แล้วไม่สบายใจ แต่คนโบลิเวียว่าอาจได้เงิน ส่วนกรีกโบราณว่าถ้าฟันที่หลุดเป็นฟันผุ เรื่องกวนใจจะหมดไป'),
    line('gold', ['american', 'greek'], ['bergen', 'kentucky', 'abbott'], 'Coins or notes? In Boston gold was good and paper money bad. In Kentucky paper money was good and small coins bad.', 'เหรียญดีหรือธนบัตรดี คนบอสตันว่าทองดี ธนบัตรไม่ดี คนเคนทักกีว่าธนบัตรดี เหรียญเล็กไม่ดี'),
    line('eggs', ['ancient-greek', 'american'], ['artemidorus', 'kentucky'], 'A few eggs were better than many in old Greece. In Kentucky, the more eggs, the more money.', 'กรีกโบราณว่าไข่ไม่กี่ฟองดีกว่าหลายฟอง แต่คนเคนทักกีว่ายิ่งเยอะยิ่งได้เงินมาก'),
    line('fire', ['ancient-greek', 'bulgarian', 'slavic'], ['artemidorus', 'gura'], 'A burning house is mostly a good dream: a wedding in Bulgaria, and good fortune in India, Korea and old Greece.', 'ฝันว่าไฟไหม้บ้าน ส่วนใหญ่ว่าเป็นฝันดี บัลแกเรียว่าจะมีงานแต่ง อินเดีย เกาหลี และกรีกโบราณว่าจะโชคดี'),
  ],
  notes: [
    { id: 'burma-watches', tradition: 'burmese', place: 'timing', title: { en: 'Burma, 1880s', th: 'พม่า ราว 140 ปีก่อน' }, says: { en: 'dreams at the start of sleep are false, those around midnight are mixed, and those in the early morning are true.', th: 'ฝันตอนเพิ่งหลับไม่จริง ฝันช่วงเที่ยงคืนจริงบ้างไม่จริงบ้าง ฝันตอนเช้ามืดเป็นจริง' }, sources: from('burman').sources },
    { id: 'ekoi-dreamers', tradition: 'ekoi', place: 'timing', title: { en: 'The Ekoi of Nigeria', th: 'ชาวเอโคยในไนจีเรีย' }, says: { en: 'there are two kinds of dreamer. For some, dreams come true. For others, they come out the opposite way.', th: 'คนเราฝันอยู่สองแบบ บางคนฝันแล้วเป็นจริง บางคนฝันแล้วเกิดเรื่องตรงกันข้าม' }, sources: from('talbot').sources },
    { id: 'naples-numbers', tradition: 'italian', place: 'own', title: { en: 'In Naples, dreams have numbers too', th: 'ที่เมืองเนเปิลส์ก็ดูเลขจากความฝัน' }, says: { en: 'People in Naples, Italy, look a dream up in a book called la Smorfia, which gives everything a number from 1 to 90. Coffee is 42, bread is 50 and fear is 90. Other Italian cities have lists of their own. No number is luckier than another.', th: 'คนเมืองเนเปิลส์ในอิตาลีมีหนังสือชื่อ “ลา สมอร์เฟีย” ที่ให้เลข 1 ถึง 90 กับทุกอย่างที่ฝันเห็น กาแฟคือ 42 ขนมปังคือ 50 ความกลัวคือ 90 เมืองอื่นในอิตาลีก็มีรายการของตัวเอง ไม่มีเลขไหนโชคดีกว่าเลขอื่น' }, sources: from('smorfiaWiki', 'napolike').sources },
  ],
} satisfies Partial<WorldDreams>
