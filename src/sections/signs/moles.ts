// What a mole's place means (ROADMAP J44), as a lookup inside Signs. The Thai reading and the
// Chinese one are kept apart: Thai lists borrowed from Chinese face reading long ago, but today
// they say different things about the same spot. The Thai side is retold from four published
// lists; the Chinese side from the mole chapter of 相理衡真, a Qing dynasty book, quoted as the
// opened page prints it. Lines about death, poverty, killing relatives, sex and a woman's virtue
// are left out, and so is every "have it removed": a mole is a matter for a doctor.
import type { Both, Source } from '../content.types.ts'
import type { OriginId } from '../../systems/regions.ts'

/** The two books a place on the body can have a reading from: fields of MolePlace, named by their people. */
export const MOLE_BOOKS = ['thai', 'chinese'] as const satisfies readonly OriginId[]

export type MoleTone = 'good' | 'care' | 'mixed'
export interface MoleReading {
  tone: MoleTone
  text: Both
  /** The old Chinese line, as the source prints it. */
  quote?: string
}
/** What a people beyond the first six says of a place: `sections/signs/world/` (J104). */
export interface WorldMole extends MoleReading {
  place: string
  tradition: OriginId
  sources: Source[]
}
export interface MolePlace {
  id: string
  part: 'face' | 'body'
  names: Both
  /** Where the dot sits on the drawing (face: 240 × 280, body: 240 × 420). */
  at: readonly [number, number]
  thai?: MoleReading
  /** 'harsh': the book has a line here, too harsh to be of use, so the page says only that. */
  chinese?: MoleReading | 'harsh'
}

const b = (en: string, th: string): Both => ({ en, th })
const good = (en: string, th: string, quote?: string): MoleReading => ({ tone: 'good', text: b(en, th), quote })
const care = (en: string, th: string, quote?: string): MoleReading => ({ tone: 'care', text: b(en, th), quote })
const mixed = (en: string, th: string, quote?: string): MoleReading => ({ tone: 'mixed', text: b(en, th), quote })

export const MOLES: readonly MolePlace[] = [
  // ---------- Face ----------
  {
    id: 'hairline', part: 'face', names: b('Hairline', 'ไรผม'), at: [84, 44],
    thai: good('Bright, and what you set out to do tends to work out.', 'หัวดี ทำอะไรมักสำเร็จ'),
    chinese: good('Hidden in the hair, it stands for wealth and standing.', 'ไฝที่ซ่อนในผมหมายถึงมีเงินและมีคนนับถือ', '黑痣生发中者，富贵'),
  },
  {
    id: 'forehead', part: 'face', names: b('Forehead', 'หน้าผาก'), at: [120, 68],
    thai: good('Clever and far-sighted. Seniors at work tend to help you along.', 'หัวดี มองการณ์ไกล ทำงานแล้วมักมีผู้ใหญ่คอยช่วย'),
    chinese: mixed('Seven moles on the forehead are a sign of high standing. For a single one, the book prefers the middle line of the face to be clear.', 'ถ้ามี 7 เม็ดบนหน้าผากหมายถึงได้เป็นใหญ่ ส่วนเม็ดเดียว ตำราบอกว่าแนวกลางหน้าไม่มีไฝจะดีกว่า', '额上有七星者大贵'),
  },
  {
    id: 'eyebrow', part: 'face', names: b('In an eyebrow', 'ในคิ้ว'), at: [80, 104],
    thai: good('A money mole. You talk people round easily, and they listen to you.', 'เป็นไฝเรื่องเงิน พูดเก่ง และคนรอบตัวเกรงใจ'),
    chinese: good('Wealth and standing. Another line in the book gives the left brow to money and the right brow to long life.', 'มีเงินและมีคนนับถือ ในเล่มเดียวกันยังบอกว่าคิ้วซ้ายเรื่องเงิน คิ้วขวาเรื่องอายุยืน', '眉中主富贵'),
  },
  {
    id: 'between-brows', part: 'face', names: b('Between the eyebrows', 'ระหว่างคิ้ว'), at: [120, 106],
    thai: good('People take to you and get to know your name.', 'คนชอบ และมักเป็นที่รู้จัก'),
    chinese: good('Right in the middle, it is a sign of standing.', 'ถ้าอยู่ตรงกลางพอดี หมายถึงมีคนนับถือ', '印堂当中主贵'),
  },
  {
    id: 'eyelid', part: 'face', names: b('Eyelid', 'เปลือกตา'), at: [160, 122],
    thai: good('A mole for charm. You get on with people easily and they are kind to you.', 'ไฝเสน่ห์ เข้ากับคนง่าย ใครเจอก็เอ็นดู'),
    chinese: 'harsh',
  },
  {
    id: 'under-eye', part: 'face', names: b('Under the eye', 'ใต้ตา'), at: [80, 148],
    thai: care('Called the tear mole. Love may bring worries, so share them with someone you trust.', 'เรียกกันว่าไฝเจ้าน้ำตา อาจมีเรื่องความรักให้คิดมาก มีอะไรลองเล่าให้คนที่ไว้ใจฟัง'),
    chinese: care('Called the tear mole here too: quick to cry. Be gentle with yourself.', 'ตำราจีนก็เรียกว่าไฝน้ำตา หมายถึงร้องไห้ง่าย เหนื่อยใจก็พักบ้าง', '眼下有黑痣曰泪痣'),
  },
  {
    id: 'ear', part: 'face', names: b('Ear', 'หู'), at: [30, 140],
    thai: good('Inside the ear, a lucky mole: work goes smoothly, and someone helps when times are hard.', 'ถ้าอยู่ในหู เป็นไฝนำโชค งานราบรื่น ถึงคราวลำบากก็มีคนช่วย'),
    chinese: good('The rim stands for a quick mind, inside the ear for long life, and the lobe for money.', 'ขอบหูหมายถึงฉลาด ในหูหมายถึงอายุยืน ติ่งหูหมายถึงเงิน', '两耳轮上主聪慧，耳内主寿，耳珠上主财'),
  },
  {
    id: 'nose-bridge', part: 'face', names: b('Bridge of the nose', 'สันจมูก'), at: [120, 138],
    thai: care('Money may slip away. Put some aside before you spend.', 'เงินอาจออกง่าย ได้มาแล้วแบ่งเก็บไว้ก่อนใช้'),
    chinese: care('Things may move slowly. Give your plans extra time.', 'เรื่องต่างๆ อาจช้ากว่าที่คิด เผื่อเวลาไว้หน่อย'),
  },
  {
    id: 'nose-tip', part: 'face', names: b('Tip of the nose', 'ปลายจมูก'), at: [120, 168],
    thai: good('The nose is the purse of the face, so money comes. It can go out just as fast, so watch your spending.', 'จมูกเปรียบเหมือนถุงเงิน เงินจึงเข้าดี แต่ก็ออกง่ายเหมือนกัน ใช้แต่พอดี'),
    chinese: 'harsh',
  },
  {
    id: 'cheek', part: 'face', names: b('Cheek', 'แก้ม'), at: [174, 172],
    thai: good('Likeable, with someone to help when you are stuck. Good for work with many people.', 'มีเสน่ห์ เวลาลำบากมีคนช่วย เหมาะกับงานที่ได้เจอคนเยอะๆ'),
    chinese: care('On the cheekbone: be careful at work and with money.', 'ถ้าอยู่บนโหนกแก้ม ให้ระวังเรื่องงานและเรื่องเงิน'),
  },
  {
    id: 'smile-line', part: 'face', names: b('Smile line', 'ร่องแก้ม'), at: [86, 190],
    thai: care('You may have to work harder than others before it pays off. Read agreements well, even with people close to you.', 'กว่าจะตั้งตัวได้อาจเหนื่อยกว่าคนอื่น จะตกลงอะไรกับใคร ถึงเป็นคนสนิทก็อ่านให้ดีก่อน'),
  },
  {
    id: 'lips', part: 'face', names: b('Lips', 'ริมฝีปาก'), at: [126, 206],
    thai: good('A good talker. Suits selling, dealing with people and speaking in public.', 'พูดเก่ง คนฟังแล้วคล้อยตาม เหมาะกับงานขาย งานเจรจา และงานพิธีกร'),
    chinese: good('A lucky place.', 'เป็นตำแหน่งที่ดี', '唇上主吉'),
  },
  {
    id: 'mouth-corner', part: 'face', names: b('Corner of the mouth', 'มุมปาก'), at: [152, 208],
    chinese: care('Quarrels start easily. Think before you answer.', 'อาจมีปากเสียงง่าย คิดก่อนตอบสักนิด', '口角主是非'),
  },
  {
    id: 'under-lip', part: 'face', names: b('Under the lower lip', 'ใต้ริมฝีปากล่าง'), at: [118, 226],
    thai: care('Plain speaking can be taken the wrong way. Choose your words.', 'พูดตรงจนคนอาจเข้าใจผิด เลือกคำพูดหน่อย'),
    chinese: 'harsh',
  },
  {
    id: 'chin', part: 'face', names: b('Chin', 'คาง'), at: [122, 250],
    thai: good('A settled life, with a home and land of your own, and family close by when you are old.', 'ชีวิตมั่นคง มีบ้านมีที่ดิน แก่ตัวไปมีคนในบ้านอยู่ใกล้ๆ'),
    chinese: care('Take care over a house or land. Check the papers before you sign.', 'ระวังเรื่องบ้านและที่ดิน อ่านเอกสารให้ดีก่อนเซ็น'),
  },
  // ---------- Body ----------
  {
    id: 'neck', part: 'body', names: b('Neck', 'คอ'), at: [120, 80],
    thai: good('Clever and good at solving problems, with a good partner.', 'ฉลาด แก้ปัญหาเก่ง และได้แฟนดี'),
    chinese: good('At the throat, someone helps you up. On the neck itself, people respect what you say.', 'ตรงลำคอหมายถึงมีคนคอยสนับสนุน บนคอหมายถึงพูดแล้วคนเชื่อฟัง', '项上谓之势源，主有威权之吉'),
  },
  {
    id: 'shoulder', part: 'body', names: b('Shoulder', 'ไหล่'), at: [74, 104],
    thai: mixed('On the right, you aim high and get there by being patient. On the left, you are honest and like to learn.', 'ไหล่ขวาหมายถึงตั้งเป้าสูง ต้องอดทนแล้วจะสำเร็จ ไหล่ซ้ายหมายถึงซื่อสัตย์และชอบเรียนรู้'),
    chinese: good('Behind the shoulder stands for riches.', 'ถ้าอยู่หลังไหล่ หมายถึงมีทรัพย์', '两肩后者，主有财宝'),
  },
  {
    id: 'arm', part: 'body', names: b('Arm', 'แขน'), at: [58, 152],
    thai: good('Good with money, with a steady income.', 'จัดการเงินเก่ง รายได้มั่นคง'),
    chinese: good('On the upper arm: a business or property of your own, and standing.', 'ถ้าอยู่ต้นแขน หมายถึงมีกิจการหรือทรัพย์สิน และมีคนนับถือ', '两臂上谓之崇邱，多主产业而贵'),
  },
  {
    id: 'elbow', part: 'body', names: b('Elbow', 'ข้อศอก'), at: [50, 182],
    thai: good('Clever and very patient, with people behind you.', 'ฉลาด อดทนเก่ง และมีคนคอยหนุน'),
    chinese: good('Just below the inside of the elbow stands for wealth.', 'ใต้ข้อศอกด้านในหมายถึงมีเงิน'),
  },
  {
    id: 'hand', part: 'body', names: b('Palm', 'ฝ่ามือ'), at: [38, 238],
    thai: good('Once you decide on something, you keep at it until it is done.', 'ตั้งใจทำอะไรแล้วทำจนสำเร็จ ไม่ยอมแพ้ง่ายๆ'),
    chinese: good('Wealth and standing.', 'มีเงินและมีคนนับถือ', '两手堂主富贵'),
  },
  {
    id: 'chest', part: 'body', names: b('Chest', 'หน้าอก'), at: [136, 130],
    thai: good('Calm, careful and talented, with a kind and capable partner.', 'ใจเย็น รอบคอบ มีพรสวรรค์ และได้คู่ชีวิตที่ดี'),
    chinese: good('Over the heart, it stands for wisdom and for leading others.', 'ถ้าอยู่ตรงหัวใจ หมายถึงฉลาดและเป็นผู้นำคนได้', '心窝上谓之灵穴，主智慧兵权'),
  },
  {
    id: 'navel', part: 'body', names: b('Navel', 'สะดือ'), at: [120, 186],
    thai: good('Far-sighted. You plan step by step.', 'มองการณ์ไกล วางแผนเป็นขั้นเป็นตอน'),
    chinese: good('Good fortune and wisdom.', 'มีบุญวาสนาและฉลาด', '脐中谓之龙关，主福智生贵子'),
  },
  {
    id: 'back', part: 'body', names: b('Back', 'หลัง'), at: [104, 150],
    thai: mixed('One list says determined, with work going smoothly. Another says you like an easy life. Start early and it will be fine.', 'บางตำราว่ามุ่งมั่น งานราบรื่น บางตำราว่าชอบอะไรสบายๆ เริ่มลงมือเร็วหน่อยก็ไปได้ดี'),
    chinese: good('On the upper back, it stands for long life.', 'ถ้าอยู่หลังช่วงบน หมายถึงอายุยืน', '胸后骨上谓之寿堂，主多寿'),
  },
  {
    id: 'waist', part: 'body', names: b('Waist', 'เอว'), at: [92, 196],
    thai: good('Decisive, fair and quick-witted. Suits work you can do on your own.', 'ตัดสินใจเด็ดขาด ยุติธรรม มีไหวพริบ เหมาะกับงานที่ทำคนเดียวได้'),
    chinese: 'harsh',
  },
  {
    id: 'knee', part: 'body', names: b('Knee', 'หัวเข่า'), at: [100, 312],
    thai: good('Independent, and fond of travelling.', 'รักอิสระ และชอบเที่ยว'),
    chinese: good('A name for yourself, and influence.', 'มีชื่อเสียงและมีอำนาจ', '两膝骨上，谓之威扬，主得名威势'),
  },
  {
    id: 'ankle', part: 'body', names: b('Ankle', 'ข้อเท้า'), at: [142, 378],
    thai: mixed('Lucky with money, though your mood goes up and down. Rest before you decide on anything big.', 'มีโชคเรื่องเงิน แต่อารมณ์ขึ้นๆ ลงๆ เรื่องใหญ่ให้พักก่อนค่อยตัดสินใจ'),
  },
  {
    id: 'sole', part: 'body', names: b('Sole of the foot', 'ฝ่าเท้า'), at: [98, 400],
    thai: good('You meet people who teach and help you. Success may come a little later than for others.', 'ได้เจอคนคอยสอนคอยช่วย อาจสำเร็จช้ากว่าคนอื่นหน่อย แต่ทำต่อเนื่องก็ไปถึง'),
    chinese: good('Called the treasure store: a high position.', 'เรียกว่าคลังสมบัติ หมายถึงได้ตำแหน่งสูง', '两足底下，谓之宝藏,主封侯伯'),
  },
  {
    id: 'toes', part: 'body', names: b('Toes', 'นิ้วเท้า'), at: [146, 404],
    thai: good('Well read, and modest with it.', 'มีความรู้ดี และถ่อมตัว'),
    chinese: good('Between the toes: many people to help you.', 'ถ้าอยู่ซอกนิ้วเท้า หมายถึงมีคนช่วยงานเยอะ', '足指闲谓之外库，主多仆使'),
  },
]

export const moleById = (id: string): MolePlace | undefined => MOLES.find((m) => m.id === id)

/** The place nearest a tap on the drawing. */
export function nearestMole(part: MolePlace['part'], x: number, y: number): MolePlace {
  const d = (m: MolePlace) => (m.at[0] - x) ** 2 + (m.at[1] - y) ** 2
  return MOLES.filter((m) => m.part === part).reduce((best, m) => (d(m) < d(best) ? m : best))
}

/** What needs a doctor, from the Dermatological Society of Thailand as Thairath reports it. */
export const MOLE_DOCTOR: Both = b(
  'If a mole grows fast, changes colour, bleeds, hurts or itches, have a skin doctor look at it.',
  'ถ้าไฝโตเร็ว สีเปลี่ยน มีเลือดออก เจ็บหรือคัน ควรไปให้หมอผิวหนังดู',
)

const s = (title: string, by: string, url: string, year?: number): Source => ({ title, by, url, ...(year ? { year } : {}) })
export const MOLE_SOURCES: readonly Source[] = [
  s('ส่องกระจกด่วน! ไฝบนหน้าจุดไหนควรเก็บ-ควรเอาออก เช็ก 7 ตำแหน่งไฝมงคล', 'ไทยรัฐออนไลน์', 'https://www.thairath.co.th/horoscope/belief/2944418'),
  s('ไฝแบบไหนเรียกว่า ไฝมงคล? ตำแหน่งไฝขี้แมลงวันบนร่างกาย', 'Wongnai Beauty', 'https://www.wongnai.com/articles/fleck-on-body-meaning', 2021),
  s('10 ตำแหน่ง ไฝโชคดี บนใบหน้าและร่างกาย', 'Sanook', 'https://www.sanook.com/horoscope/280727/'),
  s('ไฝเสน่ห์ & 8 ตำแหน่งไฝที่ควรกำจัด', 'Central', 'https://www.central.co.th/e-shopping/moles-should-we-remove-or-should-we-leave-them-alone'),
  s('相理衡真 (头面痣神断, 身体上下痣神断)', 'Qing dynasty text, copied by 新浪', 'https://k.sina.cn/article_6639324714_18bbc0e2a00100awtz.html'),
  s('ไฝแบบไหนอันตราย (สมาคมแพทย์ผิวหนังแห่งประเทศไทย)', 'ไทยรัฐออนไลน์', 'https://www.thairath.co.th/horoscope/belief/2930914'),
]
