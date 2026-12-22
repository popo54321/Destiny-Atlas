// The bracelet maker's guide (ROADMAP J2): bead sizes, how much to add to the wrist, and what each
// tradition says about which wrist to wear a lucky bracelet on and when. Every page here was opened
// and read on 21 December 2026. What a source does not say is left out: no source we could open
// gives a Korean custom, a Japanese day to start, or a cord thickness.
import type { CultureId } from '../../arts/ids.ts'
import type { Both, Source } from '../content.types.ts'
import type { CharmWish } from './types.ts'
import { b } from './sources.ts'

export const BRACELET_SRC = {
  // Sizes and making.
  perlesCount: { title: 'How many beads do you need to make a bracelet or necklace?', by: 'Perles & Co', url: 'https://www.perlesandco.co.uk/ressources/ft22611-combien-de-perles-utiliser-pour-faire-un-bracelet-ou-un-collier.html' },
  fmgStretch: { title: 'How to make a stretch bracelet (video tutorial with instructions)', by: 'Fire Mountain Gems and Beads', url: 'https://www.firemountaingems.com/learn/categories/jewelry-medium/bead-stringing/how-tos-on-bead-stringing/A904-video-tutorial-with-instructions.html' },
  ccBracelets: { title: 'The Complete Guide to Crystal Bracelets: How to Choose, Wear & Stack', by: 'Crystals.com', year: 2026, url: 'https://www.crystals.com/blogs/news/the-complete-guide-to-crystal-bracelets-how-to-choose-wear-stack' },
  // Thai belief.
  sanookWrist: { title: 'ใส่สร้อยข้อมือมงคลข้างไหนดี? ถึงจะเฮงและปัง', by: 'สนุก (อาจารย์ควีน มหาเลียบ)', year: 2022, url: 'https://www.sanook.com/horoscope/224877/' },
  lemon8Wrist: { title: 'กำไลหินควรใส่ข้างไหน? มือซ้ายรับพลังงาน มือขวาปล่อยพลังงาน', by: 'Lemon8, ดีญ่า กำไลจัดตามธาตุวันเกิด (a bracelet seller)', year: 2025, url: 'https://www.lemon8-app.com/@dhiya.stone/7524312994139357704?region=th' },
  cheewajit: { title: 'หมอเอ้แนะนำสาวๆ เสริมดวงให้สดใส ด้วยกำไลหินนำโชคตามราศี', by: 'ชีวจิต (อาจารย์เอ้ ศศิพร จันทร์ศิริ)', year: 2019, url: 'https://cheewajit.com/lifestyle/140778.html' },
  pptv: { title: '"กำไลหิน" เปิดทริคเลือกอย่างไรให้เข้ากับเรา ตามความหมาย-วันเกิด-ราศี', by: 'PPTV Online', year: 2023, url: 'https://www.pptvhd36.com/news/%E0%B9%84%E0%B8%A5%E0%B8%9F%E0%B9%8C%E0%B8%AA%E0%B9%84%E0%B8%95%E0%B8%A5%E0%B9%8C/197423' },
  // Chinese belief.
  uptogoPixiu: { title: '貔貅要戴哪一邊？掌握神獸佩戴方向與招財禁忌密碼', by: 'UpToGo', url: 'https://uptogo.com.tw/%E5%91%BD%E7%90%86/%E9%A2%A8%E6%B0%B4/%E8%B2%94%E8%B2%85%E8%A6%81%E6%88%B4%E5%93%AA%E4%B8%80%E9%82%8A%EF%BC%9F/' },
  // Hindu belief.
  jagranThread: { title: 'What Is The Significance Of Wearing A Red Thread Around The Wrist In Hinduism?', by: 'The Daily Jagran', year: 2026, url: 'https://www.thedailyjagran.com/spiritual/what-is-the-significance-of-wearing-a-red-thread-around-the-wrist-in-hinduism-10321615' },
  kautuka: { title: 'Kautuka', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Kautuka' },
  drikGems: { title: 'Gemstone in Vedic Jyotisha', by: 'Drik Panchang', url: 'https://www.drikpanchang.com/jyotisha/gemstone/info/gemstone.html' },
  // Japanese belief.
  allAbout: { title: 'パワーストーンの身につけ方……ブレスレットやネックレスの場合は?', by: 'All About (山本奈央)', url: 'https://allabout.co.jp/gm/gc/416291' },
} satisfies Record<string, Source>

/** Bead sizes, in millimetres, that crystal bracelets come in (Crystals.com: 4 mm delicate to 10 mm a statement). */
export const BEAD_SIZES = [4, 6, 8, 10] as const
export type BeadSize = (typeof BEAD_SIZES)[number]

/** How loose the bracelet sits. Perles & Co: add 1 to 2 cm to the wrist so it is neither too tight nor too loose. */
export const FITS = { close: 1, loose: 2 } as const
export type Fit = keyof typeof FITS

/** Cord to add for tying, in cm. Fire Mountain Gems: add 4 inches (about 10 cm) to tie a secure knot. */
export const CORD_EXTRA_CM = 10
/** Spare beads to buy. Perles & Co: "Always add 2-3 beads as a safety margin." */
export const SPARE_BEADS = '2–3'

/** Wrist sizes the maker accepts, in cm. */
export const WRIST_MIN = 10
export const WRIST_MAX = 30
/** Where the wrist box starts: the small size Crystals.com gives (a 16 cm wrist). */
export const WRIST_START = 16

/** What one tradition says about which wrist, and when to wear or take off a lucky bracelet. */
export interface WristWay {
  culture: CultureId
  /** The answer in a few words. */
  wrist: Both
  /** The wishes the source's rule is about, when it is not a rule for bracelets in general ([] for none of them). */
  only?: readonly CharmWish[]
  /** What that rule is about, for the card when nothing better fits. */
  onlyNote?: Both
  /** More on the wrist, each line as belief, with who says it. */
  detail: Both[]
  /** When to put it on and take it off. Empty when no source says. */
  when: Both[]
  sources: Source[]
}

const S = BRACELET_SRC

/** The traditions with a source, in the app's culture order. Korean is left out: no source we opened says. */
export const WRIST_WAYS: readonly WristWay[] = [
  {
    culture: 'chinese',
    wrist: b('Left wrist, to draw money in', 'ข้อมือซ้าย เพื่อดึงเงินเข้า'),
    only: ['money'],
    onlyNote: b('The Chinese rule we found is for money bracelets, worn on the left. For anything else, wear it on the wrist that is comfortable.', 'กฎของจีนที่พบใช้กับกำไลเรียกเงิน ให้ใส่ข้อมือซ้าย ถ้าเป็นเรื่องอื่นใส่ข้างที่สะดวกได้เลย'),
    detail: [
      b(
        'Feng shui teaching holds that energy comes in on the left and goes out on the right (左進右出), so a pixiu (貔貅) bracelet worn for money goes on the left wrist, according to UpToGo.',
        'ตามหลักฮวงจุ้ย พลังเข้าทางซ้ายและออกทางขวา (左進右出) กำไลปี่เซียะ (貔貅) ที่ใส่เรียกเงินจึงใส่ข้อมือซ้าย ตามที่ UpToGo เขียนไว้',
      ),
      b('The pixiu\'s head should face outward, towards the hand, so it does not "eat" its owner\'s own luck.', 'หัวปี่เซียะต้องหันออกไปทางมือ ไม่หันเข้าหาตัว เชื่อกันว่าถ้าหันเข้าจะกินโชคของเจ้าของเอง'),
      b('A black obsidian pixiu may go on the right wrist, worn to keep bad luck away.', 'ปี่เซียะหินออบซิเดียนดำใส่ข้อมือขวาได้ ใส่เพื่อกันเคราะห์'),
    ],
    when: [
      b('Take it off to sleep and to bathe.', 'ถอดก่อนนอนและก่อนอาบน้ำ'),
      b('If you want it to work fully, the tradition is to have it blessed (開光) before you first wear it.', 'ถ้าอยากให้ได้ผลเต็มที่ ตามธรรมเนียมจะนำไปเบิกเนตร (開光) ก่อนใส่ครั้งแรก'),
    ],
    sources: [S.uptogoPixiu],
  },
  {
    culture: 'japanese',
    wrist: b('Left wrist most of the time', 'ข้อมือซ้ายเป็นหลัก'),
    detail: [
      b(
        'Japanese power-stone writer Nao Yamamoto says a stone on the left wrist takes its energy into you, so wishes for protection and health go on the left.',
        'ยามาโมโตะ นาโอะ นักเขียนเรื่องหินพลังของญี่ปุ่น บอกว่าหินบนข้อมือซ้ายจะดึงพลังเข้าตัว คำขอเรื่องคุ้มครองและสุขภาพจึงใส่ข้างซ้าย',
      ),
      b(
        'On the right wrist a stone sends energy out, so move it to the right for a while when you need to perform: telling someone you love them, a big chance at success, a match you want to win.',
        'หินบนข้อมือขวาจะปล่อยพลังออก เวลาต้องลงมือทำเรื่องสำคัญ เช่น สารภาพรัก อยากประสบความสำเร็จ หรืออยากชนะ ให้ย้ายมาใส่ข้างขวาชั่วคราว',
      ),
    ],
    when: [],
    sources: [S.allAbout],
  },
  {
    culture: 'thai',
    wrist: b('Either wrist: whichever is comfortable', 'ใส่ข้างไหนก็ได้ ข้างที่สะดวก'),
    detail: [
      b(
        'Thai astrologer Queen Mahaliap tells Sanook that a lucky piece is lucky on either side. If you write and work with your right hand and the bracelet gets in the way, wear it on the left. Faith counts for more than the side.',
        'อาจารย์ควีน มหาเลียบ บอกกับสนุกว่าของมงคลใส่ข้างไหนก็มงคล ถ้าถนัดขวาแล้วกำไลเกะกะเวลาเขียนหรือทำงาน ก็ย้ายมาใส่ข้างซ้าย ใจที่ศรัทธาสำคัญกว่าข้าง',
      ),
      b(
        'Some Thai bracelet sellers follow the Western idea instead: stones that draw things in on the left, stones that protect on the right.',
        'ร้านกำไลหินไทยบางร้านใช้หลักแบบตะวันตก หินที่ดึงดูดใส่ซ้าย หินที่ป้องกันใส่ขวา',
      ),
    ],
    when: [
      b('Fortune teller Ae Sasiporn tells Cheewajit that a stone bracelet needs no blessing ceremony before you wear it, and you need not wear it all the time.', 'อาจารย์เอ้ ศศิพร บอกกับชีวจิตว่ากำไลหินไม่จำเป็นต้องปลุกเสกก่อนใส่ และไม่ต้องใส่ตลอดเวลาก็ได้'),
      b('Some leave it out in the light of a full moon for one night before they first wear it.', 'บางคนนำไปตากแสงจันทร์คืนพระจันทร์เต็มดวงหนึ่งคืนก่อนใส่ครั้งแรก'),
      b('PPTV advises not to wear it in the shower.', 'PPTV แนะนำว่าไม่ควรใส่อาบน้ำ'),
    ],
    sources: [S.sanookWrist, S.lemon8Wrist, S.cheewajit, S.pptv],
  },
  {
    culture: 'indian',
    wrist: b('Right wrist for men and unmarried women, left for married women', 'ผู้ชายและผู้หญิงโสดใส่ข้อมือขวา ผู้หญิงแต่งงานแล้วใส่ข้อมือซ้าย'),
    only: [],
    onlyNote: b('The Indian rule we found is for the red temple thread, so wear a stone bracelet on the wrist that is comfortable.', 'กฎของอินเดียที่พบใช้กับด้ายแดงจากวัด ส่วนกำไลหินใส่ข้างที่สะดวกได้เลย'),
    detail: [
      b(
        'This is the custom for the sacred red thread (kalava) that a priest ties at a temple. The Daily Jagran gives it this way; Wikipedia says more simply that men wear it on the right and women on the left.',
        'นี่คือธรรมเนียมของด้ายแดงศักดิ์สิทธิ์ (กาลาวา) ที่พราหมณ์ผูกข้อมือให้ที่วัด เดอะเดลีจากรันเขียนไว้แบบนี้ ส่วนวิกิพีเดียบอกแค่ว่าผู้ชายผูกข้างขวา ผู้หญิงผูกข้างซ้าย',
      ),
    ],
    when: [
      b('The thread is tied after prayers at a temple, or before a prayer ceremony (puja) begins.', 'ด้ายจะผูกหลังสวดที่วัด หรือก่อนเริ่มพิธีบูชา'),
      b(
        'For a gem worn for a planet, Drik Panchang gives the day to put it on first: the planet\'s own weekday, mostly in the waxing half of the month (Shukla Paksha). Ruby on a Sunday, pearl on a Monday, red coral on a Tuesday, emerald on a Wednesday, yellow sapphire on a Thursday, diamond on a Friday, blue sapphire on a Saturday. It writes about rings and says nothing about bracelets.',
        'สำหรับพลอยที่ใส่ตามดาว Drik Panchang บอกวันที่ควรใส่ครั้งแรกไว้ว่าเป็นวันของดาวนั้น ส่วนใหญ่ในช่วงข้างขึ้น (ศุกลปักษ์) ทับทิมวันอาทิตย์ มุกวันจันทร์ ปะการังแดงวันอังคาร มรกตวันพุธ บุษราคัมวันพฤหัสบดี เพชรวันศุกร์ ไพลินวันเสาร์ ทั้งหมดนี้พูดถึงแหวน ไม่ได้พูดถึงกำไล',
      ),
    ],
    sources: [S.jagranThread, S.kautuka, S.drikGems],
  },
  {
    culture: 'western',
    wrist: b('Left to take in, right to give out', 'ซ้ายรับพลัง ขวาส่งพลังออก'),
    detail: [
      b(
        'Crystals.com calls your non-dominant hand the receiving hand: wear the stones you want to absorb on the left, and the ones you want to radiate on the right. It adds that these are guidelines, so wear it wherever feels right.',
        'Crystals.com เรียกมือข้างที่ไม่ถนัดว่ามือรับ หินที่อยากรับพลังใส่ซ้าย หินที่อยากส่งพลังออกใส่ขวา และบอกว่านี่เป็นแนวทาง ไม่ใช่กฎ ใส่ข้างที่รู้สึกว่าเหมาะกับตัวเองก็ได้',
      ),
    ],
    when: [
      b('Take it off before you shower: soap and hot water weaken stretch cord.', 'ถอดก่อนอาบน้ำ สบู่กับน้ำร้อนทำให้เอ็นยืดเสื่อมเร็ว'),
      b('Take it off before a workout: sweat can dull the softer stones.', 'ถอดก่อนออกกำลังกาย เหงื่อทำให้หินเนื้ออ่อนหมองได้'),
    ],
    sources: [S.ccBracelets],
  },
]

/** The sources of the bead sizes and the making steps. */
export const MAKING_SOURCES: readonly Source[] = [S.perlesCount, S.fmgStretch, S.ccBracelets]
