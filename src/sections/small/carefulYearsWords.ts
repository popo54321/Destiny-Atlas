// The words of the Korean year card (ROADMAP J89): the three careful years (삼재), the year by birth
// animal, and the sides of a home left alone. In our own words from the sources at the foot.
import type { AnimalYear, Side } from '../../arts/saju/koreanYear.ts'
import type { Verdict } from '../../arts/bazi/flow.ts'
import { yearIn } from '../../i18n/dates.ts'
import type { Lang } from '../../i18n/lang.ts'
import type { Source } from '../content.types.ts'

export interface CarefulYearsWords {
  title: string
  note: string
  inNow: (which: 0 | 1 | 2, from: number, to: number) => string
  next: (from: number, to: number) => string
  dates: (from: string, to: string) => string
  calm: string
  doTitle: string
  todo: readonly string[]
  animalTitle: string
  yearOf: (year: number, animal: string) => string
  animal: Record<AnimalYear, string>
  /** Under the animal's line: the person's own chart, which counts for more. */
  own: Record<Verdict, string>
  /** Everyday Korea counts the animal from lunar New Year, so it calls this person another one. */
  everyday: (animal: string) => string
  allTitle: (year: number) => string
  allNote: string
  sidesTitle: string
  sides: (year: number, sides: Side[]) => string
  sidesMove: string
  sidesTerm: string
  customsTitle: string
  customs: readonly string[]
  moon: (date: string) => string
  try: string
}

const SIDE_TH: Record<Side, string> = { north: 'เหนือ', east: 'ตะวันออก', south: 'ใต้', west: 'ตะวันตก' }

const EN: CarefulYearsWords = {
  title: 'Korea’s three careful years',
  note: 'When yours are, what to do, and your animal’s year',
  inNow: (i, a, b) => `You are in the ${['first', 'second', 'last'][i]} of your three careful years, ${yearIn(a, 'en')} to ${yearIn(b, 'en')}.`,
  next: (a, b) => `Your next three careful years are ${yearIn(a, 'en')} to ${yearIn(b, 'en')}.`,
  dates: (a, b) => `They run from ${a} to ${b}.`,
  calm: 'They come round every twelve years, and at any time about one person in four is in theirs. Think of them as years to go gently. Many Saju readers don’t use them at all.',
  doTitle: 'What to do in them',
  todo: ['Start big things small, or with someone you trust.', 'Read a contract twice before you sign.', 'Get enough sleep, and leave some days free.'],
  animalTitle: 'This year and next, by your animal',
  yearOf: (y, animal) => `${yearIn(y, 'en')}, year of the ${animal}`,
  animal: {
    own: 'Your own animal’s year. Choose something for yourself, and keep the rest simple.',
    friends: 'People open doors for you. Say yes to help.',
    team: 'Working with others carries you. Share the load.',
    moves: 'Things move. Leave room for a change of place or work.',
    mixups: 'Small misunderstandings come easily. Ask before you assume.',
    hurts: 'Small hurts can pile up. Say so early and kindly.',
    papers: 'Check what you agreed, and put things in writing.',
    steady: 'A steady year. Your own chart tells you more.',
  },
  own: { favourable: 'Your own chart counts for more, and it calls this a good year.', mixed: 'Your own chart counts for more, and it calls this a mixed year.', challenging: 'Your own chart counts for more, and it calls this a year to take care.' },
  everyday: (animal) => `Here your animal changes in early February. In daily life Koreans change it at lunar New Year, so they may say you were born in the year of the ${animal}.`,
  allTitle: (y) => `All twelve animals in ${yearIn(y, 'en')}`,
  allNote: 'Worked out from which signs pair up and which clash, in our own words. It isn’t a published forecast.',
  sidesTitle: 'Sides of the home to leave alone',
  sides: (y, s) => `In ${yearIn(y, 'en')} Koreans put off repairs and building on the ${s.join(' and ')} side${s.length > 1 ? 's' : ''} of a home.`,
  sidesMove: 'Pages disagree about moving house in those directions, and most people only check the moving day.',
  sidesTerm: '대장군방 and 삼살방. Chinese feng shui has the second one too, as 三煞.',
  customsTitle: 'Old customs, and one to try',
  customs: [
    'On the first full moon of the lunar year, families put the shape of the person’s sock, cut from paper, on the roof and bowed seven times to the east. Others burned the collar of the person’s coat in the full-moon bonfire.',
    'Some people carry a paper charm for these years (삼재 부적).',
  ],
  moon: (d) => `The next first full moon is ${d}.`,
  try: 'To try at home: write one worry on a piece of paper, tear it up and throw it away.',
}

const TH: CarefulYearsWords = {
  title: 'สามปีที่ต้องระวังแบบเกาหลี',
  note: 'ของคุณคือปีไหน ควรทำอะไร และปีนี้เป็นอย่างไรกับปีนักษัตรของคุณ',
  inNow: (i, a, b) => `ตอนนี้อยู่ในปี${['แรก', 'ที่สอง', 'สุดท้าย'][i]}ของสามปีที่ต้องระวัง คือปี ${yearIn(a, 'th')} ถึง ${yearIn(b, 'th')}`,
  next: (a, b) => `สามปีที่ต้องระวังรอบหน้าของคุณคือปี ${yearIn(a, 'th')} ถึง ${yearIn(b, 'th')}`,
  dates: (a, b) => `เริ่ม${a} จนถึง${b}`,
  calm: 'ทุกคนเจอทุกสิบสองปี และในปีหนึ่งๆ มีคนอยู่ในช่วงนี้ราวหนึ่งในสี่ ถือเป็นปีที่ควรค่อยๆ ไป หมอดูซาจูหลายคนไม่ได้ใช้เรื่องนี้เลย',
  doTitle: 'ช่วงนั้นควรทำอะไร',
  todo: ['เรื่องใหญ่ให้เริ่มทีละนิด หรือทำกับคนที่ไว้ใจได้', 'อ่านสัญญาสองรอบก่อนเซ็น', 'นอนให้พอ และเว้นวันว่างไว้บ้าง'],
  animalTitle: 'ปีนี้และปีหน้า ดูจากปีนักษัตรของคุณ',
  yearOf: (y, animal) => `ปี ${yearIn(y, 'th')} ปี${animal}`,
  animal: {
    own: 'เป็นปีนักษัตรของคุณเอง เลือกทำเรื่องที่อยากทำสักเรื่อง ที่เหลือทำให้ง่ายเข้าไว้',
    friends: 'มีคนคอยเปิดทางให้ ใครเสนอตัวช่วยก็รับไว้',
    team: 'ทำกับคนอื่นแล้วไปได้ไกล แบ่งงานกันทำ',
    moves: 'มีเรื่องขยับ เผื่อไว้ว่าอาจย้ายที่อยู่หรือเปลี่ยนงาน',
    mixups: 'เข้าใจผิดกันเรื่องเล็กๆ ได้ง่าย ถามก่อนคิดไปเอง',
    hurts: 'เรื่องเล็กที่ทำให้น้อยใจอาจสะสม บอกกันดีๆ ตั้งแต่แรก',
    papers: 'ตกลงอะไรกันไว้ให้เช็กอีกรอบ และเขียนเป็นลายลักษณ์อักษร',
    steady: 'เป็นปีเรียบๆ ดวงของคุณเองบอกได้มากกว่า',
  },
  own: { favourable: 'ดวงของคุณเองสำคัญกว่า และบอกว่าเป็นปีที่ดี', mixed: 'ดวงของคุณเองสำคัญกว่า และบอกว่าเป็นปีกลางๆ', challenging: 'ดวงของคุณเองสำคัญกว่า และบอกว่าเป็นปีที่ต้องระวังหน่อย' },
  everyday: (animal) => `ตรงนี้เปลี่ยนปีนักษัตรต้นเดือนกุมภาพันธ์ แต่ในชีวิตประจำวันคนเกาหลีเปลี่ยนตอนตรุษเกาหลี เขาจึงอาจบอกว่าคุณเกิดปี${animal}`,
  allTitle: (y) => `ปี ${yearIn(y, 'th')} ของทั้งสิบสองนักษัตร`,
  allNote: 'แอปเรียบเรียงเองจากว่านักษัตรไหนเข้ากันและไหนชงกัน ไม่ได้มาจากคำทำนายที่ใครพิมพ์ไว้',
  sidesTitle: 'ด้านของบ้านที่ควรเว้นไว้ก่อน',
  sides: (y, s) => `ปี ${yearIn(y, 'th')} คนเกาหลีจะเลื่อนงานซ่อมและต่อเติมบ้านทาง${s.map((x) => `ทิศ${SIDE_TH[x]}`).join('และ')}ออกไปก่อน`,
  sidesMove: 'ส่วนการย้ายบ้านไปทางนั้น แต่ละแห่งบอกไม่ตรงกัน คนส่วนใหญ่ดูแค่วันย้าย',
  sidesTerm: '대장군방 และ 삼살방 ทิศที่สองมีในฮวงจุ้ยจีนด้วย เรียกว่า 三煞',
  customsTitle: 'ธรรมเนียมเก่า และแบบที่ลองทำเองได้',
  customs: [
    'คืนพระจันทร์เต็มดวงแรกของปีจันทรคติ บางบ้านตัดกระดาษเป็นรูปถุงเท้าของคนที่อยู่ในช่วงนี้ไปวางบนหลังคา แล้วไหว้ทางทิศตะวันออกเจ็ดครั้ง บางบ้านเอาปกเสื้อของคนนั้นไปเผาในกองไฟคืนพระจันทร์เต็มดวง',
    'บางคนพกยันต์กระดาษสำหรับสามปีนี้ (삼재 부적)',
  ],
  moon: (d) => `คืนพระจันทร์เต็มดวงแรกครั้งต่อไปคือ${d}`,
  try: 'ทำเองที่บ้าน: เขียนเรื่องที่กังวลหนึ่งเรื่องลงกระดาษ ฉีกแล้วทิ้งไป',
}

export const CAREFUL_YEARS_WORDS: Record<Lang, CarefulYearsWords> = { en: EN, th: TH }

export const CAREFUL_YEARS_SOURCES: readonly Source[] = [
  { title: '삼재(三災)', by: '한국민족문화대백과사전 (Encyclopedia of Korean Culture)', url: 'https://encykorea.aks.ac.kr/Article/E0026787' },
  { title: '삼재 계산기', by: 'devcomma', url: 'https://tools.devcomma.com/calculators/three-misfortunes' },
  { title: '이사택일, 이사방위', by: 'gunghap.com', url: 'https://www.gunghap.com/taekil_isa/isa_taekil_ilban.php3' },
  { title: '이사방향 찾는 방법', by: '아정당', url: 'https://www.ajd.co.kr/contents/basic-tip/detail/2025년_이사방향_찾는_방법-43988' },
]
