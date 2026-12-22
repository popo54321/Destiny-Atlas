// How other peoples promise something when they ask, and say thank you (J106). The frightening tales some
// of these pages tell of a forgotten vow are left out on purpose, and so are sacrifices.
import type { Both } from '../../content.types.ts'
import type { WorldChants } from '../world.ts'

const b = (en: string, th: string): Both => ({ en, th })
const s = (title: string, by: string, url: string) => ({ title, by, url })

export default {
  vows: [
    {
      id: 'bali-sesangi',
      origins: ['balinese'],
      names: b('Bali: a puppet show for the gods', 'บาหลี จัดหนังเงาถวายเทพ'),
      says: b('A Balinese family tells the god of a shrine what it hopes for and what it will do in return.', 'ครอบครัวชาวบาหลีบอกเทพที่ศาลว่าหวังอะไร และจะทำอะไรตอบแทน'),
      thanks: b('A prayer together at the great temple of Besakih, a shadow puppet show or a dance, with offerings the family makes. Thailand’s dances of thanks are much the same.', 'ไปไหว้พร้อมกันทั้งครอบครัวที่วัดเบซากีห์ จัดหนังเงาหรือรำถวาย พร้อมของไหว้ที่ทำเอง คล้ายละครแก้บนของไทยมาก'),
      place: 'pura-besakih',
      sources: [s('Sauh Munyi: A Promise to the Gods', 'Jean Couteau, NOW! Bali', 'https://www.nowbali.co.id/sauh-munyi-a-promise-to-the-gods/'), s('Naur Sot and The Fulfillment of a Vow', 'Jean Couteau, NOW! Bali', 'https://www.nowbali.co.id/the-fulfillment-of-a-vow/')],
    },
    {
      id: 'ba-chua-kho-loan',
      origins: ['vietnamese'],
      names: { ...b('Vietnam: a loan from the goddess', 'เวียดนาม ยืมทุนจากเจ้าแม่'), local: [{ lang: b('Vietnamese', 'เวียดนาม'), text: 'Bà Chúa Kho' }] },
      says: b('Early in the year, business people go to the temple of Ba Chua Kho in Bac Ninh and “borrow” money from her. The loan is on paper only, with the amount written on a prayer sheet.', 'ต้นปี คนค้าขายไปที่ศาลเจ้าแม่บาจั๊วโคในจังหวัดบั๊กนิญเพื่อ “ยืมเงิน” เป็นการยืมในกระดาษเท่านั้น โดยเขียนจำนวนลงในใบคำขอ'),
      thanks: b('They come back about a year later, give thanks and “pay it back” in paper money, then often borrow again.', 'อีกราวหนึ่งปีกลับมาขอบคุณและ “คืนเงิน” เป็นกระดาษไหว้เจ้า หลายคนก็ยืมต่อเลย'),
      sources: [s('Devotees seek luck and capital at Bac Ninh’s Ba Chua Kho Temple', 'VietNamNet', 'https://vietnamnet.vn/en/devotees-seek-luck-and-capital-at-bac-ninh-s-ba-chua-kho-temple-2492009.html'), s('Vay vốn thánh thần, làm ăn hạ giới', 'VnExpress', 'https://vnexpress.net/vay-von-thanh-than-lam-an-ha-gioi-2693063.html')],
    },
    {
      id: 'kataragama-coin',
      origins: ['sri-lankan'],
      names: b('Sri Lanka: a coin tied in white cloth', 'ศรีลังกา ห่อเหรียญในผ้าขาว'),
      says: b('Someone with a new car ties a coin in a piece of white cloth to the steering wheel. It is a promise to visit the god of Kataragama.', 'คนที่ซื้อรถใหม่เอาผ้าขาวห่อเหรียญผูกไว้ที่พวงมาลัย เป็นคำสัญญาว่าจะไปไหว้เทพกตรคาม'),
      thanks: b('The trip itself, often the car’s first. Pilgrims bring a basket of fruit and a garland, and break a coconut on the stone outside.', 'การไปถึงที่นั่น ซึ่งมักเป็นทริปแรกของรถ คนถือตะกร้าผลไม้กับพวงมาลัยไปไหว้ แล้วทุ่มมะพร้าวให้แตกบนหินหน้าเทวาลัย'),
      place: 'kataragama',
      sources: [s('Kataragama beyond the festival: a story of people and faith', 'The Sunday Times (Sri Lanka)', 'https://www.sundaytimes.lk/140706/plus/kataragama-beyond-the-festival-a-story-of-people-and-faith-105676.html')],
    },
    {
      id: 'osun-river',
      origins: ['yoruba'],
      names: { ...b('Nigeria: back to the river next year', 'ไนจีเรีย ปีหน้ากลับมาที่แม่น้ำ'), local: [{ lang: b('Yoruba', 'โยรูบา'), text: 'Ọ̀ṣun' }] },
      says: b('At the yearly festival of Osun, the Yoruba goddess of the river at Osogbo, people pray at the water and promise something.', 'ในเทศกาลประจำปีของโอชุน เทพีแห่งแม่น้ำของชาวโยรูบาที่เมืองโอโซโบ คนไปอธิษฐานริมน้ำแล้วให้คำสัญญาไว้'),
      thanks: b('They return to the river at a later festival and do what they promised. The festival itself keeps an old promise between the town and the goddess.', 'กลับมาที่แม่น้ำในเทศกาลปีต่อๆ ไป แล้วทำตามที่สัญญา ตัวเทศกาลเองก็จัดเพื่อรักษาคำสัญญาเก่าระหว่างเมืองกับเทพี'),
      sources: [s('Osun-Osogbo festival report', 'Voice of Nigeria', 'https://von.gov.ng/?p=460702')],
    },
    {
      id: 'roman-altar',
      origins: ['ancient-roman'],
      names: { ...b('Ancient Rome: “paid gladly”, in stone', 'โรมันโบราณ สลักหินว่า “ทำตามสัญญาด้วยความเต็มใจ”'), local: [{ lang: b('Latin', 'ละติน'), text: 'VOTVM SOLVIT LIBENS MERITO' }] },
      says: b('Romans promised a god a gift if a wish came true. They called the promise a votum, where the English word “vow” comes from.', 'ชาวโรมันสัญญาว่าจะถวายของให้เทพถ้าสมหวัง เรียกคำสัญญานั้นว่าโวตุม'),
      thanks: b('Often a small altar with four letters on it, V S L M: “paid the vow gladly, as was deserved”. An officer called Marcus Simplicius Simplex put one up by Hadrian’s Wall in the north of England.', 'มักเป็นแท่นหินเล็กๆ สลักอักษรย่อ 4 ตัว แปลว่า “ทำตามที่บนไว้ด้วยความเต็มใจ สมควรแล้ว” นายทหารชื่อมาร์คุส ซิมพลิคิอุส ซิมเพล็กซ์ ตั้งไว้แท่นหนึ่งใกล้กำแพงเฮเดรียนทางเหนือของอังกฤษ'),
      sources: [s('RIB 1546, altar from Carrawburgh', 'Roman Inscriptions of Britain', 'https://romaninscriptionsofbritain.org/inscriptions/1546'), s('Votum', 'Wikipedia', 'https://en.wikipedia.org/wiki/Votum')],
    },
    {
      id: 'andes-thank-earth',
      origins: ['quechua', 'aymara'],
      names: { ...b('The Andes: thank the earth every August', 'แอนดีส ขอบคุณแผ่นดินทุกเดือนสิงหาคม'), local: [{ lang: b('Quechua and Aymara', 'เกชัวและไอมารา'), text: 'Pachamama' }] },
      says: b('In the high villages of Peru, people thank Pachamama, Mother Earth, for last year’s food before they ask for the next harvest.', 'ในหมู่บ้านบนเขาสูงของเปรู คนขอบคุณปาชามามา แม่แห่งแผ่นดิน สำหรับอาหารปีที่แล้ว ก่อนจะขอให้ปีหน้าเก็บเกี่ยวได้ดี'),
      thanks: b('Food and farm produce, placed in a hole in the ground that is then filled in. It is done every year, as thanks.', 'อาหารและพืชผล วางลงในหลุมแล้วกลบดิน ทำทุกปีเพื่อขอบคุณ'),
      sources: [s('Día de la Pachamama', 'El Peruano', 'https://www.elperuano.pe/noticia/249287-dia-de-la-pachamama-como-se-celebra-esta-importante-efemeride-en-el-peru'), s('Día de la Pachamama', 'Caretas', 'https://caretas.pe/nacional/dia-de-la-pachamama-por-que-el-1-de-agosto-sigue-siendo-una-fecha-sagrada-en-los-andes/')],
    },
    {
      id: 'clootie-well',
      origins: ['scottish'],
      names: b('Scotland: a wish on a strip of cloth', 'สกอตแลนด์ ผูกผ้าขอพร'),
      says: b('At a clootie well, such as the one in the wood at Munlochy, people dip a strip of cloth in the water, tie it to a tree and make a wish.', 'ที่บ่อน้ำขอพรในสกอตแลนด์ เช่น ในป่าที่มันล็อกคี คนเอาผ้าชิ้นเล็กจุ่มน้ำ ผูกกับต้นไม้ แล้วอธิษฐาน'),
      thanks: b('Nothing is promised. The foresters ask for a small piece of pure wool or cotton, which rots away.', 'ไม่ต้องสัญญาอะไร คนดูแลป่าขอแค่ให้ใช้ผ้าฝ้ายหรือผ้าขนสัตว์แท้ชิ้นเล็กๆ ที่ย่อยสลายได้'),
      sources: [s('Munlochy Clootie Well', 'Forestry and Land Scotland', 'https://forestryandland.gov.scot/visit/munlochy-clootie-well')],
    },
  ],
} satisfies Partial<WorldChants>
