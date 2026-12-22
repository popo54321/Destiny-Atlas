// Directions of Bali, Burma, highland Madagascar, Mongolia and ancient Rome (J106). Constant tables: nothing
// here goes by a person's birth. The names of bad directions are left out on purpose.
import type { Both } from '../../content.types.ts'
import type { WorldCompass } from '../world.ts'

const b = (en: string, th: string): Both => ({ en, th })
const s = (title: string, by: string, url: string) => ({ title, by, url })

export default {
  directions: [
    {
      id: 'roman-rooms',
      origins: ['ancient-roman'],
      names: b('Ancient Rome: which room gets which light', 'โรมันโบราณ ห้องไหนควรได้แสงทางไหน'),
      says: b('Vitruvius, an architect of about 2,000 years ago, chose the side of the house by sunlight, heat and damp. Luck has nothing to do with it.', 'วิทรูเวียส สถาปนิกเมื่อราว 2,000 ปีก่อน เลือกด้านของห้องจากแดด ความร้อน และความชื้น ไม่เกี่ยวกับโชค'),
      at: {
        N: b('summer dining rooms and painters’ studios: cool, with even light', 'ห้องกินข้าวหน้าร้อนและห้องวาดรูป เย็นและแสงนิ่งทั้งวัน'),
        E: b('bedrooms and libraries: morning light, and books stay dry', 'ห้องนอนและห้องหนังสือ ได้แดดเช้าและหนังสือไม่ขึ้นรา'),
        S: b('not for books: the damp wind from this side spoils them', 'ไม่เหมาะเก็บหนังสือ เพราะลมชื้นทางนี้ทำให้ขึ้นรา'),
        SW: b('winter dining rooms and baths: the evening sun warms them', 'ห้องกินข้าวหน้าหนาวและห้องอาบน้ำ แดดเย็นช่วยให้อุ่น'),
      },
      note: b('He wrote for Italy. In a hot country a south-west dining room is the warmest place to eat, and south of the equator north and south change places.', 'เขาเขียนไว้สำหรับอิตาลี ถ้าอยู่เมืองร้อน ห้องกินข้าวทางตะวันตกเฉียงใต้จะร้อนที่สุด และถ้าอยู่ใต้เส้นศูนย์สูตร ทิศเหนือกับทิศใต้จะสลับกัน'),
      sources: [s('Ten Books on Architecture, 6.4', 'Vitruvius, translated by M. H. Morgan', 'https://www.gutenberg.org/ebooks/20239')],
    },
    {
      id: 'bali-nine-guardians',
      origins: ['balinese'],
      names: { ...b('Bali: a god and a colour on every side', 'บาหลี เทพและสีประจำทุกทิศ'), local: [{ lang: b('Balinese', 'บาหลี'), text: 'Dewata Nawa Sanga' }] },
      says: b('Balinese Hindus see nine gods holding the world steady, one on each side and Siwa in the middle in many colours. You see the colours on temple flags.', 'ชาวฮินดูในบาหลีถือว่ามีเทพ 9 องค์ดูแลโลก ทิศละองค์ และพระศิวะอยู่กลางมีหลายสี จะเห็นสีเหล่านี้บนธงตามวัด'),
      at: {
        N: b('Wisnu (Vishnu), black', 'พระวิษณุ สีดำ'),
        NE: b('Sambhu, grey-blue', 'พระสัมภู สีฟ้าหม่น'),
        E: b('Iswara, white', 'พระอิศวร สีขาว'),
        SE: b('Maheswara, pink', 'พระมเหศวร สีชมพู'),
        S: b('Brahma, red', 'พระพรหม สีแดง'),
        SW: b('Rudra, orange', 'พระรุทระ สีส้ม'),
        W: b('Mahadewa, yellow', 'พระมหาเทพ สีเหลือง'),
        NW: b('Sangkara, green', 'พระสังกร สีเขียว'),
      },
      note: b('This is how it is seen from the south of the island. In the north of Bali the mountain, which is the holy side, lies to the south.', 'ตารางนี้มองจากทางใต้ของเกาะ ส่วนทางเหนือของบาหลี ภูเขาซึ่งเป็นฝั่งศักดิ์สิทธิ์อยู่ทางทิศใต้'),
      sources: [s('Kober Dewata Nawa Sanga: Flags of the Nine Guardians', 'NOW! Bali', 'https://www.nowbali.co.id/kober-dewata-nawa-sanga-flags-of-the-nine-guardians/'), s('Asta Kosala Kosali: Ordering Space, Mirroring the Cosmos', 'NOW! Bali', 'https://www.nowbali.co.id/asta-kosala-kosali-ordering-space-mirroring-the-cosmos/')],
    },
    {
      id: 'burma-day-corners',
      origins: ['burmese'],
      names: b('Burma: a corner of the pagoda for every birthday', 'พม่า มุมเจดีย์ของคนเกิดแต่ละวัน'),
      says: b('At a pagoda such as Shwedagon in Yangon, people go to the corner of the weekday they were born on and pour water over the Buddha image there. Wednesday is split in two at noon.', 'ที่เจดีย์อย่างชเวดากองในย่างกุ้ง คนไปที่มุมของวันเกิดตัวเองแล้วสรงน้ำพระตรงนั้น วันพุธแบ่งเป็น 2 ช่วงตอนเที่ยง'),
      at: {
        N: b('Friday, the guinea pig', 'วันศุกร์ หนูตะเภา'),
        NE: b('Sunday, the great bird Garuda', 'วันอาทิตย์ ครุฑ'),
        E: b('Monday, the tiger', 'วันจันทร์ เสือ'),
        SE: b('Tuesday, the lion', 'วันอังคาร สิงห์'),
        S: b('Wednesday before noon, the elephant with tusks', 'วันพุธก่อนเที่ยง ช้างมีงา'),
        SW: b('Saturday, the great serpent Naga', 'วันเสาร์ พญานาค'),
        W: b('Thursday, the rat', 'วันพฤหัสบดี หนู'),
        NW: b('Wednesday from noon, the elephant without tusks', 'วันพุธตั้งแต่เที่ยง ช้างไม่มีงา'),
      },
      note: b('It is a place to stand at a pagoda. Nothing we read makes it a side for a bed or a desk.', 'เป็นตำแหน่งสำหรับยืนไหว้ที่เจดีย์ ไม่พบที่ไหนบอกให้ใช้วางเตียงหรือโต๊ะ'),
      sources: [s('The Burman: His Life and Notions, pages 6 and 9 (first printed 1882)', 'Shway Yoe', 'https://archive.org/details/burmanhislifenot00scotrich')],
    },
    {
      id: 'merina-house',
      origins: ['merina'],
      names: b('Highland Madagascar: every corner has its place', 'ที่ราบสูงมาดากัสการ์ ทุกมุมของบ้านมีที่ของมัน'),
      says: b('In old houses of the Merina, the north-east corner is the most honoured. In 1838 William Ellis wrote that every house stood north to south, all built alike.', 'ในบ้านแบบเก่าของชาวเมรินา มุมตะวันออกเฉียงเหนือเป็นมุมที่คนให้เกียรติที่สุด เมื่อ ค.ศ. 1838 วิลเลียม เอลลิส บันทึกว่าบ้านทุกหลังวางแนวเหนือใต้และสร้างเหมือนกันหมด'),
      at: {
        NE: b('the honoured corner, the ancestors’ side', 'มุมที่คนให้เกียรติที่สุด เป็นฝั่งของบรรพบุรุษ'),
        SW: b('the front door', 'ประตูหน้าบ้าน'),
        NW: b('a window nearly as big as the door', 'หน้าต่างบานใหญ่เกือบเท่าประตู'),
      },
      sources: [s('History of Madagascar, vol. 1, p. 111', 'William Ellis, 1838', 'https://archive.org/details/b29350943_0001'), s('Traditional Malagasy Houses: Symbols of a People’s Identity', 'Madagascar Travel', 'https://www.madagascartravel.com/les-maisons-traditionnelles-malgaches-symboles-identitaire-du-peuple')],
    },
    {
      id: 'mongolian-ger-door',
      origins: ['mongolian'],
      names: { ...b('Mongolia: the door of a felt tent', 'มองโกเลีย ประตูกระโจม'), local: [{ lang: b('Mongolian', 'มองโกเลีย'), text: 'гэр' }] },
      says: b('A family’s round felt tent (ger) turns its back to the cold wind. The seat opposite the door is the most honoured.', 'กระโจมของครอบครัวหันหลังให้ลมหนาว ที่นั่งตรงข้ามประตูเป็นที่ที่ให้เกียรติที่สุด'),
      at: {
        N: b('the cold wind comes from here, and the seat of honour is on this side', 'ลมหนาวมาทางนี้ และเป็นฝั่งของที่นั่งสำหรับแขกสำคัญ'),
        SE: b('the door faces this way, or south', 'ประตูหันมาทางนี้ หรือทางใต้'),
        S: b('the door faces this way, or south-east', 'ประตูหันมาทางนี้ หรือทางตะวันออกเฉียงใต้'),
        NW: b('the cold wind comes from here', 'ลมหนาวมาทางนี้'),
      },
      sources: [s('Life in a ger', 'Facts and Details', 'https://factsanddetails.com/asian/cat65/sub422/entry-8221.html')],
    },
  ],
} satisfies Partial<WorldCompass>
