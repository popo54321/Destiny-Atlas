// Plain words for the Flying Stars cards on the Readings page: what each
// square of the home is good for, what each personal direction brings and
// what the year's visiting stars mean, so the cards make sense without
// knowing feng shui. The Chinese terms and star numbers stay as small notes.
import { thaiYear } from '../../i18n/thai.ts'
import type { Lang } from '../../i18n/lang.ts'
import { timely, type FormationId, type MansionStar, type Palace } from './flyingstars.ts'
import { hasFive, touchyMoney, type Sector } from './home.ts'
import type { VisitKind } from './home.types.ts'

/** What a square of the home is good for, decided from its two stars. `uneasy` is a part for rest with a 5 in it (J86). */
export type CellKind = 'both' | 'money' | 'touchy' | 'rest' | 'uneasy' | 'weak' | 'everyday' | 'centre'

export interface PlainFlyingStarsView {
  intro: string
  number: [string, string]
  /** How the number was worked out, and the tie-break note when the raw number was 5. */
  how: (o: { year: number; male: boolean; tie: boolean }) => string
  group: (east: boolean) => string
  /** A personal direction in a few words, for the list. */
  mansion: Record<MansionStar, string>
  /** The same in one or two words, for the small squares. */
  mansionShort: Record<MansionStar, string>
  yourNumber: string
  formation: Record<FormationId, string>
  /** A pattern whose 20 years are over. */
  past: (name: string, from: number, to: number) => string
  /** The home in one plain line. */
  summary: (o: { back: string; front: string; from: number; to: number }) => string
  /** Which 20 years decide how strong each part is. */
  readNow: (from: number, to: number) => string
  /** The heading of the list of what every part gets. */
  bringsYear: (y: number) => string
  bringsMonth: string
  facingLabel: string
  periodLabel: string
  periodOption: (from: number, to: number, p: number) => string
  faces: (dir: string, deg: string) => string
  usual: string
  adjusted: (off: number) => string
  onLine: string
  measure: string
  cell: Record<CellKind, [string, string]>
  /** The same as a sentence, for the panel beside the grid. */
  cellSentence: Record<CellKind, string>
  showYear: (y: number) => string
  showMonth: string
  gridNote: string
  front: string
  back: string
  centre: string
  forYou: string
  balance: string
  details: string
  stars: (o: { m: string; f: string; base: number }) => string
  thisYear: string
  thisMonth: string
  yearStar: (n: number) => string
  monthStar: (n: number) => string
  visit: Record<VisitKind, (kind: 'year' | 'month') => string>
}

const EN: PlainFlyingStarsView = {
  intro:
    'Feng shui looks at which ways suit you and how lucky each part of your home is. Your personal directions come from your birth year and never change. The home’s luck comes from the way its front faces and when it was built or moved into, and it shifts a little every year and every month.',
  number: ['Your direction number', 'Gua 命卦, from the Eight Mansions school 八宅'],
  how: (o) =>
    `Worked out from your birth year, ${o.year} (each year starts on about 4 February), counted for a ${o.male ? 'man' : 'woman'}.${o.tie ? ' Your number first came out as 5, and teachers disagree on what 5 becomes, so this is the most common answer.' : ''}`,
  group: (east) => (east ? 'Your good directions are north, south, east and south-east.' : 'Your good directions are north-west, west, north-east and south-west.'),
  mansion: {
    shengQi: 'success and money (your best)',
    tianYi: 'health and help from others',
    yanNian: 'love and family harmony',
    fuWei: 'calm and focus',
    huoHai: 'small setbacks',
    liuSha: 'gossip and wasted effort',
    wuGui: 'fire, theft and betrayal',
    jueMing: 'loss and illness (your worst)',
  },
  mansionShort: { shengQi: 'money', tianYi: 'health', yanNian: 'love', fuWei: 'focus', huoHai: 'setbacks', liuSha: 'gossip', wuGui: 'theft', jueMing: 'worst' },
  yourNumber: 'you',
  formation: {
    wangShanWangXiang: 'The best layout',
    shangShanXiaShui: 'Reversed layout',
    shuangXingDaoXiang: 'Money luck at the front',
    shuangXingDaoZuo: 'Health luck at the back',
    fuYinMountain: 'Health luck tends to stall',
    fuYinFacing: 'Money luck tends to stall',
    fanYinMountain: 'Health luck tends to flip',
    fanYinFacing: 'Money luck tends to flip',
    parentString: 'Linked for lasting luck',
    pearlString: 'Luck flows smoothly',
    heShiMountain: 'Linked for health',
    heShiFacing: 'Linked for money',
    heShiCouple: 'Health and money work together',
  },
  past: (name, from, to) => `${name}, ${from} to ${to} only`,
  readNow: (from, to) => `What each part is good for is read for the 20 years we are in, ${from} to ${to}, whatever year the home was built.`,
  bringsYear: (y) => `What ${y} brings to each part of the home`,
  bringsMonth: 'What this month brings to each part of the home',
  summary: (o) => `The back faces ${o.back} and the front faces ${o.front}. Read for a home built or moved into between ${o.from} and ${o.to}.`,
  facingLabel: 'Which way the front faces (compass degrees)',
  periodLabel: 'When it was built or moved into',
  periodOption: (from, to, p) => `${from} to ${to} (period ${p})`,
  faces: (dir, deg) => `The front faces ${dir} (${deg}).`,
  usual: 'It points near the middle of that direction, so the usual chart is used.',
  adjusted: (off) => `It points ${off}° off the middle of that direction, so a slightly adjusted chart is used.`,
  onLine: 'It sits right on the line between two directions, so measure again from a few spots.',
  measure:
    'How to measure: stand outside the main door (in a condo, at the balcony or the largest window) and point a compass straight out, away from the house. Take a few readings away from cars and metal. The front is the side with the most light, view or activity, usually the main door side. Use the year the home was built or the year you moved in; some teachers also count again from a big renovation. Years change on about 4 February.',
  cell: {
    both: ['good for money', 'and for rest'],
    money: ['good for money', 'keep it busy'],
    touchy: ['good for money', 'but no drilling'],
    rest: ['good for rest', 'keep it calm'],
    uneasy: ['fine to sleep', 'but not the best'],
    weak: ['weak spot', 'keep it quiet'],
    everyday: ['everyday use', ''],
    centre: ['keep it open', 'and tidy'],
  },
  cellSentence: {
    both: 'Good for money and for rest.',
    money: 'Good for money: keep it busy.',
    touchy: 'Good for money but touchy: use it, with no drilling or loud work, and something metal there.',
    rest: 'Good for rest: keep it calm.',
    uneasy: 'Good for rest, but trouble sits here too, so another part makes a better bedroom. If your bed is here, keep the room calm.',
    weak: 'A weak spot: keep it quiet.',
    everyday: 'Fine for everyday use.',
    centre: 'Keep it open and tidy.',
  },
  showYear: (y) => `Show this year’s changes, ${y} (Y)`,
  showMonth: 'Show this month’s changes (M)',
  gridNote:
    'South is at the top, as on Chinese charts. Each square is a part of the home, seen from its centre. The words say what that part is good for; tap a square to read more. Green squares are the luckiest and red the weakest. The small numbers are the stars feng shui teachers read: people and health at top left (mountain star 山星), money at top right (facing star 向星) and the building era below (base star 運星).',
  front: 'front',
  back: 'back',
  centre: 'Centre',
  forYou: 'For you personally',
  balance: 'To balance it',
  details: 'Details for feng shui readers',
  stars: (o) => `Mountain star 山星 ${o.m} · facing star 向星 ${o.f} · base star 運星 ${o.base}`,
  thisYear: 'This year',
  thisMonth: 'This month',
  yearStar: (n) => `year star 年星 ${n}`,
  monthStar: (n) => `month star 月星 ${n}`,
  visit: {
    fiveOnHeavy: (k) => `the ${k}’s worst luck lands on a spot that is already weak, so keep it very quiet and do no drilling (五黃)`,
    five: (k) => `the ${k}’s worst luck arrives, so do no building work or drilling and keep it quiet (五黃)`,
    twoOnFive: () => 'illness luck lands on a weak spot, so look after your health and keep it calm (二黑)',
    two: () => 'illness luck arrives, so keep it bright, airy and calm (二黑)',
    period: (k) => `the ${k}’s best luck arrives, so use this part more`,
    twoOnThree: () => 'illness luck and quarrels meet here, so keep it calm and airy and let arguments go (二黑)',
    threeOnTwo: () => 'quarrels are likely; warm lights or red and purple colours calm them',
    sevenOnThree: () => 'watch out for theft',
    nineOnEarth: () => 'it stirs up a weak spot, so avoid red and heat here',
    oneFour: () => 'very good for study, writing and exams',
    sixEight: () => 'very good for money and promotion',
    one: () => 'good for career moves, learning and meeting people',
    three: () => 'quarrels come easily; warm lights or red and purple colours calm them',
    four: () => 'good for study, writing, exams and romance',
    six: () => 'good for promotion, authority and help from people above you',
    seven: () => 'watch for theft, loss and breakages; check the locks and put valuables away',
    eight: () => 'steady money: good for savings and anything to do with property',
    nine: () => 'good for celebrations, weddings and good news',
    taiSui: () => 'do not dig here, and do not sit facing this way at work; having it behind you is fine (太歲)',
    breaker: (k) => `no building work here (${k === 'year' ? '歲破' : '月破'})`,
    sanSha: () => 'do not start building work here, and do not sit with your back to it (三煞)',
  },
}

const TH: PlainFlyingStarsView = {
  intro:
    'ฮวงจุ้ยดูว่าทิศไหนเข้ากับคุณ และแต่ละมุมของบ้านดีเรื่องอะไร ทิศประจำตัวคิดจากปีเกิดและไม่เปลี่ยน ส่วนของบ้านคิดจากทิศที่หน้าบ้านหันไปและปีที่สร้างหรือย้ายเข้า และเปลี่ยนเล็กน้อยทุกปีและทุกเดือน',
  number: ['เลขทิศประจำตัว', 'เลขกัว 命卦 จากสำนักแปดทิศ 八宅'],
  how: (o) =>
    `คิดจากปีเกิด ${thaiYear(o.year)} (ปีเริ่มราว 4 กุมภาพันธ์) นับแบบ${o.male ? 'ผู้ชาย' : 'ผู้หญิง'}${o.tie ? ' เลขของคุณออกมาเป็น 5 ก่อน และแต่ละอาจารย์เปลี่ยนเลข 5 ไม่เหมือนกัน ที่ใช้นี้เป็นแบบที่ใช้กันมากที่สุด' : ''}`,
  group: (east) => (east ? 'ทิศที่ดีของคุณคือ เหนือ ใต้ ตะวันออก และตะวันออกเฉียงใต้' : 'ทิศที่ดีของคุณคือ ตะวันตกเฉียงเหนือ ตะวันตก ตะวันออกเฉียงเหนือ และตะวันตกเฉียงใต้'),
  mansion: {
    shengQi: 'ความสำเร็จและเงิน (ดีที่สุด)',
    tianYi: 'สุขภาพและคนช่วยเหลือ',
    yanNian: 'ความรักและครอบครัว',
    fuWei: 'ความสงบและสมาธิ',
    huoHai: 'เรื่องติดขัดเล็กน้อย',
    liuSha: 'ข่าวลือและเหนื่อยเปล่า',
    wuGui: 'ระวังเรื่องไฟ ของหาย และความไว้ใจกัน',
    jueMing: 'ระวังเรื่องเงินและสุขภาพ (ควรเลี่ยงที่สุด)',
  },
  mansionShort: { shengQi: 'เงิน', tianYi: 'สุขภาพ', yanNian: 'ความรัก', fuWei: 'สมาธิ', huoHai: 'ติดขัด', liuSha: 'ข่าวลือ', wuGui: 'ของหาย', jueMing: 'ควรเลี่ยง' },
  yourNumber: 'คุณ',
  formation: {
    wangShanWangXiang: 'ผังบ้านที่ดีที่สุด',
    shangShanXiaShui: 'ผังกลับด้าน',
    shuangXingDaoXiang: 'หน้าบ้านดีเรื่องเงิน',
    shuangXingDaoZuo: 'หลังบ้านดีเรื่องสุขภาพ',
    fuYinMountain: 'เรื่องสุขภาพไม่ค่อยคืบหน้า',
    fuYinFacing: 'เรื่องเงินไม่ค่อยคืบหน้า',
    fanYinMountain: 'เรื่องสุขภาพขึ้นๆ ลงๆ',
    fanYinFacing: 'เรื่องเงินขึ้นๆ ลงๆ',
    parentString: 'ดีทั้งบ้านไปอีกนาน',
    pearlString: 'โชคดีทั่วทั้งบ้าน',
    heShiMountain: 'ดีทั้งบ้านเรื่องสุขภาพ',
    heShiFacing: 'ดีทั้งบ้านเรื่องเงิน',
    heShiCouple: 'สุขภาพกับเงินช่วยกัน',
  },
  past: (name, from, to) => `${name} เฉพาะปี ${thaiYear(from)} ถึง ${thaiYear(to)}`,
  readNow: (from, to) => `แต่ละมุมเหมาะกับอะไร ดูตามช่วง 20 ปีตอนนี้ คือปี ${thaiYear(from)} ถึง ${thaiYear(to)} ไม่ว่าบ้านจะสร้างปีไหน`,
  bringsYear: (y) => `ปี ${thaiYear(y)} แต่ละมุมของบ้านดีเรื่องอะไร`,
  bringsMonth: 'เดือนนี้แต่ละมุมของบ้านดีเรื่องอะไร',
  summary: (o) => `หลังบ้านหันไปทาง${o.back} หน้าบ้านหันไปทาง${o.front} คิดแบบบ้านที่สร้างหรือย้ายเข้าช่วงปี ${thaiYear(o.from)} ถึง ${thaiYear(o.to)}`,
  facingLabel: 'หน้าบ้านหันไปทางไหน (องศาเข็มทิศ)',
  periodLabel: 'ช่วงที่สร้างหรือย้ายเข้า',
  periodOption: (from, to, p) => `${thaiYear(from)} ถึง ${thaiYear(to)} (ยุค ${p})`,
  faces: (dir, deg) => `หน้าบ้านหันไปทาง${dir} (${deg})`,
  usual: 'ชี้ใกล้กึ่งกลางของทิศนั้น จึงใช้ผังแบบปกติ',
  adjusted: (off) => `ชี้ห่างจากกึ่งกลางของทิศนั้น ${off}° จึงใช้ผังที่ปรับเล็กน้อย`,
  onLine: 'ชี้อยู่บนเส้นแบ่งระหว่างสองทิศพอดี ลองวัดใหม่จากหลายๆ จุด',
  measure:
    'วิธีวัด: ยืนนอกประตูหลัก (คอนโดให้ยืนที่ระเบียงหรือหน้าต่างบานใหญ่ที่สุด) แล้วถือเข็มทิศชี้ตรงออกไปจากบ้าน วัดหลายๆ ครั้งให้ห่างจากรถและโลหะ หน้าบ้านคือด้านที่มีแสง วิว หรือคนเดินผ่านมากที่สุด มักเป็นด้านประตูหลัก ใช้ปีที่สร้างบ้านหรือปีที่ย้ายเข้า บางอาจารย์นับใหม่หลังรีโนเวตใหญ่ ปีเปลี่ยนราว 4 กุมภาพันธ์',
  cell: {
    both: ['ดีเรื่องเงิน', 'และพักผ่อน'],
    money: ['ดีเรื่องเงิน', 'ควรใช้บ่อยๆ'],
    touchy: ['ดีเรื่องเงิน', 'แต่อย่าเจาะ'],
    rest: ['เหมาะพักผ่อน', 'ให้สงบ'],
    uneasy: ['นอนได้', 'แต่มีมุมที่ดีกว่า'],
    weak: ['ต้องระวัง', 'อย่าเสียงดัง'],
    everyday: ['ใช้ได้ทั่วไป', ''],
    centre: ['เปิดให้โล่ง', 'เก็บให้เรียบร้อย'],
  },
  cellSentence: {
    both: 'ดีทั้งเรื่องเงินและการพักผ่อน',
    money: 'ดีเรื่องเงิน ควรใช้บ่อยๆ',
    touchy: 'ดีเรื่องเงินแต่ต้องระวัง ใช้ได้ แต่อย่าเจาะผนังหรือทำเสียงดัง และควรมีของโลหะไว้ตรงนั้น',
    rest: 'เหมาะกับการพักผ่อน ให้สงบไว้',
    uneasy: 'พักผ่อนได้ แต่มุมนี้มีเรื่องต้องระวังอยู่ด้วย มีมุมอื่นที่เหมาะเป็นห้องนอนมากกว่า ถ้าเตียงอยู่ตรงนี้ก็ให้ห้องสงบไว้',
    weak: 'มุมนี้ต้องระวังหน่อย ใช้น้อยๆ และอย่าทำเสียงดัง',
    everyday: 'ใช้งานทั่วไปได้',
    centre: 'เปิดให้โล่งและเก็บให้เรียบร้อย',
  },
  showYear: (y) => `แสดงสิ่งที่เปลี่ยนในปี ${thaiYear(y)} (ปี)`,
  showMonth: 'แสดงสิ่งที่เปลี่ยนในเดือนนี้ (เดือน)',
  gridNote:
    'ทิศใต้อยู่ด้านบนเหมือนผังจีน แต่ละช่องคือส่วนหนึ่งของบ้านเมื่อมองจากกลางบ้าน คำในช่องบอกว่าส่วนนั้นเหมาะกับอะไร กดที่ช่องเพื่ออ่านต่อ ช่องสีเขียวดีที่สุด ช่องสีแดงต้องระวังที่สุด ตัวเลขเล็กๆ คือดาวที่อาจารย์ฮวงจุ้ยใช้ดู มุมซ้ายบนเรื่องคนและสุขภาพ (ดาวภูเขา 山星) มุมขวาบนเรื่องเงิน (ดาวหน้าบ้าน 向星) ด้านล่างคือยุคของบ้าน (ดาวยุค 運星)',
  front: 'หน้า',
  back: 'หลัง',
  centre: 'กลางบ้าน',
  forYou: 'สำหรับคุณเอง',
  balance: 'วิธีปรับ',
  details: 'รายละเอียดสำหรับคนที่รู้ฮวงจุ้ย',
  stars: (o) => `ดาวภูเขา 山星 ${o.m} · ดาวหน้าบ้าน 向星 ${o.f} · ดาวยุค 運星 ${o.base}`,
  thisYear: 'ปีนี้',
  thisMonth: 'เดือนนี้',
  yearStar: (n) => `ดาวประจำปี 年星 ${n}`,
  monthStar: (n) => `ดาวประจำเดือน 月星 ${n}`,
  visit: {
    fiveOnHeavy: (k) => `${k === 'year' ? 'ปี' : 'เดือน'}นี้มุมนี้ต้องระวังที่สุด อย่าต่อเติม เจาะผนัง หรือทำเสียงดัง (五黃)`,
    five: (k) => `${k === 'year' ? 'ปี' : 'เดือน'}นี้มุมนี้ต้องระวัง อย่าต่อเติม เจาะผนัง หรือทำเสียงดัง (五黃)`,
    twoOnFive: () => 'มุมนี้ต้องระวังเรื่องสุขภาพเป็นพิเศษ ให้สงบไว้ (二黑)',
    two: () => 'มุมนี้ต้องระวังเรื่องสุขภาพ เปิดให้แสงเข้าและอากาศถ่ายเท (二黑)',
    period: (k) => `${k === 'year' ? 'ปี' : 'เดือน'}นี้มุมนี้ดีที่สุด ใช้ให้มากขึ้นได้`,
    twoOnThree: () => 'มุมนี้ต้องระวังเรื่องสุขภาพและเรื่องทะเลาะ ให้สงบ อากาศถ่ายเท และใจเย็นต่อกัน (二黑)',
    threeOnTwo: () => 'มักมีเรื่องทะเลาะ ไฟสีอุ่นหรือสีแดงสีม่วงช่วยให้เบาลง',
    sevenOnThree: () => 'ระวังขโมย',
    nineOnEarth: () => 'ช่วงนี้เลี่ยงสีแดงและของร้อนที่มุมนี้',
    oneFour: () => 'ดีมากกับการเรียน งานเขียน และการสอบ',
    sixEight: () => 'ดีมากกับเรื่องเงินและการเลื่อนตำแหน่ง',
    one: () => 'ดีกับงาน การเรียนรู้ และการเจอคนใหม่ๆ',
    three: () => 'ทะเลาะกันง่าย ไฟสีอุ่นหรือสีแดงสีม่วงช่วยให้เบาลง',
    four: () => 'ดีกับการเรียน งานเขียน การสอบ และความรัก',
    six: () => 'ดีกับการเลื่อนตำแหน่งและเรื่องที่ต้องให้ผู้ใหญ่ช่วย',
    seven: () => 'ระวังขโมย ของหาย และของพัง เช็กกุญแจและเก็บของมีค่าให้ดี',
    eight: () => 'เงินมั่นคง ดีกับการเก็บเงินและเรื่องบ้านที่ดิน',
    nine: () => 'ดีกับงานฉลอง งานแต่ง และข่าวดี',
    taiSui: () => 'อย่าขุดดินที่นี่ และอย่านั่งทำงานหันหน้าไปทางนี้ ถ้าอยู่ด้านหลังไม่เป็นไร (太歲)',
    breaker: (k) => `อย่าต่อเติมที่นี่ (${k === 'year' ? '歲破' : '月破'})`,
    sanSha: () => 'อย่าเริ่มงานก่อสร้างที่นี่ และอย่านั่งหันหลังให้ทางนี้ (三煞)',
  },
}

export const PLAIN_FS_VIEW: Record<Lang, PlainFlyingStarsView> = { en: EN, th: TH }

const hard = (s: Sector) => s.mountain === 5 || s.facing === 5 || (s.mountain === 2 && !timely(s.mountainState)) || (s.facing === 2 && !timely(s.facingState))

/** What a square of the home is good for: money when the facing star is in season, rest when the mountain star is. */
export function cellKind(s: Sector, palace: Palace): CellKind {
  if (palace === 'C') return 'centre'
  const money = timely(s.facingState)
  const rest = timely(s.mountainState)
  if (money && rest) return 'both'
  if (money) return touchyMoney(s) ? 'touchy' : 'money'
  if (rest) return hasFive(s) ? 'uneasy' : 'rest'
  if (s.tone === 'challenging' || hard(s)) return 'weak'
  return 'everyday'
}
