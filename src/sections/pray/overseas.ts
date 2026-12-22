// Japanese and Chinese shrines outside Asia that are known for a kind of wish (J102). They belong to two of the
// first six peoples, so they stand in the app's own list, last, and not in ./world/. Evidence:
// docs/world-2026/sections/places.md, and the pages below, opened again on 22 December 2026.
import type { Place } from './types.ts'
import { b } from './sources.ts'

const ja = (text: string) => [{ lang: b('Japanese', 'ญี่ปุ่น'), text }]
const zh = (text: string) => [{ lang: b('Chinese', 'จีน'), text }]
const SHINTO_COIN = b('Put a coin in the box, bow and make your wish. If the shrine has a sign showing how, follow it.', 'หยอดเหรียญลงกล่อง โค้ง แล้วขอพรในใจ ถ้าศาลเจ้ามีป้ายบอกวิธีไหว้ก็ทำตามป้าย')
const POLITE = b('Dress politely and keep your voice down.', 'แต่งกายสุภาพและพูดเบาๆ')

export const OVERSEAS_PLACES: Place[] = [
  {
    id: 'izumo-hawaii',
    names: { en: 'Izumo Taishakyo Mission of Hawaii', th: 'ศาลเจ้าอิซุโมะ ฮาวาย', local: ja('ハワイ出雲大社') },
    kind: 'shinto-shrine',
    country: 'usa',
    region: b('Honolulu, Hawaii', 'โฮโนลูลู ฮาวาย'),
    address: '215 North Kukui Street, Honolulu, HI 96817',
    deity: b('Okuninushi, the god of good relationships at Izumo Taisha in Japan', 'เทพโอคุนินูชิ เทพแห่งความสัมพันธ์ องค์เดียวกับที่ศาลเจ้าอิซุโมะไทฉะในญี่ปุ่น'),
    askFor: ['love', 'money', 'safety'],
    why: b(
      'The priest here says his god looks after good relationships, happiness and business. Crowds come at New Year for charms and blessings, and people bring a new car or boat to be blessed for safe travel.',
      'พระชินโตของที่นี่บอกว่าเทพองค์นี้ดูแลเรื่องความสัมพันธ์และการค้า ช่วงปีใหม่คนมารับเครื่องรางและขอพรกันมาก ใครซื้อรถหรือเรือใหม่ก็พามาทำพิธีขอให้เดินทางปลอดภัย',
    ),
    howToPray: [SHINTO_COIN, b('For a car or boat blessing, book with the shrine first.', 'ถ้าจะทำพิธีให้รถหรือเรือ ให้จองกับศาลเจ้าก่อน')],
    offerings: [b('A coin for the box. Charms and blessings cost extra.', 'เหรียญสำหรับหยอดกล่อง ส่วนเครื่องรางและพิธีมีค่าใช้จ่ายแยก')],
    etiquette: [POLITE],
    hours: b('Shrine 8:00–17:00, charm office 8:30–17:00.', 'ศาลเจ้า 08:00–17:00 น. จุดรับเครื่องราง 08:30–17:00 น.'),
    getThere: b('About 15 minutes from Waikiki by car.', 'ขับรถจากไวกีกิราว 15 นาที'),
    visitNote: b('People of every background are welcome.', 'ใครก็ไปได้ ไม่ว่าจะนับถืออะไร'),
    sources: [
      { title: 'Izumo Taishakyo Mission of Hawaii', by: 'Honolulu Star-Bulletin', year: 2006, url: 'https://archives.starbulletin.com/2006/09/16/features/story02.html' },
      { title: 'Directions and hours', by: 'Izumo Taishakyo Mission of Hawaii', url: 'https://izumotaishahawaii.com/visit/' },
      { title: 'Blessings', by: 'Izumo Taishakyo Mission of Hawaii', url: 'https://izumotaishahawaii.com/services/blessings' },
    ],
  },
  {
    id: 'dazaifu-hawaii',
    names: { en: 'Hawaii Dazaifu Tenmangu', th: 'ศาลเจ้าดาไซฟุเท็มมังงู ฮาวาย', local: ja('ハワイ太宰府天満宮') },
    kind: 'shinto-shrine',
    country: 'usa',
    region: b('Honolulu, Hawaii', 'โฮโนลูลู ฮาวาย'),
    address: '1239 Olomea Street, Honolulu, HI 96817',
    deity: b('Tenjin, the god of learning, whose main shrine is Dazaifu Tenmangu in Japan. It shares its grounds with Hawaii Kotohira Jinsha.', 'เทพเท็นจิน เทพแห่งการเรียน ซึ่งมีศาลใหญ่อยู่ที่ดาไซฟุในญี่ปุ่น ที่นี่อยู่ในบริเวณเดียวกับศาลเจ้าโคโตฮิระ ฮาวาย'),
    askFor: ['study'],
    why: b(
      'Students and teachers come to ask for success in study. At the summer blessing in 2005 one man came because he had a board exam soon, and priests rang bells over each person.',
      'นักเรียนและครูมาขอให้เรียนดีและสอบผ่าน ในพิธีช่วงหน้าร้อนปี ค.ศ. 2005 มีคนมาขอพรก่อนสอบใบอนุญาต พระชินโตสั่นกระดิ่งเหนือศีรษะให้ทีละคน',
    ),
    howToPray: [SHINTO_COIN, b('You can go on any day. For the education blessing, ask the shrine for the date.', 'ไปไหว้วันไหนก็ได้ ถ้าอยากร่วมพิธีขอพรเรื่องเรียน ให้ถามวันจากศาลเจ้า')],
    offerings: [b('A coin for the box.', 'เหรียญสำหรับหยอดกล่อง')],
    etiquette: [POLITE, b('If a blessing is going on for somebody else, wait outside.', 'ถ้ามีคนกำลังทำพิธีอยู่ ให้รอข้างนอกก่อน')],
    hours: b('Every day 8:30–16:00.', 'ทุกวัน 08:30–16:00 น.'),
    sources: [
      { title: 'Divine wisdom', by: 'Honolulu Star-Bulletin', year: 2005, url: 'https://archives.starbulletin.com/2005/08/08/news/weekend.html' },
      { title: 'Hawaii Kotohira Jinsha and Hawaii Dazaifu Tenmangu', by: 'The shrine', url: 'https://e-shrine.org/' },
    ],
  },
  {
    id: 'byodo-in-bell',
    names: { en: 'The bell of the Byodo-In Temple, Oʻahu', th: 'ระฆังวัดเบียวโดอิน ฮาวาย', local: ja('平等院テンプル') },
    kind: 'buddhist-temple',
    country: 'usa',
    region: b('Kāneʻohe, Oʻahu, Hawaii', 'คาเนโอเฮ เกาะโออาฮู ฮาวาย'),
    address: '47-200 Kahekili Highway, Kaneohe, HI 96744',
    deity: b('Amida Buddha, in a hall copied from the Byodo-in temple in Uji, Japan', 'พระอมิตาภพุทธเจ้า ในวิหารที่สร้างตามแบบวัดเบียวโดอิน เมืองอุจิ ประเทศญี่ปุ่น'),
    askFor: ['luck'],
    why: b('Visitors ring the three-ton bell before they go in. It is said to bring happiness and a long life.', 'คนตีระฆังใบใหญ่ก่อนเข้าวัด เชื่อกันว่าช่วยให้มีความสุขและอายุยืน ระฆังนี้หนักถึง 3 ตัน'),
    howToPray: [b('Ring the bell once, gently, with the hanging beam.', 'ตีระฆังเบาๆ หนึ่งครั้งด้วยท่อนไม้ที่แขวนไว้'), b('Then go into the hall and bow to the Buddha.', 'แล้วเข้าไปกราบพระในวิหาร')],
    offerings: [b('Nothing is needed.', 'ไม่ต้องเตรียมอะไร')],
    etiquette: [b('Take off your shoes before you go into the hall.', 'ถอดรองเท้าก่อนเข้าวิหาร'), b('The temple stands in a cemetery, so keep quiet near the graves.', 'วัดอยู่ในสุสาน เดินผ่านหลุมศพให้เงียบๆ')],
    hours: b('Every day 8:30–16:30, last entry 16:15. Closed on Thanksgiving Day and 25 December.', 'ทุกวัน 08:30–16:30 น. เข้าได้ถึง 16:15 น. ปิดวันแทงส์กิฟวิงของอเมริกาและวันที่ 25 ธันวาคม'),
    fee: b('There is an entrance fee, and parking is paid for separately. The price is on the temple’s ticket page.', 'มีค่าเข้า และค่าที่จอดรถแยกต่างหาก ดูราคาที่หน้าขายตั๋วของวัด'),
    thanks: [b('Nothing is expected of you.', 'ไม่ต้องกลับมาทำอะไรเพิ่ม')],
    sources: [
      { title: 'Explore: the sacred bell', by: 'The Byodo-In Temple', url: 'https://byodo-in.com/explore/' },
      { title: 'Byodo-In Temple on Oahu', by: 'Shaka Guide', url: 'https://www.shakaguide.com/article/oahu/byodo-in-temple' },
      { title: 'The Byodo-In Temple: hours', by: 'The temple', url: 'https://byodo-in.com/' },
    ],
  },
  {
    id: 'kong-chow-san-francisco',
    names: { en: 'Kong Chow Temple', th: 'ศาลเจ้ากงเจา ซานฟรานซิสโก', local: zh('岡州古廟') },
    kind: 'chinese-shrine',
    country: 'usa',
    region: b('Chinatown, San Francisco', 'ไชนาทาวน์ ซานฟรานซิสโก'),
    address: '855 Stockton Street, San Francisco, CA 94108',
    deity: b('Guan Yu, the god of loyalty', 'เทพเจ้ากวนอู'),
    askFor: ['work'],
    why: b(
      'People ask Guan Yu here about a result they are waiting for. The best-known story is from 1948: Mrs Truman is said to have asked about her husband’s election, and he won when most people expected him to lose.',
      'คนมาขอเทพเจ้ากวนอูเรื่องผลที่กำลังรออยู่ เรื่องที่เล่ากันมากที่สุดคือปี ค.ศ. 1948 ภรรยาของประธานาธิบดีทรูแมนมาขอเรื่องผลเลือกตั้งของสามี แล้วเขาก็ชนะทั้งที่คนส่วนใหญ่คิดว่าจะแพ้',
    ),
    howToPray: [b('Bow to Guan Yu, tell him your name and say what result you hope for.', 'ไหว้เทพเจ้ากวนอู บอกชื่อตัวเอง แล้วบอกผลที่อยากได้')],
    offerings: [b('Incense, flowers or fruit.', 'ธูป ดอกไม้ หรือผลไม้')],
    etiquette: [POLITE],
    dont: [b('Don’t take photos inside.', 'ห้ามถ่ายรูปข้างใน')],
    getThere: b('On foot in Chinatown.', 'เดินไปได้จากในไชนาทาวน์'),
    visitNote: b('Visitors are welcome. No page of the temple’s own gives its hours, so ring first.', 'คนทั่วไปเข้าไปไหว้ได้ ไม่พบเวลาเปิดจากศาลเจ้าเอง โทรถามก่อนจะดีกว่า'),
    sources: [{ title: 'Kong Chow Temple', by: 'Chinatownology', url: 'https://chinatownology.com/kong_chow_temple.html' }],
  },
  {
    id: 'sze-yup-sydney',
    names: { en: 'Sze Yup Kwan Ti Temple', th: 'ศาลเจ้ากวนอูซีหยับ ซิดนีย์', local: zh('四邑關帝廟') },
    kind: 'chinese-shrine',
    country: 'australia',
    region: b('Glebe, Sydney', 'ย่านเกลบ ซิดนีย์'),
    address: '2 Edward Street, Glebe NSW 2037',
    deity: b('Guan Yu, the god of loyalty. A side hall is for good fortune.', 'เทพเจ้ากวนอู มีห้องข้างสำหรับขอโชคลาภด้วย'),
    askFor: ['work', 'money'],
    why: b(
      'People ask Guan Yu for guidance and a blessing before an important business decision. Chinese families who came to Sydney began this over a hundred years ago, and many still do it.',
      'คนมาขอคำแนะนำจากเทพเจ้ากวนอูก่อนตัดสินใจเรื่องธุรกิจครั้งสำคัญ คนจีนที่ย้ายมาซิดนีย์ทำกันมากว่าร้อยปี ทุกวันนี้หลายคนก็ยังทำอยู่',
    ),
    howToPray: [b('Light incense where others do, and bow.', 'จุดธูปตรงที่คนอื่นจุดกัน แล้วไหว้'), b('Tell Guan Yu your plan and ask him to guide you.', 'เล่าแผนของตัวเองให้เทพเจ้ากวนอูฟัง แล้วขอให้ช่วยชี้ทาง')],
    offerings: [b('Incense, flowers and fruit.', 'ธูป ดอกไม้ และผลไม้')],
    etiquette: [b('Take off your shoes before you go in.', 'ถอดรองเท้าก่อนเข้าไป'), POLITE],
    hours: b('Every day 10:00–17:00.', 'ทุกวัน 10:00–17:00 น.'),
    getThere: b('Less than ten minutes’ walk from the Jubilee Park light rail stop.', 'เดินไม่ถึง 10 นาทีจากป้ายรถรางจูบิลีพาร์ก'),
    sources: [
      { title: 'Sze Yup Temple', by: 'The Glebe Society', url: 'https://glebesociety.org.au/buildings/sze-yup-temple/' },
      { title: 'Sze Yup Chinese Temple', by: 'The Rambling Wombat', year: 2017, url: 'https://theramblingwombat.com/2017/05/22/sze-yup-chinese-temple/' },
      { title: 'Sze Yup Kwan Ti Temple', by: 'Time Out Sydney', url: 'https://timeout.com/sydney/museums/sze-yup-kwan-ti-temple' },
    ],
  },
]
