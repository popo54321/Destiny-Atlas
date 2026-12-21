// The nine gems of นพรัตน์, in the order of their planets: Sun, Moon, Rahu,
// Mercury, Jupiter, Venus, Saturn, Mars (in the Thai set) and Ketu. Thai
// birthday-gem guides also give each a birth weekday by its colour.
import type { Stone } from './types.ts'
import { b, LINE, SRC } from './sources.ts'

export const NINE_GEMS: Stone[] = [
  {
    id: 'ruby',
    names: { en: 'Ruby', th: 'ทับทิม' },
    colours: ['red'],
    wishes: ['love', 'work', 'luck'],
    saidToHelp: b(
      'The gem of the Sun, the first of the nine gems. Thai birthday-gem guides give it to people born on Sunday, for love and energy. Crystal sellers in the West say much the same: courage, passion and get-up-and-go. There is no scientific proof that stones do this.',
      'พลอยของดวงอาทิตย์ เม็ดแรกในนพรัตน์ ตำราพลอยประจำวันเกิดให้คนเกิดวันอาทิตย์ใส่ เสริมความรักและพลังชีวิต ฝั่งตะวันตกก็เชื่อคล้ายกัน ว่าช่วยให้กล้าและมีไฟ ยังไม่มีหลักฐานทางวิทยาศาสตร์ว่าหินช่วยเรื่องนี้ได้',
    ),
    whatItIs: b(
      'Red corundum, the same mineral as sapphire. A trace of chromium makes it red. Very hard: 9 on the 1 to 10 hardness scale.',
      'คอรันดัมสีแดง แร่ชนิดเดียวกับไพลิน สีแดงมาจากธาตุโครเมียมปริมาณน้อยๆ แข็งมาก ความแข็ง 9 จาก 10',
    ),
    goesWith: [
      b('The Sun, the planet of Sunday.', 'ดวงอาทิตย์ ดาวประจำวันอาทิตย์'),
      b('People born on Sunday, whose colour is red.', 'คนเกิดวันอาทิตย์ ซึ่งมีสีประจำวันเป็นสีแดง'),
    ],
    wear: [LINE.wearNine, LINE.askAstrologer, LINE.carryOnDay],
    care: [LINE.soapy, b('Hard enough for everyday wear.', 'แข็งพอจะใส่ได้ทุกวัน')],
    cleanse: [LINE.cleanseWet],
    caution: b(
      'Many rubies are heated to improve the colour, which lasts. Cheaper ones may have cracks filled with glass, which heat or chemicals can damage: ask the seller what was done to the stone.',
      'ทับทิมส่วนใหญ่ผ่านการเผาให้สีสวยขึ้น ซึ่งสีจะอยู่ถาวร แต่เม็ดราคาถูกบางเม็ดอุดรอยร้าวด้วยแก้ว โดนความร้อนหรือสารเคมีแล้วเสียได้ ถามคนขายว่าพลอยผ่านอะไรมาบ้าง',
    ),
    sources: [SRC.nopparat, SRC.navaratna, SRC.shopeeWeekday, SRC.centralWeekday, SRC.giaRuby, SRC.giaTreatment, SRC.ccRuby],
  },
  {
    id: 'moonstone',
    names: { en: 'Moonstone', th: 'มุกดาหาร (มูนสโตน)' },
    colours: ['white'],
    wishes: ['luck', 'calm', 'love'],
    saidToHelp: b(
      'The gem of the Moon in the Thai nine gems (India uses a pearl there). Western crystal books call it a stone of new beginnings, gut feeling and good fortune. Thai guides suggest it to people born on Sunday for love. There is no scientific proof that stones do this.',
      'พลอยของดวงจันทร์ในนพรัตน์แบบไทย (อินเดียใช้ไข่มุกแทน) ตำราคริสตัลฝั่งตะวันตกว่าเป็นหินของการเริ่มต้นใหม่ ช่วยเรื่องลางสังหรณ์และโชคดี ตำราไทยแนะนำให้คนเกิดวันอาทิตย์ใส่เสริมความรัก ยังไม่มีหลักฐานทางวิทยาศาสตร์ว่าหินช่วยเรื่องนี้ได้',
    ),
    whatItIs: b(
      'A kind of feldspar. Light bouncing between very thin layers inside gives it a soft, moving glow. Medium hard: 6 to 6.5 out of 10.',
      'แร่ตระกูลเฟลด์สปาร์ แสงที่สะท้อนไปมาระหว่างชั้นบางๆ ข้างในทำให้เกิดแสงนวลที่เลื่อนไปตามมุมมอง ความแข็งปานกลาง 6 ถึง 6.5 จาก 10',
    ),
    goesWith: [
      b('The Moon, the planet of Monday.', 'ดวงจันทร์ ดาวประจำวันจันทร์'),
      b('June, as a birthstone.', 'เดือนมิถุนายน ในฐานะหินประจำเดือนเกิด'),
    ],
    wear: [LINE.wearNine, LINE.askAstrologer, LINE.beads],
    care: [b('Clean it gently with warm water and mild soap.', 'ล้างเบาๆ ด้วยน้ำอุ่นผสมสบู่อ่อนๆ'), LINE.knocks],
    cleanse: [b('A quick rinse only. Never soak it.', 'ล้างน้ำผ่านๆ ได้ แต่อย่าแช่น้ำ'), LINE.cleanseDry],
    sources: [SRC.nopparat, SRC.navaratna, SRC.centralWeekday, SRC.healthline, SRC.ccMoonstone, SRC.giaMoonstone, SRC.birthstone, SRC.ccWater],
  },
  {
    id: 'garnet',
    names: { en: 'Garnet', th: 'โกเมน' },
    colours: ['red', 'orange'],
    wishes: ['work', 'protection', 'love'],
    saidToHelp: b(
      'The gem of Rahu in the nine gems. Thai lucky-stone lists call it a stone of winning and power that keeps travellers safe and gives the courage to face change. Western crystal sellers say strength, staying power and passion. There is no scientific proof that stones do this.',
      'พลอยของราหูในนพรัตน์ บทความหินมงคลของไทยว่าเป็นหินแห่งชัยชนะและอำนาจ คุ้มครองคนเดินทาง และให้กล้าเผชิญความเปลี่ยนแปลง คนขายคริสตัลฝั่งตะวันตกว่าช่วยเรื่องความแข็งแกร่ง ความอดทน และความหลงใหล ยังไม่มีหลักฐานทางวิทยาศาสตร์ว่าหินช่วยเรื่องนี้ได้',
    ),
    whatItIs: b(
      'A family of related minerals, most often dark red. The Indian nine-gem list uses hessonite, an orange-brown garnet. Fairly hard: 6.5 to 7.5 out of 10.',
      'แร่กลุ่มหนึ่งที่ใกล้ชิดกัน ที่เห็นบ่อยคือสีแดงเข้ม นพรัตน์แบบอินเดียใช้เฮสโซไนต์ ซึ่งเป็นโกเมนสีส้มอมน้ำตาล ค่อนข้างแข็ง 6.5 ถึง 7.5 จาก 10',
    ),
    goesWith: [
      b('Rahu, the shadow planet.', 'ราหู ดาวเงา'),
      b('January, as a birthstone.', 'เดือนมกราคม ในฐานะหินประจำเดือนเกิด'),
    ],
    wear: [LINE.wearNine, LINE.askAstrologer, LINE.beads],
    care: [LINE.soapy, LINE.knocks],
    cleanse: [LINE.cleanseWet],
    sources: [SRC.nopparat, SRC.navaratna, SRC.sanookStones, SRC.wongnaiStones, SRC.ccAZ, SRC.ccGarnet, SRC.giaGarnet, SRC.wGrossular, SRC.birthstone],
  },
  {
    id: 'emerald',
    names: { en: 'Emerald', th: 'มรกต' },
    colours: ['green'],
    wishes: ['money', 'luck', 'love'],
    saidToHelp: b(
      'The gem of Mercury in the nine gems. Thai birthday-gem guides give it to people born on Wednesday, for money, wealth and luck. Western crystal sellers add love and wisdom. There is no scientific proof that stones do this.',
      'พลอยของดาวพุธในนพรัตน์ ตำราพลอยประจำวันเกิดให้คนเกิดวันพุธใส่ เสริมการเงิน ความมั่งคั่ง และโชค ฝั่งตะวันตกเพิ่มเรื่องความรักและปัญญา ยังไม่มีหลักฐานทางวิทยาศาสตร์ว่าหินช่วยเรื่องนี้ได้',
    ),
    whatItIs: b(
      'Green beryl, the same mineral as aquamarine. Hard (7.5 to 8 out of 10), but most stones have tiny cracks inside.',
      'เบริลสีเขียว แร่ชนิดเดียวกับอความารีน แข็ง (7.5 ถึง 8 จาก 10) แต่เม็ดส่วนใหญ่มีรอยร้าวเล็กๆ ข้างใน',
    ),
    goesWith: [
      b('Mercury, the planet of Wednesday.', 'ดาวพุธ ดาวประจำวันพุธ'),
      b('People born on Wednesday, whose colour is green.', 'คนเกิดวันพุธ ซึ่งมีสีประจำวันเป็นสีเขียว'),
    ],
    wear: [LINE.wearNine, LINE.askAstrologer, LINE.carryOnDay],
    care: [
      b('Wipe it with a soft cloth and lukewarm water. No hot water and no ultrasonic cleaner.', 'เช็ดด้วยผ้านุ่มชุบน้ำอุ่นพอสบาย อย่าใช้น้ำร้อนหรือเครื่องล้างอัลตราโซนิก'),
      b('Take it off before washing dishes, and keep it from heat and chemicals.', 'ถอดก่อนล้างจาน และอย่าให้โดนความร้อนหรือสารเคมี'),
      LINE.knocks,
    ],
    cleanse: [LINE.cleanseDry],
    caution: b(
      'Most emeralds have their cracks filled with oil or resin. Heat, hot water, chemicals and even the air pressure in a plane can bring the cracks back into view.',
      'มรกตส่วนใหญ่อุดรอยร้าวด้วยน้ำมันหรือเรซิน ความร้อน น้ำร้อน สารเคมี หรือแม้แต่ความกดอากาศบนเครื่องบินทำให้รอยร้าวกลับมาเห็นชัดได้',
    ),
    sources: [SRC.nopparat, SRC.navaratna, SRC.shopeeWeekday, SRC.centralWeekday, SRC.giaEmerald, SRC.giaTreatment, SRC.ccEmerald],
  },
  {
    id: 'yellow-sapphire',
    names: { en: 'Yellow sapphire', th: 'บุษราคัม' },
    colours: ['yellow'],
    wishes: ['work', 'luck', 'study'],
    saidToHelp: b(
      'The gem of Jupiter in the nine gems. Because it is yellow, Thai birthday-gem guides give it to people born on Monday, for honesty and a steady life. Western sellers say sapphire helps you think clearly and stay focused. There is no scientific proof that stones do this.',
      'พลอยของดาวพฤหัสบดีในนพรัตน์ เพราะเป็นสีเหลือง ตำราพลอยประจำวันเกิดจึงให้คนเกิดวันจันทร์ใส่ เสริมความซื่อตรงและความมั่นคง ฝั่งตะวันตกว่าไพลินช่วยให้คิดชัดและมีสมาธิ ยังไม่มีหลักฐานทางวิทยาศาสตร์ว่าหินช่วยเรื่องนี้ได้',
    ),
    whatItIs: b(
      'Yellow corundum, the same mineral as ruby. Sapphire comes in every colour but red. Very hard: 9 out of 10.',
      'คอรันดัมสีเหลือง แร่ชนิดเดียวกับทับทิม แซฟไฟร์มีทุกสียกเว้นสีแดง แข็งมาก 9 จาก 10',
    ),
    goesWith: [
      b('Jupiter, the planet of Thursday.', 'ดาวพฤหัสบดี ดาวประจำวันพฤหัสบดี'),
      b('People born on Monday, whose colour is yellow.', 'คนเกิดวันจันทร์ ซึ่งมีสีประจำวันเป็นสีเหลือง'),
    ],
    wear: [LINE.wearNine, LINE.askAstrologer, LINE.carryOnDay],
    care: [LINE.soapy, b('Hard enough for everyday wear.', 'แข็งพอจะใส่ได้ทุกวัน')],
    cleanse: [LINE.cleanseWet],
    caution: b(
      'Most sapphires are heated to improve the colour, which lasts. A few pale orange stones are coloured by radiation and fade in light: ask the seller.',
      'แซฟไฟร์ส่วนใหญ่ผ่านการเผาให้สีสวยขึ้น ซึ่งสีจะอยู่ถาวร แต่บางเม็ดที่สีส้มอ่อนได้สีจากการฉายรังสี โดนแสงแล้วจะซีด ควรถามคนขาย',
    ),
    sources: [SRC.nopparat, SRC.navaratna, SRC.shopeeWeekday, SRC.centralWeekday, SRC.giaSapphire, SRC.giaTreatment, SRC.ccSapphire],
  },
  {
    id: 'diamond',
    names: { en: 'Diamond', th: 'เพชร' },
    colours: ['clear'],
    wishes: ['love', 'money', 'luck'],
    saidToHelp: b(
      'The gem of Venus and the first word of the Thai nine-gem verse ("เพชรดี มณีแดง..."). Thai birthday-gem guides pick a coloured diamond by your day: yellow for wealth and power, pink for love. There is no scientific proof that stones do this.',
      'พลอยของดาวศุกร์ และคำแรกของกลอนนพรัตน์ ("เพชรดี มณีแดง...") ตำราพลอยประจำวันเกิดเลือกเพชรสีตามวันเกิด เพชรสีเหลืองเสริมความมั่งคั่งและอำนาจ เพชรสีชมพูเสริมความรัก ยังไม่มีหลักฐานทางวิทยาศาสตร์ว่าหินช่วยเรื่องนี้ได้',
    ),
    whatItIs: b(
      'Almost pure carbon. The hardest natural mineral: 10 out of 10.',
      'คาร์บอนเกือบบริสุทธิ์ แร่ธรรมชาติที่แข็งที่สุด 10 จาก 10',
    ),
    goesWith: [
      b('Venus, the planet of Friday.', 'ดาวศุกร์ ดาวประจำวันศุกร์'),
      b('Any birth weekday, in that day’s colour.', 'คนเกิดได้ทุกวัน เลือกสีตามสีประจำวันเกิด'),
    ],
    wear: [LINE.wearNine, LINE.askAstrologer],
    care: [LINE.soapy, LINE.storeApart],
    cleanse: [LINE.cleanseWet],
    caution: b(
      'Some diamonds have cracks filled with glass, and some coloured ones get their colour from radiation; a jeweller’s torch can damage both. Ask what was done to the stone, and say so before any repair.',
      'เพชรบางเม็ดอุดรอยร้าวด้วยแก้ว และเพชรสีบางเม็ดได้สีจากการฉายรังสี ไฟเชื่อมของช่างทำให้เสียได้ทั้งสองแบบ ถามคนขายว่าผ่านอะไรมาบ้าง และบอกช่างก่อนซ่อม',
    ),
    sources: [SRC.nopparat, SRC.navaratna, SRC.shopeeWeekday, SRC.giaDiamond, SRC.giaTreatment],
  },
  {
    id: 'blue-sapphire',
    names: { en: 'Blue sapphire', th: 'นิลกาฬ (ไพลิน)' },
    colours: ['blue'],
    wishes: ['protection', 'luck', 'study'],
    saidToHelp: b(
      'The gem of Saturn in the nine gems. Because it is blue, Thai birthday-gem guides give it to people born on Friday, for merit, good fortune and keeping bad things away. Western sellers say wisdom and focus. There is no scientific proof that stones do this.',
      'พลอยของดาวเสาร์ในนพรัตน์ เพราะเป็นสีน้ำเงิน ตำราพลอยประจำวันเกิดจึงให้คนเกิดวันศุกร์ใส่ เสริมบารมี โชคลาภ และกันสิ่งไม่ดี ฝั่งตะวันตกว่าช่วยเรื่องปัญญาและสมาธิ ยังไม่มีหลักฐานทางวิทยาศาสตร์ว่าหินช่วยเรื่องนี้ได้',
    ),
    whatItIs: b(
      'Blue corundum, the same mineral as ruby. Very hard: 9 out of 10.',
      'คอรันดัมสีน้ำเงิน แร่ชนิดเดียวกับทับทิม แข็งมาก 9 จาก 10',
    ),
    goesWith: [
      b('Saturn, the planet of Saturday.', 'ดาวเสาร์ ดาวประจำวันเสาร์'),
      b('People born on Friday, whose colour is blue.', 'คนเกิดวันศุกร์ ซึ่งมีสีประจำวันเป็นสีฟ้า'),
    ],
    wear: [LINE.wearNine, LINE.askAstrologer, LINE.carryOnDay],
    care: [LINE.soapy, b('Hard enough for everyday wear.', 'แข็งพอจะใส่ได้ทุกวัน')],
    cleanse: [LINE.cleanseWet],
    caution: b(
      'Most sapphires are heated to improve the colour, which lasts. Ask the seller what was done to the stone.',
      'แซฟไฟร์ส่วนใหญ่ผ่านการเผาให้สีสวยขึ้น ซึ่งสีจะอยู่ถาวร ถามคนขายว่าพลอยผ่านอะไรมาบ้าง',
    ),
    sources: [SRC.nopparat, SRC.navaratna, SRC.shopeeWeekday, SRC.centralWeekday, SRC.giaSapphire, SRC.giaTreatment, SRC.ccSapphire],
  },
  {
    id: 'zircon',
    names: { en: 'Zircon', th: 'เพทาย' },
    colours: ['blue', 'yellow', 'brown', 'clear'],
    wishes: ['luck', 'money', 'study'],
    saidToHelp: b(
      'The Thai nine-gem verse names it "แดงสลัวเพทาย" and puts it where the Indian list has red coral, the gem of Mars. Thai birthday-gem guides say yellow zircon brings wisdom and wealth, and blue zircon luck and honour. There is no scientific proof that stones do this.',
      'กลอนนพรัตน์เรียกว่า "แดงสลัวเพทาย" และวางไว้ตรงที่นพรัตน์แบบอินเดียใช้ปะการังแดง พลอยของดาวอังคาร ตำราพลอยประจำวันเกิดว่าเพทายสีเหลืองเสริมปัญญาและความมั่งคั่ง เพทายสีฟ้าเสริมโชคและเกียรติ ยังไม่มีหลักฐานทางวิทยาศาสตร์ว่าหินช่วยเรื่องนี้ได้',
    ),
    whatItIs: b(
      'A natural mineral that sparkles almost like diamond. It is not cubic zirconia, a man-made stone with a similar name. Medium to hard (6 to 7.5 out of 10) but brittle.',
      'แร่ธรรมชาติที่แวววาวเกือบเท่าเพชร คนละอย่างกับคิวบิกเซอร์โคเนีย ซึ่งเป็นหินสังเคราะห์ชื่อคล้ายกัน ความแข็งปานกลางถึงแข็ง (6 ถึง 7.5 จาก 10) แต่เปราะ',
    ),
    goesWith: [
      b('Mars, the planet of Tuesday, in the Thai verse. Thai Wikipedia notes that some lists put red coral there instead.', 'ดาวอังคาร ดาวประจำวันอังคาร ตามกลอนนพรัตน์ของไทย วิกิพีเดียภาษาไทยบอกว่าบางตำราใช้ปะการังแดงแทน'),
      b('December, as a birthstone.', 'เดือนธันวาคม ในฐานะหินประจำเดือนเกิด'),
    ],
    wear: [LINE.wearNine, LINE.askAstrologer, LINE.carryOnDay],
    care: [LINE.soapy, LINE.knocks, b('Long spells in bright sun can fade it.', 'โดนแดดจ้านานๆ สีอาจซีดได้')],
    cleanse: [LINE.cleanseWet],
    caution: b(
      'Most blue and colourless zircon is brown zircon that was heated; the colour lasts.',
      'เพทายสีฟ้าและสีขาวใสส่วนใหญ่คือเพทายสีน้ำตาลที่ผ่านการเผา สีจะอยู่ถาวร',
    ),
    sources: [SRC.nopparat, SRC.navaratna, SRC.shopeeWeekday, SRC.giaZircon, SRC.wZircon, SRC.ccZircon, SRC.birthstone],
  },
  {
    id: 'cats-eye',
    names: { en: 'Cat’s eye', th: 'ไพฑูรย์' },
    colours: ['yellow', 'green'],
    wishes: ['luck'],
    saidToHelp: b(
      'The gem of Ketu, the last of the nine gems, which the Thai verse calls "สังวาลย์สายไพฑูรย์". Thai and Indian belief wears it with the other eight to balance the planets and bring good fortune. There is no scientific proof that stones do this.',
      'พลอยของเกตุ เม็ดสุดท้ายในนพรัตน์ กลอนเรียกว่า "สังวาลย์สายไพฑูรย์" ความเชื่อไทยและอินเดียใส่คู่กับอีกแปดเม็ด ให้ดาวสมดุลและเป็นสิริมงคล ยังไม่มีหลักฐานทางวิทยาศาสตร์ว่าหินช่วยเรื่องนี้ได้',
    ),
    whatItIs: b(
      'A honey-yellow to green chrysoberyl. Fine needles inside make a bright line of light across the stone, like a cat’s eye. Very hard (8.5 out of 10) but brittle.',
      'คริสโซเบริลสีน้ำผึ้งถึงสีเขียว เข็มแร่เส้นเล็กๆ ข้างในทำให้เกิดแถบแสงพาดกลางเม็ดเหมือนตาแมว แข็งมาก (8.5 จาก 10) แต่เปราะ',
    ),
    goesWith: [b('Ketu, the shadow planet.', 'เกตุ ดาวเงา')],
    wear: [LINE.wearNine, LINE.askAstrologer],
    care: [b('Wipe it with a soft cloth.', 'เช็ดด้วยผ้านุ่ม'), LINE.knocks],
    cleanse: [LINE.cleanseDry],
    caution: b(
      'Glass made of fine fibres is a common fake, and honey-coloured tiger’s eye has been sold as cat’s eye.',
      'ของปลอมที่พบบ่อยคือแก้วเส้นใย และเคยมีคนเอาหินตาเสือสีน้ำผึ้งมาขายเป็นไพฑูรย์',
    ),
    sources: [SRC.nopparat, SRC.navaratna, SRC.wChrysoberyl, SRC.wTigersEye],
  },
]

