// The Korean festivals (ROADMAP J39). Dates come from the Korean lunar calendar
// and solar terms in Korea's time, which can be a day away from China's: Seollal
// was 7 February 2027 where Chinese New Year was the 6th.
import type { Festival } from './types.ts'
import { b, SRC } from './sources.ts'

const ko = (text: string) => ({ lang: b('Korean', 'เกาหลี'), text })
const RITE = b('A table for the ancestors (차례): rice, soup, fish, fruit and rice wine.', 'โต๊ะไหว้บรรพบุรุษ (ชาเร) มีข้าว ซุป ปลา ผลไม้ และเหล้าข้าว')

export const KOREAN_FESTIVALS: Festival[] = [
  {
    id: 'seollal',
    names: { en: 'Seollal, Korean New Year', th: 'ซอลลัล ปีใหม่เกาหลี', local: [ko('설날')] },
    origins: ['korean'],
    when: b('The first day of the first Korean lunar month, in January or February, with the days before and after as holidays. Some years it is a day after Chinese New Year.', 'วันที่ 1 เดือน 1 ตามปฏิทินจันทรคติเกาหลี ตรงกับมกราคมหรือกุมภาพันธ์ หยุดวันก่อนและวันหลังด้วย บางปีช้ากว่าตรุษจีน 1 วัน'),
    whatFor: b('Families gather, honour their ancestors in the morning and wish each other a good year. Children bow to their elders and are given money.', 'ครอบครัวมารวมกัน ตอนเช้าไหว้บรรพบุรุษ แล้วอวยพรปีใหม่ให้กัน เด็กๆ คำนับผู้ใหญ่และได้เงินขวัญถุง'),
    offerings: [RITE, b('Tteokguk, a clear soup with sliced rice cake. Eating it is said to make you a year older.', 'ต๊อกกุก ซุปใสใส่แป้งต๊อกหั่นแว่น เชื่อกันว่ากินแล้วอายุเพิ่มอีก 1 ปี')],
    whatToDo: [b('Make a deep bow to your elders (세배) and say “Saehae bok mani badeuseyo”: have a lucky new year.', 'คำนับผู้ใหญ่ (เซแบ) แล้วพูดว่า “แซแฮ พก มานี พาดือเซโย” แปลว่าขอให้โชคดีตลอดปีใหม่'), b('Wear hanbok, eat together and play yutnori, a board game with four sticks.', 'ใส่ชุดฮันบก กินข้าวด้วยกัน และเล่นยุนโนรี เกมกระดานที่โยนไม้ 4 อัน')],
    sources: [SRC.seollal, SRC.kasi],
  },
  {
    id: 'daeboreum',
    names: { en: 'Daeboreum, the first full moon', th: 'แดโบรึม วันเพ็ญแรกของปี', local: [ko('정월대보름')] },
    origins: ['korean'],
    when: b('The 15th day of the first Korean lunar month, in February or March.', 'วันที่ 15 เดือน 1 ตามปฏิทินจันทรคติเกาหลี ตรงกับกุมภาพันธ์หรือมีนาคม'),
    whatFor: b('The first full moon of the year. People ask for health and a good harvest, and make a wish as the Moon comes up.', 'วันพระจันทร์เต็มดวงครั้งแรกของปี คนขอให้แข็งแรงและได้ผลผลิตดี แล้วอธิษฐานตอนพระจันทร์ขึ้น'),
    offerings: [b('Rice cooked with five grains, and dried vegetables kept from the year before.', 'ข้าว 5 ธัญพืช และผักแห้งที่เก็บไว้ตั้งแต่ปีก่อน')],
    whatToDo: [b('Crack a few nuts with your teeth in the morning, for healthy skin and strong teeth. Careful if your teeth are weak.', 'ตอนเช้าขบถั่วเปลือกแข็ง เชื่อกันว่าช่วยให้ผิวดีและฟันแข็งแรง ใครฟันไม่ดีให้ใช้ที่กะเทาะแทน'), b('Watch the Moon rise in the evening and make a wish.', 'ตอนค่ำดูพระจันทร์ขึ้นแล้วอธิษฐาน')],
    sources: [SRC.daeboreum, SRC.kasi],
  },
  {
    id: 'hansik',
    names: { en: 'Hansik, the cold food day', th: 'ฮันชิก วันกินอาหารเย็น', local: [ko('한식')] },
    origins: ['korean'],
    when: b('The 105th day after the winter solstice, 5 or 6 April.', 'วันที่ 105 นับจากวันเหมายัน ตรงกับ 5 หรือ 6 เมษายน'),
    whatFor: b('A day to visit family graves in spring, close to the Chinese Qingming. The old custom of lighting no fire and eating cold food has mostly gone.', 'วันไปดูแลหลุมศพบรรพบุรุษช่วงฤดูใบไม้ผลิ ใกล้กับเช็งเม้งของจีน ธรรมเนียมไม่ก่อไฟและกินอาหารเย็นแทบไม่มีใครทำแล้ว'),
    offerings: [b('A simple table of food for the ancestors, set out in the morning.', 'อาหารไหว้บรรพบุรุษแบบเรียบง่าย จัดตอนเช้า')],
    whatToDo: [b('Clear the weeds from the grave and mend the grass.', 'ถอนวัชพืชและซ่อมหญ้าที่หลุมศพ'), b('If the grave is far away, set out a photo and tell the family’s stories.', 'ถ้าหลุมศพอยู่ไกล วางรูปไว้ที่บ้านแล้วเล่าเรื่องของท่านให้ลูกหลานฟัง')],
    sources: [SRC.coldFood, SRC.kasi],
  },
  {
    id: 'korean-buddha-birthday',
    names: { en: 'Buddha’s Birthday in Korea', th: 'วันวิสาขบูชาเกาหลี', local: [ko('부처님오신날')] },
    origins: ['korean'],
    when: b('The eighth day of the fourth Korean lunar month, in May. It is a public holiday.', 'วันที่ 8 เดือน 4 ตามปฏิทินจันทรคติเกาหลี มักตรงกับพฤษภาคม เป็นวันหยุดราชการ'),
    whatFor: b('Temples fill with paper lotus lanterns for the birth of the Buddha, and streets hold lantern parades in the days before.', 'วันประสูติของพระพุทธเจ้า วัดประดับโคมดอกบัวเต็มไปหมด และมีขบวนแห่โคมช่วงก่อนหน้า'),
    offerings: [b('A paper lantern with your family’s names on it, hung at the temple.', 'โคมกระดาษเขียนชื่อคนในครอบครัว แขวนที่วัด')],
    whatToDo: [b('Visit a temple. Many give a free meal of rice and vegetables, and tea, to anyone who comes.', 'ไปวัด หลายวัดเลี้ยงข้าวกับผักและน้ำชาฟรีให้ทุกคนที่มา')],
    sources: [SRC.buddhaBirthday],
  },
  {
    id: 'dano',
    names: { en: 'Dano', th: 'ทาโน เทศกาลต้นฤดูร้อน', local: [ko('단오')] },
    origins: ['korean'],
    when: b('The fifth day of the fifth Korean lunar month, in late May or June.', 'วันที่ 5 เดือน 5 ตามปฏิทินจันทรคติเกาหลี ตรงกับปลายพฤษภาคมหรือมิถุนายน'),
    whatFor: b('A festival for good health before the hot months, after the seeds are in the ground. The city of Gangneung holds a big one every year.', 'เทศกาลขอให้แข็งแรงก่อนเข้าหน้าร้อน หลังหว่านเมล็ดเสร็จ เมืองคังนึงจัดงานใหญ่ทุกปี'),
    offerings: [b('Round green rice cakes made with herbs (surichwi-tteok).', 'ต๊อกสมุนไพรสีเขียวทรงกลม (ซูรีชวีต๊อก)')],
    whatToDo: [b('Wash your hair in water boiled with sweet flag, said to make it shine.', 'สระผมด้วยน้ำต้มว่านน้ำ เชื่อกันว่าผมจะเงางาม'), b('Ride a big swing, or watch Korean wrestling (ssireum).', 'เล่นชิงช้าใหญ่ หรือดูมวยปล้ำเกาหลี (ชีรึม)')],
    sources: [SRC.dano, SRC.kasi],
  },
  {
    id: 'sambok',
    names: { en: 'Sambok, the three hottest days', th: 'ซัมบก 3 วันร้อนที่สุดของปี', local: [ko('삼복')] },
    origins: ['korean'],
    when: b('Three days between mid July and mid August, 10 or 20 days apart, counted from the summer solstice and the start of autumn.', '3 วัน ระหว่างกลางกรกฎาคมถึงกลางสิงหาคม ห่างกัน 10 หรือ 20 วัน นับจากวันครีษมายันและวันเริ่มฤดูใบไม้ร่วง'),
    whatFor: b('In the worst of the heat Koreans eat hot, rich food to get their strength back.', 'ช่วงที่ร้อนที่สุด คนเกาหลีกินอาหารร้อนๆ ที่มีประโยชน์เพื่อฟื้นแรง'),
    offerings: [b('No offering is needed. The food of the day is samgyetang, a whole young chicken in soup with ginseng and rice.', 'ไม่ต้องไหว้อะไร วันนี้คนกินซัมกเยทัง ไก่ตุ๋นโสมทั้งตัวยัดไส้ข้าว')],
    whatToDo: [b('Eat something hot and filling, drink plenty of water, and rest at midday.', 'กินของร้อนให้อิ่ม ดื่มน้ำเยอะๆ และพักช่วงเที่ยง')],
    sources: [SRC.sambok, SRC.kasi],
  },
  {
    id: 'chilseok',
    names: { en: 'Chilseok, the evening of the seventh', th: 'ชิลซ็อก คืนวันที่ 7 เดือน 7', local: [ko('칠석')] },
    origins: ['korean'],
    when: b('The seventh day of the seventh Korean lunar month, in August.', 'วันที่ 7 เดือน 7 ตามปฏิทินจันทรคติเกาหลี มักตรงกับเดือนสิงหาคม'),
    whatFor: b('The night the two star lovers, Gyeonu and Jiknyeo, meet. The worst of the heat is over, and the rain that falls now even has a name: Chilseok water.', 'คืนที่คู่รักจากดวงดาว คยอนูกับชิงนยอ ได้เจอกัน อากาศเริ่มคลายร้อน ฝนที่ตกช่วงนี้ยังมีชื่อเรียกว่าน้ำชิลซ็อก'),
    offerings: [b('Fresh pumpkin, cucumber or melon, set out with a wish for the family’s health.', 'ฟักทอง แตงกวา หรือเมลอนสดๆ วางไหว้แล้วขอให้คนในบ้านแข็งแรง')],
    whatToDo: [b('Take a long bath, an old custom for good health.', 'อาบน้ำนานๆ ตามธรรมเนียมเดิมเพื่อสุขภาพ'), b('Eat wheat noodles or wheat pancakes.', 'กินบะหมี่หรือแพนเค้กแป้งสาลี')],
    sources: [SRC.chilseok, SRC.kasi],
  },
  {
    id: 'chuseok',
    names: { en: 'Chuseok, the harvest moon', th: 'ชูซ็อก วันไหว้พระจันทร์เกาหลี', local: [ko('추석')] },
    origins: ['korean'],
    when: b('The 15th day of the eighth Korean lunar month, in September or October, with the days before and after as holidays.', 'วันที่ 15 เดือน 8 ตามปฏิทินจันทรคติเกาหลี ตรงกับกันยายนหรือตุลาคม หยุดวันก่อนและวันหลังด้วย'),
    whatFor: b('Korea’s big homecoming. Families thank their ancestors for the new harvest and share it.', 'ช่วงที่คนเกาหลีกลับบ้านกันมากที่สุด ครอบครัวขอบคุณบรรพบุรุษสำหรับผลผลิตใหม่ แล้วกินด้วยกัน'),
    offerings: [RITE, b('Songpyeon, half-moon rice cakes steamed over pine needles.', 'ซงพยอน ขนมต๊อกรูปครึ่งพระจันทร์ นึ่งบนใบสน')],
    whatToDo: [b('Visit the family graves and cut the grass.', 'ไปไหว้หลุมศพและตัดหญ้าให้เรียบร้อย'), b('Make songpyeon together, then watch the full moon and make a wish.', 'ปั้นซงพยอนด้วยกัน แล้วดูพระจันทร์เต็มดวงและอธิษฐาน')],
    sources: [SRC.chuseok, SRC.kasi],
  },
  {
    id: 'korean-dongji',
    names: { en: 'Dongji, red bean porridge day', th: 'ทงจี วันกินโจ๊กถั่วแดง', local: [ko('동지')] },
    origins: ['korean'],
    when: b('The winter solstice, 21 or 22 December, the longest night of the year.', 'วันเหมายัน 21 หรือ 22 ธันวาคม คืนที่ยาวที่สุดของปี'),
    whatFor: b('Koreans used to call it the little New Year. Red beans are said to keep bad luck away.', 'สมัยก่อนคนเกาหลีเรียกว่าปีใหม่เล็ก เชื่อกันว่าถั่วแดงช่วยกันเรื่องไม่ดี'),
    offerings: [b('Red bean porridge (팥죽) with small rice balls.', 'โจ๊กถั่วแดง (พัตจุก) ใส่ลูกแป้งกลมเล็ก')],
    whatToDo: [b('Cook a pot and share it with the neighbours.', 'ทำหม้อใหญ่แล้วแบ่งเพื่อนบ้าน'), b('When the day comes early in the 11th lunar month, homes with small children eat red bean rice cake instead.', 'ปีที่วันนี้มาเร็วในเดือน 11 ตามจันทรคติ บ้านที่มีเด็กเล็กจะกินต๊อกถั่วแดงแทน')],
    sources: [SRC.dongjiKo, SRC.kasi],
  },
]
