// The seven birth-year chedis (พระธาตุประจำปีเกิด) the list was missing, so all twelve are there
// (ROADMAP J29), and three more temples people visit in a clash year (ปีชง, J28). Checked
// against the pages named under each in December 2026. Opening hours are the ones KTC and
// Wongnai give.
import type { Source } from '../content.types.ts'
import type { Place } from './types.ts'
import { b, SRC } from './sources.ts'

const wiki = (title: string): Source => ({ title, by: 'วิกิพีเดีย', url: `https://th.wikipedia.org/wiki/${title}` })
const KTC: Source = { title: 'พระธาตุประจำปีเกิด 12 ราศี', by: 'KTC', url: 'https://www.ktc.co.th/article/travel-stories/thailand/th/phra-that-of-12-star' }
const PPTV_CHONG: Source = { title: 'ปีชง 2570 และวัดที่คนนิยมไปแก้ชง', by: 'PPTV HD 36', url: 'https://www.pptvhd36.com/news/ไลฟ์สไตล์/287008' }

const TEMPLE_DRESS = b('Cover your shoulders and knees, and take off your shoes before going into a hall.', 'แต่งตัวสุภาพ ปิดไหล่และเข่า ถอดรองเท้าก่อนเข้าโบสถ์หรือวิหาร')
const QUIET = b('Keep your voice down and don’t stand in front of people who are praying.', 'พูดเบาๆ และอย่ายืนบังคนที่กำลังไหว้')
const LIGHT = b('Light incense and a candle, and offer flowers.', 'จุดธูปเทียน แล้วถวายดอกไม้')
const BIRTH_YEAR = b('Say the short opening prayer, the Namo, three times (“Namo tassa bhagavato arahato samma sambuddhassa”). Add the prayer for the relic if you know it, then make a wish.', 'ตั้งนะโม 3 จบ สวดบทบูชาพระธาตุถ้าสวดได้ แล้วอธิษฐาน')
const BASIC_SET = b('Incense, candles and flowers.', 'ธูป เทียน และดอกไม้')
const hours = (en: string, th: string) => b(`Open about ${en}.`, `เปิดราว ${th} น.`)

const CLASH_STEPS = [
  b('Ask the staff for the clash-year set, and write your name and birth date on the slip.', 'บอกเจ้าหน้าที่ว่ามาแก้ชง แล้วเขียนชื่อกับวันเดือนปีเกิดลงในใบที่ได้มา'),
  b('Light incense and ask Tai Sui, the god who looks after the year, for a smooth one.', 'จุดธูปไหว้องค์ไท้ส่วยเอี๊ย เทพผู้ดูแลปีนั้น ขอให้ผ่านไปอย่างราบรื่น'),
  b('Follow the staff for the rest. Each temple does it in its own way.', 'ขั้นตอนที่เหลือทำตามที่เจ้าหน้าที่บอก แต่ละวัดทำไม่เหมือนกัน'),
]
const CLASH_SET = b('The temple’s own offering set. Oranges, lamp oil and offering paper are usual.', 'ชุดไหว้ที่วัดจัดไว้ ส่วนใหญ่มีส้ม น้ำมันตะเกียง และกระดาษเงินกระดาษทอง')
const CROWDS = b('Expect crowds around Chinese New Year.', 'ช่วงตรุษจีนคนเยอะ เผื่อเวลาไว้หน่อย')

export const BIRTH_YEAR_PLACES: Place[] = [
  {
    id: 'wat-phra-that-si-chom-thong',
    names: { en: 'Wat Phra That Si Chom Thong', th: 'วัดพระธาตุศรีจอมทอง' },
    kind: 'buddhist-temple',
    country: 'thailand',
    region: b('Chom Thong, Chiang Mai', 'อ.จอมทอง จ.เชียงใหม่'),
    address: '157 M.2 Ban Luang, Chom Thong, Chiang Mai',
    deity: b('A relic of the Buddha, kept in a small shrine inside the hall. Most relics are buried under a chedi (relic tower); this one is not', 'พระบรมธาตุ อยู่ในกู่เล็กๆ ในวิหาร ไม่ได้บรรจุไว้ใต้เจดีย์เหมือนที่อื่น'),
    askFor: ['luck'],
    why: b(
      'It is the birth-year relic tower (chedi) for people born in the Year of the Rat, and there are rat figures around the temple. Two villagers began building it in 1995 BE (1452). It is about 58 km from Chiang Mai city. In Thai belief each of the 12 animal years has its own tower, and people like to visit theirs.',
      'เป็นพระธาตุประจำปีเกิดของคนปีชวด ในวัดเลยมีรูปหนูอยู่หลายจุด พ่อสร้อยกับแม่เม็งสองสามีภรรยาเริ่มสร้างวัดเมื่อ พ.ศ. 1995 อยู่ห่างตัวเมืองเชียงใหม่ราว 58 กม.',
    ),
    howToPray: [LIGHT, BIRTH_YEAR],
    offerings: [BASIC_SET],
    etiquette: [TEMPLE_DRESS, QUIET],
    visitNote: hours('8:00 to 17:00', '08:00–17:00'),
    sources: [SRC.wongnaiRelics, KTC, wiki('วัดพระธาตุศรีจอมทองวรวิหาร')],
  },
  {
    id: 'wat-phra-that-cho-hae',
    names: { en: 'Wat Phra That Cho Hae', th: 'วัดพระธาตุช่อแฮ' },
    kind: 'buddhist-temple',
    country: 'thailand',
    region: b('Mueang Phrae, Phrae', 'อ.เมือง จ.แพร่'),
    address: '1 M.11 Cho Hae Rd, Cho Hae, Mueang Phrae',
    deity: b('An eight-sided golden chedi (relic tower), 33 metres tall, said to hold relics of the Buddha, and a Buddha image called Phra Chao Than Jai', 'พระธาตุแปดเหลี่ยมสีทอง สูง 33 เมตร บรรจุพระบรมสารีริกธาตุ และพระเจ้าทันใจ'),
    askFor: ['luck'],
    why: b(
      'It is the birth-year relic tower (chedi) for people born in the Year of the Tiger. It stands on a low hill about 9 km from Phrae town, and people like to offer it fine satin cloth. In Thai belief each of the 12 animal years has its own tower, and people like to visit theirs.',
      'เป็นพระธาตุประจำปีเกิดของคนปีขาล อยู่บนเนินเตี้ยๆ ห่างตัวเมืองแพร่ราว 9 กม. คนนิยมเอาผ้าแพรมาถวาย',
    ),
    howToPray: [LIGHT, BIRTH_YEAR],
    offerings: [BASIC_SET, b('Satin cloth for the chedi, if you would like to give one.', 'ผ้าแพรถวายพระธาตุ ถ้าอยากถวาย')],
    etiquette: [TEMPLE_DRESS, QUIET],
    visitNote: hours('6:30 to 19:00', '06:30–19:00'),
    sources: [SRC.wongnaiRelics, KTC, wiki('วัดพระธาตุช่อแฮ')],
  },
  {
    id: 'wat-phra-that-chae-haeng',
    names: { en: 'Wat Phra That Chae Haeng', th: 'วัดพระธาตุแช่แห้ง' },
    kind: 'buddhist-temple',
    country: 'thailand',
    region: b('Phu Phiang, Nan', 'อ.ภูเพียง จ.น่าน'),
    address: 'M.3 Muang Tuet, Phu Phiang, Nan',
    deity: b('A golden chedi (relic tower), over 55 metres tall, said to hold relics of the Buddha brought from Sukhothai', 'พระธาตุสีทอง สูงกว่า 55 เมตร บรรจุพระบรมสารีริกธาตุที่อัญเชิญมาจากสุโขทัย'),
    askFor: ['luck'],
    why: b(
      'It is the birth-year relic tower (chedi) for people born in the Year of the Rabbit. It is more than 600 years old and recalls the friendship between Nan and Sukhothai. It is on a low hill about 3 km from Nan town, and you can see it from far away. In Thai belief each of the 12 animal years has its own tower, and people like to visit theirs.',
      'เป็นพระธาตุประจำปีเกิดของคนปีเถาะ อายุกว่า 600 ปี เป็นที่ระลึกว่าเมืองน่านกับสุโขทัยเคยเป็นไมตรีกัน อยู่บนเนินห่างตัวเมืองน่านราว 3 กม. มองเห็นได้แต่ไกล',
    ),
    howToPray: [LIGHT, BIRTH_YEAR],
    offerings: [BASIC_SET],
    etiquette: [TEMPLE_DRESS, QUIET],
    visitNote: hours('7:00 to 18:00', '07:00–18:00'),
    sources: [SRC.wongnaiRelics, KTC, wiki('วัดพระธาตุแช่แห้ง')],
  },
  {
    id: 'wat-phra-singh',
    names: { en: 'Wat Phra Singh', th: 'วัดพระสิงห์' },
    kind: 'buddhist-temple',
    country: 'thailand',
    region: b('Mueang Chiang Mai, Chiang Mai', 'อ.เมือง จ.เชียงใหม่'),
    address: 'Sam Lan Rd, Phra Sing, Mueang Chiang Mai',
    deity: b('Phra Phuttha Sihing (Phra Singh), the Buddha image that belongs to the city of Chiang Mai, and the temple’s chedi (relic tower)', 'พระพุทธสิหิงค์ (พระสิงห์) พระพุทธรูปคู่เมืองเชียงใหม่ และพระธาตุของวัด'),
    askFor: ['luck'],
    why: b(
      'Its chedi is the birth-year relic tower for people born in the Year of the Dragon. King Phayu of Chiang Mai built it in 1888 BE (1345) for his father’s ashes. The temple is inside the old city of Chiang Mai. In Thai belief each of the 12 animal years has its own tower, and people like to visit theirs.',
      'พระธาตุที่นี่เป็นพระธาตุประจำปีเกิดของคนปีมะโรง พญาผายูทรงสร้างเมื่อ พ.ศ. 1888 เพื่อบรรจุพระอัฐิของพระราชบิดา วัดอยู่ในเขตคูเมืองเชียงใหม่',
    ),
    howToPray: [b('Pay respect to Phra Singh in the hall, then go to the chedi.', 'ไหว้พระสิงห์ในวิหารก่อน แล้วค่อยไปที่พระธาตุ'), LIGHT, BIRTH_YEAR],
    offerings: [BASIC_SET],
    etiquette: [TEMPLE_DRESS, QUIET],
    visitNote: hours('6:00 to 17:00', '06:00–17:00'),
    sources: [SRC.wongnaiRelics, KTC, wiki('วัดพระสิงห์วรมหาวิหาร')],
  },
  {
    id: 'wat-phra-that-hariphunchai',
    names: { en: 'Wat Phra That Hariphunchai', th: 'วัดพระธาตุหริภุญชัย' },
    kind: 'buddhist-temple',
    country: 'thailand',
    region: b('Mueang Lamphun, Lamphun', 'อ.เมือง จ.ลำพูน'),
    address: '335 Rop Mueang Nai Rd, Nai Mueang, Mueang Lamphun',
    deity: b('A golden chedi (relic tower) said to hold a hair relic of the Buddha in a gold urn', 'พระธาตุสีทอง บรรจุพระเกศาธาตุของพระพุทธเจ้าในโกศทองคำ'),
    askFor: ['luck'],
    why: b(
      'It is the birth-year relic tower (chedi) for people born in the Year of the Rooster. It stands in the middle of Lamphun town, and King Tilokarat of Chiang Mai restored it to its present shape more than 500 years ago. In Thai belief each of the 12 animal years has its own tower, and people like to visit theirs.',
      'เป็นพระธาตุประจำปีเกิดของคนปีระกา อยู่กลางเมืองลำพูน พระเจ้าติโลกราชทรงบูรณะจนเป็นทรงที่เห็นทุกวันนี้เมื่อกว่า 500 ปีก่อน',
    ),
    howToPray: [LIGHT, BIRTH_YEAR],
    offerings: [BASIC_SET],
    etiquette: [TEMPLE_DRESS, QUIET],
    visitNote: hours('6:00 to 18:00', '06:00–18:00'),
    sources: [SRC.wongnaiRelics, KTC, wiki('วัดพระธาตุหริภุญชัย')],
  },
  {
    id: 'wat-ket-karam',
    names: { en: 'Wat Ket Karam', th: 'วัดเกตการาม' },
    kind: 'buddhist-temple',
    country: 'thailand',
    region: b('Mueang Chiang Mai, Chiang Mai', 'อ.เมือง จ.เชียงใหม่'),
    address: '96 Charoen Rat Rd, Wat Ket, Mueang Chiang Mai',
    deity: b('A chedi (relic tower) that stands in for Phra Ket Kaeo Chulamani, the chedi Buddhists believe is in heaven', 'พระธาตุที่คนไหว้แทนพระธาตุเกศแก้วจุฬามณี ซึ่งเชื่อกันว่าอยู่บนสวรรค์'),
    askFor: ['luck'],
    why: b(
      'The birth-year relic tower (chedi) of people born in the Year of the Dog is said to be in Tavatimsa heaven, where nobody can visit. So they come to this temple by the Ping River, built in 1971 BE (1428). It also has a small museum of old things and photographs. In Thai belief each of the 12 animal years has its own tower, and people like to visit theirs.',
      'พระธาตุประจำปีเกิดของคนปีจอเชื่อกันว่าอยู่บนสวรรค์ชั้นดาวดึงส์ ไปไหว้เองไม่ได้ คนปีจอเลยมาไหว้ที่วัดนี้แทน วัดอยู่ริมแม่น้ำปิง สร้างเมื่อ พ.ศ. 1971 มีพิพิธภัณฑ์เก็บของเก่ากับรูปเก่าๆ ด้วย',
    ),
    howToPray: [LIGHT, BIRTH_YEAR],
    offerings: [BASIC_SET],
    etiquette: [TEMPLE_DRESS, QUIET],
    visitNote: hours('6:00 to 18:00', '06:00–18:00'),
    sources: [SRC.wongnaiRelics, KTC, { title: 'Wat Ket Karam', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Wat_Ket_Karam' }],
  },
  {
    id: 'wat-phra-that-doi-tung',
    names: { en: 'Wat Phra That Doi Tung', th: 'วัดพระธาตุดอยตุง' },
    kind: 'buddhist-temple',
    country: 'thailand',
    region: b('Mae Sai, Chiang Rai', 'อ.แม่สาย จ.เชียงราย'),
    address: 'Huai Khrai, Mae Sai, Chiang Rai',
    deity: b('Two small chedis (relic towers) side by side, said to hold the Buddha’s left collarbone', 'พระธาตุองค์เล็กคู่กัน 2 องค์ บรรจุพระรากขวัญเบื้องซ้าย (กระดูกไหปลาร้า) ของพระพุทธเจ้า'),
    askFor: ['luck'],
    why: b(
      'It is the birth-year relic tower (chedi) for people born in the Year of the Pig. It is up on Doi Tung, about 46 km from Chiang Rai town. In Thai belief each of the 12 animal years has its own tower, and people like to visit theirs.',
      'เป็นพระธาตุประจำปีเกิดของคนปีกุน อยู่บนดอยตุง ห่างตัวเมืองเชียงรายราว 46 กม.',
    ),
    howToPray: [LIGHT, BIRTH_YEAR],
    offerings: [BASIC_SET],
    etiquette: [TEMPLE_DRESS, QUIET],
    visitNote: hours('8:00 to 18:00', '08:00–18:00'),
    sources: [SRC.wongnaiRelics, KTC, wiki('พระธาตุดอยตุง')],
  },
  // Clash years
  {
    id: 'wat-leng-noei-yi-2',
    names: { en: 'Wat Borom Racha Kanchanaphisek (Leng Noei Yi 2)', th: 'วัดบรมราชากาญจนาภิเษกอนุสรณ์ (เล่งเน่ยยี่ 2)', local: [{ lang: b('Chinese', 'จีน'), text: '普頌皇恩寺' }] },
    kind: 'chinese-shrine',
    country: 'thailand',
    region: b('Bang Bua Thong, Nonthaburi', 'อ.บางบัวทอง จ.นนทบุรี'),
    address: '75 M.4 Sano Loi, Bang Bua Thong, Nonthaburi',
    deity: b('Guanyin, and a hall of ten thousand Buddhas', 'เจ้าแม่กวนอิม และวิหารหมื่นพุทธเจ้า'),
    askFor: ['protection', 'luck'],
    why: b(
      'The sister temple of Leng Noei Yi in Chinatown. It took 12 years to build, from 2539 to 2551 BE (1996 to 2008). People also come here in a clash year (ปีชง), when the year’s animal is thought to clash with their own.',
      'วัดพี่วัดน้องกับเล่งเน่ยยี่ที่เยาวราช ใช้เวลาสร้างกว่า 12 ปี ตั้งแต่ พ.ศ. 2539 ถึง 2551 คนที่ปีเกิดชงนิยมมาแก้ชงที่นี่ด้วย',
    ),
    howToPray: CLASH_STEPS,
    offerings: [CLASH_SET],
    etiquette: [TEMPLE_DRESS, CROWDS],
    visitNote: b('No train stops at the temple: take a taxi from MRT Khlong Bang Phai on the Purple Line.', 'รถไฟฟ้าไม่ถึงวัด ลง MRT คลองบางไผ่ (สายสีม่วง) แล้วต่อแท็กซี่'),
    sources: [PPTV_CHONG, wiki('วัดบรมราชากาญจนาภิเษกอนุสรณ์')],
  },
  {
    id: 'wat-thipphawari',
    names: { en: 'Wat Thipphawari Wihan (Kam Lo Yi)', th: 'วัดทิพยวารีวิหาร (กัมโล่วยี่)', local: [{ lang: b('Chinese', 'จีน'), text: '甘露寺' }] },
    kind: 'chinese-shrine',
    country: 'thailand',
    region: b('Tri Phet Road, Phra Nakhon, Bangkok', 'ถนนตรีเพชร เขตพระนคร กรุงเทพฯ'),
    address: 'Soi Thip Wari, Tri Phet Rd, Phra Nakhon, Bangkok',
    deity: b('Three main Buddha images in a Chinese temple', 'พระประธาน 3 องค์ ในวัดจีน'),
    askFor: ['protection', 'luck'],
    why: b(
      'A Chinese temple in the old town that people visit in a clash year (ปีชง), when the year’s animal is thought to clash with their own. People from Vietnam founded it around 2319 BE (1776), and a Chinese monk, Hai San, restored it from 2439 BE (1896).',
      'วัดจีนในย่านเมืองเก่าที่คนนิยมมาแก้ชง ชาวญวนอพยพสร้างไว้ราว พ.ศ. 2319 ต่อมาพระอาจารย์ไหซัน พระภิกษุจีนจากมณฑลหูหนาน มาบูรณะตั้งแต่ พ.ศ. 2439',
    ),
    howToPray: CLASH_STEPS,
    offerings: [CLASH_SET],
    etiquette: [TEMPLE_DRESS, CROWDS],
    visitNote: b('About five minutes on foot from MRT Sam Yot, exit 3.', 'เดินจาก MRT สามยอด ทางออก 3 ราว 5 นาที'),
    sources: [PPTV_CHONG, wiki('วัดทิพยวารีวิหาร')],
  },
  {
    id: 'wat-pho-maen-khunaram',
    names: { en: 'Wat Pho Maen Khunaram', th: 'วัดโพธิ์แมนคุณาราม', local: [{ lang: b('Chinese', 'จีน'), text: '普門報恩寺' }] },
    kind: 'chinese-shrine',
    country: 'thailand',
    region: b('Yannawa, Bangkok', 'เขตยานนาวา กรุงเทพฯ'),
    address: '323 Soi Sathu Pradit 19, Chong Nonsi, Yannawa, Bangkok 10120',
    deity: b('The main Buddha image, Phra Phuttha Watchara Phothikhun, named by King Rama IX', 'พระพุทธวัชรโพธิคุณ พระประธานที่พระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร พระราชทานนาม'),
    askFor: ['protection', 'luck'],
    why: b(
      'The seat of the Chinese order of monks in Thailand, begun in 2502 BE (1959). People also come here in a clash year (ปีชง), when the year’s animal is thought to clash with their own, and there is parking inside.',
      'ศูนย์กลางของคณะสงฆ์จีนนิกายในไทย เริ่มสร้าง พ.ศ. 2502 คนที่ปีเกิดชงมาแก้ชงที่นี่ได้ มีที่จอดรถในวัด',
    ),
    howToPray: CLASH_STEPS,
    offerings: [CLASH_SET],
    etiquette: [TEMPLE_DRESS, CROWDS],
    visitNote: b('It is in Soi Sathu Pradit 19.', 'อยู่ในซอยสาธุประดิษฐ์ 19'),
    sources: [PPTV_CHONG, wiki('วัดโพธิ์แมนคุณาราม')],
  },
]
