// The days of the Chinese gods at shrines, the 1st and 15th of each lunar month,
// and two more lunar festivals (ROADMAP J39), as Chinese families in Thailand and
// Taiwan keep them. Dates come from the Chinese lunar calendar in China's time.
import type { Festival } from './types.ts'
import { b, SRC } from './sources.ts'

const zh = (text: string) => ({ lang: b('Chinese', 'จีน'), text })
const FRUIT_TEA = b('Fruit, tea, flowers, incense and a pair of red candles.', 'ผลไม้ น้ำชา ดอกไม้ ธูป และเทียนแดง 1 คู่')
const SMOKE = b('Take care with incense, candles and burning paper: keep them away from curtains and children, and never leave them alone.', 'ระวังธูป เทียน และการเผากระดาษ ให้ห่างผ้าม่านและเด็ก และอย่าทิ้งไว้โดยไม่มีคนเฝ้า')

export const CHINESE_GOD_DAYS: Festival[] = [
  {
    id: 'god-of-wealth',
    names: { en: 'Days of the God of Wealth', th: 'วันไหว้ไฉ่ซิงเอี๊ย', local: [zh('接財神')] },
    origins: ['chinese'],
    kind: 'shrine',
    when: b('Twice around Chinese New Year. In Thailand families set a table on New Year’s night, from about 23:00 to 01:00. In China the day is the fifth of the first lunar month, when shops open again.', 'ช่วงตรุษจีนมี 2 วัน ในไทยนิยมตั้งโต๊ะไหว้คืนก่อนวันตรุษจีน ประมาณ 23:00–01:00 น. ส่วนในจีนไหว้วันที่ 5 เดือน 1 ซึ่งเป็นวันที่ร้านค้าเปิดทำการ'),
    whatFor: b(
      'People believe the God of Wealth comes down to earth at Chinese New Year. Families greet him to ask for a year with enough money, and shop owners time their first day of business to his day.',
      'เชื่อกันว่าไฉ่ซิงเอี๊ยเทพเจ้าโชคลาภเสด็จลงมาช่วงตรุษจีน ครอบครัวตั้งโต๊ะรับเพื่อขอให้ปีนี้มีเงินใช้ไม่ขาด เจ้าของร้านก็นิยมเปิดร้านวันแรกของปีให้ตรงกับวันของท่าน',
    ),
    offerings: [
      b('On New Year’s night: sweet food in bright colours, such as fruit, sweet rice balls and sago. No meat.', 'คืนตรุษจีน ของหวานสีสดใส เช่น ผลไม้ บัวลอย สาคู ไม่ใช้ของคาวหรือเนื้อสัตว์'),
      b('On the fifth day, as in China: fish, fruit and dumplings shaped like gold bars.', 'วันที่ 5 แบบในจีน ใช้ปลา ผลไม้ และเกี๊ยวทรงก้อนทอง'),
    ],
    whatToDo: [
      b('Set a small table at the front of the house, on a balcony or on the roof, facing the direction the year’s almanac gives.', 'ตั้งโต๊ะเล็กหน้าบ้าน ระเบียง หรือดาดฟ้า หันไปทางทิศที่ตำราของปีนั้นบอก'),
      b('Light incense, say your name and what you hope for this year.', 'จุดธูป บอกชื่อและเรื่องที่อยากขอในปีนี้'),
    ],
    avoid: [SMOKE],
    sources: [SRC.caishen, SRC.caishenTh, SRC.thairath2570],
  },
  {
    id: 'gods-return',
    names: { en: 'Welcoming the gods back', th: 'วันไหว้รับเจ้ากลับ', local: [zh('接神')] },
    origins: ['chinese'],
    kind: 'shrine',
    when: b('The fourth day of the first Chinese lunar month, three days after New Year’s Day.', 'วันที่ 4 เดือน 1 ตามปฏิทินจีน หลังวันตรุษจีน 3 วัน'),
    whatFor: b(
      'The gods of the house are said to go up to heaven at the end of the year and to come back on this day. It is the other half of the Kitchen God’s send-off.',
      'เชื่อกันว่าเทพเจ้าประจำบ้านขึ้นสวรรค์ช่วงสิ้นปีแล้วเสด็จกลับลงมาวันนี้ เป็นวันคู่กับวันไหว้ส่งเจ้าเตาไฟก่อนตรุษจีน',
    ),
    offerings: [b('Fruit, tea and lucky sweets.', 'ผลไม้ น้ำชา และขนมมงคล')],
    whatToDo: [b('Wipe the house shrine clean, set out the offerings and light incense to welcome them home.', 'เช็ดศาลเจ้าในบ้านให้สะอาด วางของไหว้ แล้วจุดธูปไหว้รับเจ้ากลับบ้าน')],
    sources: [SRC.thairath2570],
  },
  {
    id: 'jade-emperor',
    names: { en: 'Birthday of the Jade Emperor, god of heaven', th: 'วันไหว้ทีกง (วันประสูติเง็กเซียนฮ่องเต้)', local: [zh('天公誕')] },
    origins: ['chinese'],
    kind: 'shrine',
    when: b('The ninth day of the first Chinese lunar month, eight days after New Year’s Day.', 'วันที่ 9 เดือน 1 ตามปฏิทินจีน หลังวันตรุษจีน 8 วัน'),
    whatFor: b(
      'The Jade Emperor is the highest of the gods in Chinese folk belief. Hokkien families, many of them in Phuket and Penang, treat this day as one of the biggest of the year.',
      'เง็กเซียนฮ่องเต้หรือทีกงเป็นเทพเจ้าสูงสุดบนสวรรค์ตามความเชื่อจีน ครอบครัวเชื้อสายฮกเกี้ยนถือเป็นวันไหว้ใหญ่วันหนึ่งของปี',
    ),
    offerings: [
      b('Meat-free food on the highest table: noodles, fruit, cakes and vegetables.', 'โต๊ะชั้นบนสุดวางของเจ เช่น เส้นหมี่ ผลไม้ ขนม และผัก'),
      b('Meats and rice wine only on the lower tables, for the gods under him.', 'เนื้อสัตว์และเหล้าวางโต๊ะชั้นล่าง สำหรับเทพเจ้าองค์อื่นที่ลดหลั่นลงมา'),
      b('A pair of tall sugar cane stalks beside the table.', 'ต้นอ้อย 1 คู่ตั้งข้างโต๊ะ'),
    ],
    whatToDo: [b('Set the table outdoors in front of the house, early in the morning.', 'ตั้งโต๊ะกลางแจ้งหน้าบ้านตั้งแต่เช้า'), b('The full greeting is to kneel three times and bow nine times. Simply pressing your palms together is fine too.', 'แบบเต็มพิธีคือคุกเข่า 3 ครั้ง คำนับ 9 ครั้ง ไหว้ธรรมดาก็ได้')],
    avoid: [SMOKE],
    sources: [SRC.jade, SRC.jadeTh, SRC.thairath2570],
  },
  {
    id: 'earth-god',
    names: { en: 'Birthday of the Earth God', th: 'วันประสูติเจ้าที่จีน (แป๊ะกง)', local: [zh('土地公誕')] },
    origins: ['chinese'],
    kind: 'shrine',
    when: b('The second day of the second Chinese lunar month. Some shrines hold a second festival at the full moon of the eighth month.', 'วันที่ 2 เดือน 2 ตามปฏิทินจีน บางศาลเจ้าจัดงานอีกครั้งวันเพ็ญเดือน 8'),
    whatFor: b(
      'The Earth God, a kind old man with a white beard, looks after one piece of land and the people on it. His is the small red shrine on the floor of many Chinese homes and shops.',
      'เจ้าที่จีนเป็นเทพเจ้าผู้เฒ่าเคราขาวหน้าตาใจดี คอยดูแลที่ดินและคนที่อยู่ตรงนั้น ศาลสีแดงเล็กๆ ที่ตั้งบนพื้นในบ้านและร้านค้าคนจีนก็คือศาลของท่าน',
    ),
    offerings: [b('Oranges or other fruit with a lucky meaning, sweets, tea and rice wine.', 'ส้มหรือผลไม้มงคล ขนม น้ำชา และเหล้า'), b('Incense, and paper money burnt outside if your family does so.', 'ธูป และกระดาษเงินกระดาษทองเผานอกบ้าน ถ้าบ้านเคยทำ')],
    whatToDo: [b('Clean the floor shrine and give it fresh offerings.', 'ทำความสะอาดศาลเจ้าที่ แล้วเปลี่ยนของไหว้ใหม่'), b('Ask for good health, a peaceful home and steady trade.', 'ขอให้สุขภาพดี บ้านสงบ และค้าขายราบรื่น')],
    avoid: [SMOKE],
    sources: [SRC.tudigong, SRC.earthGodDays, SRC.taiwan],
  },
  {
    id: 'guanyin',
    names: { en: 'Guanyin’s days', th: 'วันสำคัญของเจ้าแม่กวนอิม', local: [zh('觀音誕')] },
    origins: ['chinese'],
    kind: 'shrine',
    when: b('The 19th day of the second, sixth and ninth Chinese lunar months: her birth, her enlightenment and the day she took vows.', 'วันที่ 19 เดือน 2 เดือน 6 และเดือน 9 ตามปฏิทินจีน คือวันประสูติ วันบรรลุธรรม และวันออกบวช'),
    whatFor: b(
      'Guanyin is the bodhisattva of kindness, who hears people in trouble. On her three days people visit her shrines, ask for help and try to be kind themselves.',
      'เจ้าแม่กวนอิมเป็นพระโพธิสัตว์แห่งความเมตตา คอยฟังทุกข์ของผู้คน ทั้ง 3 วันนี้คนนิยมไปไหว้ที่ศาลเจ้า ขอให้ช่วยเรื่องทุกข์ใจ และตั้งใจทำดีกับคนอื่น',
    ),
    offerings: [b('Fresh flowers, fruit, tea and meat-free food.', 'ดอกไม้สด ผลไม้ น้ำชา และอาหารเจ'), b('Incense and candles.', 'ธูปและเทียน')],
    whatToDo: [b('Visit a shrine to Guanyin, or pray to her at home.', 'ไปไหว้ที่ศาลเจ้าแม่กวนอิม หรือไหว้ที่บ้านก็ได้'), b('Eat meat-free food for the day.', 'กินเจ 1 วัน')],
    avoid: [b('Don’t offer meat to Guanyin. Many people who pray to her in Thailand also give up beef and buffalo.', 'ไม่ถวายเนื้อสัตว์ คนที่นับถือท่านในไทยหลายคนงดกินเนื้อวัวและเนื้อควายด้วย')],
    sources: [SRC.guanyin, SRC.guanyinTh, SRC.taiwan],
  },
  {
    id: 'mazu',
    names: { en: 'Birthday of Mazu, goddess of the sea', th: 'วันประสูติเจ้าแม่ทับทิม', local: [zh('媽祖誕')] },
    origins: ['chinese'],
    kind: 'shrine',
    when: b('The 23rd day of the third Chinese lunar month, in April or May.', 'วันที่ 23 เดือน 3 ตามปฏิทินจีน ตรงกับเมษายนหรือพฤษภาคม'),
    whatFor: b(
      'Mazu keeps sailors and travellers safe. She was a girl from the coast of Fujian, and Chinese people who crossed the sea took her with them. In Taiwan people walk more than 300 km with her statue around this day.',
      'เจ้าแม่ทับทิมคุ้มครองคนเดินเรือและคนเดินทาง ตำนานเล่าว่าท่านเป็นหญิงสาวชายฝั่งฮกเกี้ยน คนจีนที่ข้ามทะเลมาก็นำความนับถือท่านมาด้วย ที่ไต้หวันคนเดินแห่รูปเคารพกันไกลกว่า 300 กิโลเมตรในช่วงนี้',
    ),
    offerings: [FRUIT_TEA],
    whatToDo: [b('Visit a shrine to Mazu and ask for a safe journey, for you or for someone far away.', 'ไปไหว้ที่ศาลเจ้าแม่ทับทิม ขอให้ตัวเองหรือคนที่อยู่ไกลเดินทางปลอดภัย'), b('Look for the shrine’s parade: many hold one around the day.', 'ดูว่าศาลเจ้ามีขบวนแห่ไหม หลายแห่งจัดช่วงวันนี้')],
    sources: [SRC.mazu, SRC.taiwan],
  },
  {
    id: 'guan-yu',
    names: { en: 'Guan Yu’s days', th: 'วันสำคัญของเทพเจ้ากวนอู', local: [zh('關公誕')] },
    origins: ['chinese'],
    kind: 'shrine',
    when: b('The 24th day of the sixth Chinese lunar month is his birthday in legend. Taiwan keeps the 13th day of the fifth month.', 'วันที่ 24 เดือน 6 ตามปฏิทินจีน เป็นวันประสูติตามตำนาน ส่วนไต้หวันถือวันที่ 13 เดือน 5'),
    whatFor: b(
      'Guan Yu was a Chinese general about 1,800 years ago (the Three Kingdoms), remembered for keeping his word. Shop owners, police officers and people starting a business pray to him for honest dealings and courage.',
      'กวนอูเป็นแม่ทัพสมัยสามก๊ก ที่คนนับถือเพราะรักษาคำพูด เจ้าของร้าน ตำรวจ และคนทำธุรกิจนิยมไหว้ขอให้เจอคนซื่อตรงและมีความกล้า',
    ),
    offerings: [FRUIT_TEA],
    whatToDo: [b('Visit a shrine to Guan Yu, or pray at the one in your shop.', 'ไปไหว้ที่ศาลเจ้ากวนอู หรือไหว้ที่หิ้งในร้าน'), b('Keep one promise you have been putting off. That is what he stands for.', 'ทำเรื่องที่รับปากใครไว้ให้เสร็จสักเรื่อง เพราะท่านเป็นเทพเจ้าของการรักษาคำพูด')],
    sources: [SRC.guanYu, SRC.taiwan],
  },
  {
    id: 'qixi',
    names: { en: 'Qixi, the night of the two lovers', th: 'วันแห่งความรักจีน (ชีซี)', local: [zh('七夕')] },
    origins: ['chinese'],
    when: b('The seventh day of the seventh Chinese lunar month, in August.', 'วันที่ 7 เดือน 7 ตามปฏิทินจีน มักตรงกับเดือนสิงหาคม'),
    whatFor: b(
      'The weaver girl and the cowherd, two stars kept apart by the Milky Way, meet on this one night. Today it is the Chinese day of love. In the past girls prayed for skilful hands and a good match.',
      'ตำนานเล่าว่าสาวทอผ้ากับหนุ่มเลี้ยงวัวซึ่งเป็นดาว 2 ดวง ถูกทางช้างเผือกกั้นไว้ ได้เจอกันแค่คืนนี้คืนเดียว ปัจจุบันถือเป็นวันแห่งความรักของจีน สมัยก่อนผู้หญิงขอพรให้มีฝีมือและได้คู่ที่ดี',
    ),
    offerings: [b('Fruit, flowers and small fried pastries, set out under the night sky.', 'ผลไม้ ดอกไม้ และขนมทอดชิ้นเล็ก วางไหว้ใต้ท้องฟ้าตอนกลางคืน')],
    whatToDo: [b('Look for the two stars, Vega and Altair, on a clear night.', 'คืนที่ฟ้าเปิด ลองมองหาดาว 2 ดวง คือดาวเวกาและดาวอัลแทร์'), b('Thread a needle by moonlight, the old test of skill, or go out with someone you love.', 'ร้อยด้ายเข้าเข็มใต้แสงจันทร์ การละเล่นวัดฝีมือแบบเก่า หรือออกไปเที่ยวกับแฟน')],
    sources: [SRC.qixi, SRC.taiwan],
  },
  {
    id: 'double-ninth',
    names: { en: 'Double Ninth Festival', th: 'เทศกาลฉงหยาง (วันที่ 9 เดือน 9)', local: [zh('重陽節')] },
    origins: ['chinese'],
    when: b('The ninth day of the ninth Chinese lunar month, in October. In Thailand it falls at the end of the vegetarian festival.', 'วันที่ 9 เดือน 9 ตามปฏิทินจีน มักตรงกับเดือนตุลาคม ในไทยตรงกับช่วงท้ายเทศกาลกินเจ'),
    whatFor: b(
      'An old day for climbing a hill to leave bad luck behind. Families visit graves, and in China and Taiwan it is also a day to spend with grandparents.',
      'วันเก่าแก่ที่คนขึ้นเขาเพื่อหนีเคราะห์ หลายครอบครัวไปไหว้ฮวงซุ้ยบรรพบุรุษ ในจีนและไต้หวันยังเป็นวันของผู้สูงอายุ ลูกหลานไปหาปู่ย่าตายาย',
    ),
    offerings: [b('Double Ninth cake, chrysanthemum tea or wine, and fruit.', 'ขนมฉงหยาง ชาหรือเหล้าดอกเบญจมาศ และผลไม้')],
    whatToDo: [b('Walk up a hill or a high place with your family.', 'ชวนครอบครัวเดินขึ้นเขาหรือที่สูง'), b('Visit or call your grandparents.', 'ไปหาหรือโทรหาปู่ย่าตายาย')],
    sources: [SRC.doubleNinth, SRC.taiwan],
  },
  {
    id: 'first-and-fifteenth',
    names: { en: 'The 1st and 15th of the Chinese month', th: 'วันพระจีน (ชิวอิกและจับโหงว)', local: [zh('初一、十五')] },
    origins: ['chinese'],
    kind: 'monthly',
    when: b('The first and the 15th day of every Chinese lunar month: about the new moon and the full moon.', 'วันที่ 1 และวันที่ 15 ของทุกเดือนตามปฏิทินจีน ใกล้กับวันเดือนดับและวันเพ็ญ'),
    whatFor: b('The two days of the month when families refresh the offerings to the gods of the house, above all the Earth God who looks after the home.', 'เดือนละ 2 วันที่คนนิยมเปลี่ยนของไหว้เทพเจ้าในบ้าน โดยเฉพาะเจ้าที่จีนที่คอยดูแลบ้าน'),
    offerings: [b('Oranges or other fruit, sweets and tea. A small set is enough on an ordinary month.', 'ส้มหรือผลไม้อื่น ขนม และน้ำชา เดือนปกติจัดชุดเล็กก็พอ'), b('Incense, at the shrine in the house.', 'ธูป จุดไหว้ที่ศาลในบ้าน')],
    whatToDo: [b('Wipe the shrine, change the water and tea, and light incense.', 'เช็ดศาล เปลี่ยนน้ำและน้ำชา แล้วจุดธูปไหว้'), b('If the day doesn’t suit you, do it on a day that does.', 'ถ้าวันนั้นไม่สะดวก ไหว้วันอื่นแทนได้')],
    avoid: [SMOKE],
    sources: [SRC.earthGodDays, SRC.tudigong],
  },
]
