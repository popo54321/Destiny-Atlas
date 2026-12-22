// The long chants Thai people say for protection and good luck (พาหุงมหากา, ชินบัญชร), and the one
// for a bad dream, which is Monday's prayer in Your birthday. The words are the ones the pages in
// sources.ts give; the meanings are in our own words.
import type { Both } from '../content.types.ts'
import { DAY_BUDDHAS } from '../birth/birthday.ts'
import { SRC } from './sources.ts'
import type { Chant, ChantPart } from './types.ts'

const b = (en: string, th: string): Both => ({ en, th })

/** The line that ends each of the eight verses. */
const VICTORY = 'ตันเตชะสา ภะวะตุ เต ชะยะมังคะลานิ'
const verse = (n: number, text: string, en: string, th: string): ChantPart => ({
  title: b(`Verse ${n}`, `บทที่ ${n}`),
  text: `${text}\n${VICTORY}`,
  means: b(en, th),
})

const PAHUNG: ChantPart[] = [
  verse(1, 'พาหุง สะหัสสะมะภินิมมิตะสาวุธันตัง\nครีเมขะลัง อุทิตะโฆระสะเสนะมารัง\nทานาทิธัมมะวิธินา ชิตะวา มุนินโท', 'The tempter Mara came on an elephant with a thousand armed hands and an army. The Buddha won by his generosity and other good deeds. By that power, may you have the blessing of victory (this line closes every verse).', 'พญามารเนรมิตแขนพันแขนถืออาวุธ ขี่ช้างมาพร้อมกองทัพ พระพุทธเจ้าทรงชนะด้วยบุญบารมีที่ทรงทำมา มีการให้ทานเป็นต้น ด้วยอำนาจนั้น ขอให้มีชัยและมีสิริมงคล (ท่อนท้ายนี้มีทุกบท)'),
  verse(2, 'มาราติเรกะมะภิยุชฌิตะสัพพะรัตติง\nโฆรัมปะนาฬะวะกะมักขะมะถัทธะยักขัง\nขันตีสุทันตะวิธินา ชิตะวา มุนินโท', 'The fierce giant Alavaka fought him all night. The Buddha won by patience.', 'อาฬวกยักษ์ผู้ดุร้ายเข้ามาสู้ทั้งคืน พระพุทธเจ้าทรงชนะด้วยความอดทน'),
  verse(3, 'นาฬาคิริง คะชะวะรัง อะติมัตตะภูตัง\nทาวัคคิจักกะมะสะนีวะ สุทารุณันตัง\nเมตตัมพุเสกะวิธินา ชิตะวา มุนินโท', 'The elephant Nalagiri charged, drunk and wild as a forest fire. The Buddha won by kindness, poured over it like water.', 'ช้างนาฬาคิรีตกมันพุ่งเข้ามาเหมือนไฟป่า พระพุทธเจ้าทรงชนะด้วยพระเมตตา เหมือนรดด้วยน้ำเย็น'),
  verse(4, 'อุกขิตตะขัคคะมะติหัตถะสุทารุณันตัง\nธาวันติโยชะนะปะถังคุลิมาละวันตัง\nอิทธีภิสังขะตะมะโน ชิตะวา มุนินโท', 'The bandit Angulimala chased him a long way with a sword. The Buddha won with the power of his mind.', 'โจรองคุลิมาลถือดาบไล่ตามเป็นระยะทางไกล พระพุทธเจ้าทรงชนะด้วยฤทธิ์ทางใจ'),
  verse(5, 'กัตตะวานะ กัฏฐะมุทะรัง อิวะ คัพภินียา\nจิญจายะ ทุฏฐะวะจะนัง ชะนะกายะมัชเฌ\nสันเตนะ โสมะวิธินา ชิตะวา มุนินโท', 'A woman, Cinca, tied wood to her belly and accused him in front of a crowd of making her pregnant. The Buddha won by staying calm.', 'นางจิญจมาณวิกาเอาไม้ผูกท้องทำเป็นคนท้อง แล้วใส่ร้ายพระองค์กลางฝูงชน พระพุทธเจ้าทรงชนะด้วยความสงบ'),
  verse(6, 'สัจจัง วิหายะ มะติสัจจะกะวาทะเกตุง\nวาทาภิโรปิตะมะนัง อะติอันธะภูตัง\nปัญญาปะทีปะชะลิโต ชิตะวา มุนินโท', 'Saccaka, proud of his debating, cared more for winning than for the truth. The Buddha won with wisdom, bright as a lamp.', 'สัจจกนิครนถ์หลงคารมตัวเอง อยากเอาชนะจนทิ้งความจริง พระพุทธเจ้าทรงชนะด้วยปัญญาที่สว่างเหมือนดวงประทีป'),
  verse(7, 'นันโทปะนันทะภุชะคัง วิพุธัง มะหิทธิง\nปุตเตนะ เถระภุชะเคนะ ทะมาปะยันโต\nอิทธูปะเทสะวิธินา ชิตะวา มุนินโท', 'The great serpent Nandopananda held wrong ideas. The Buddha sent his disciple Moggallana, who became a serpent too and tamed it.', 'พญานาคนันโทปนันทะมีฤทธิ์มากแต่หลงผิด พระพุทธเจ้าทรงให้พระโมคคัลลานะแปลงเป็นนาคไปปราบ'),
  verse(8, 'ทุคคาหะทิฏฐิภุชะเคนะ สุทัฏฐะหัตถัง\nพรัหมัง วิสุทธิชุติมิทธิพะกาภิธานัง\nญาณาคะเทนะ วิธินา ชิตะวา มุนินโท', 'The god Baka held on to a wrong belief, like a hand badly bitten by a snake. The Buddha won with understanding, given like medicine.', 'พกาพรหมยึดความเห็นผิดไว้แน่น เหมือนมือที่ถูกงูกัด พระพุทธเจ้าทรงชนะด้วยพระปัญญาญาณ เหมือนให้ยารักษา'),
  {
    title: b('Closing the eight verses', 'บทปิดท้าย 8 บท'),
    text: 'เอตาปิ พุทธะชะยะมังคะละอัฏฐะคาถา\nโย วาจะโน ทินะทิเน สะระเต มะตันที\nหิตวานะเนกะวิวิธานิ จุปัททะวานิ\nโมกขัง สุขัง อะธิคะเมยยะ นะโร สะปัญโญ',
    means: b('Anyone wise who says or remembers these eight verses every day will leave many troubles behind and reach freedom and happiness.', 'ผู้มีปัญญาที่สวดหรือระลึกถึง 8 บทนี้ทุกวัน จะพ้นจากอุปสรรคต่างๆ และพบความสุขที่แท้จริง'),
  },
  {
    title: b('Maha Karuniko', 'มหาการุณิโก'),
    text: 'มะหาการุณิโก นาโถ หิตายะ สัพพะปาณินัง\nปูเรตวา ปาระมี สัพพา ปัตโต สัมโพธิมุตตะมัง\nเอเตนะ สัจจะวัชเชนะ โหตุ เต ชะยะมังคะลัง\nชะยันโต โพธิยา มูเล สักยานัง นันทิวัฑฒะโน\nเอวัง ตะวัง วิชะโย โหหิ ชะยัสสุ ชะยะมังคะเล\nอะปะราชิตะปัลลังเก สีเส ปะฐะวิโปกขะเร\nอะภิเสเก สัพพะพุทธานัง อัคคัปปัตโต ปะโมทะติ\nสุนักขัตตัง สุมังคะลัง สุปะภาตัง สุหุฏฐิตัง\nสุขะโณ สุมุหุตโต จะ สุยิฏฐัง พรัหมะ จาริสุ\nปะทักขิณัง กายะกัมมัง วาจากัมมัง ปะทักขิณัง\nปะทักขิณัง มะโนกัมมัง ปะณิธี เต ปะทักขิณา\nปะทักขิณานิ กัตตะวานะ ละภันตัตเถ ปะทักขิเณ',
    means: b('The Buddha did every kind of good for all living things, so may you have the blessing of victory, as he won under the Bodhi tree. A time when you act, speak and think well is a lucky star, a good morning and a good hour.', 'พระพุทธเจ้าทรงมีพระมหากรุณา ทรงบำเพ็ญบารมีเพื่อสัตว์ทั้งหลาย ขอให้มีชัยเหมือนที่ทรงชนะมารใต้ต้นโพธิ์ เวลาไหนที่ทำดี พูดดี คิดดี เวลานั้นเป็นฤกษ์ดี เช้าดี และยามดี'),
  },
  {
    title: b('The blessing', 'บทให้พร'),
    text: 'ภะวะตุ สัพพะมังคะลัง รักขันตุ สัพพะเทวะตา\nสัพพะพุทธานุภาเวนะ สะทา โสตถี ภะวันตุ เต\nภะวะตุ สัพพะมังคะลัง รักขันตุ สัพพะเทวะตา\nสัพพะธัมมานุภาเวนะ สะทา โสตถี ภะวันตุ เต\nภะวะตุ สัพพะมังคะลัง รักขันตุ สัพพะเทวะตา\nสัพพะสังฆานุภาเวนะ สะทา โสตถี ภะวันตุ เต',
    means: b('May every blessing be yours. May all the gods look after you. By the power of the Buddha, his teaching and the monks, may you always be well.', 'ขอให้มีสิริมงคลทุกอย่าง ขอเทวดาทั้งหลายคุ้มครอง ด้วยอำนาจพระพุทธ พระธรรม และพระสงฆ์ ขอให้มีความสุขสวัสดีทุกเมื่อ'),
  },
]

const china = (n: number, text: string, en: string, th: string): ChantPart => ({ title: b(`Verse ${n}`, `บทที่ ${n}`), text, means: b(en, th) })

const CHINABANCHON: ChantPart[] = [
  {
    title: b('Opening', 'บทนำ'),
    text: 'ปุตตะกาโม ละเภ ปุตตัง\nธะนะกาโม ละเภ ธะนัง\nอัตถิ กาเย กายะญายะ\nเทวานัง ปิยะตัง สุต๎วา\nอิติปิโส ภะคะวา\nยะมะราชาโน ท้าวเวสสุวัณโณ\nมะระณัง สุขัง อะระหัง\nสุคะโต นะโม พุทธายะ',
    means: b('May those who want a child have one, and those who want wealth find it. The wise have heard that what makes gods and people love us is in ourselves. It ends with honour to the Buddha.', 'ใครอยากได้ลูกขอให้ได้ลูก ใครอยากได้ทรัพย์ขอให้ได้ทรัพย์ สิ่งที่ทำให้เทวดาและคนทั้งหลายรักนั้นมีอยู่ในตัวเรา จบด้วยการนอบน้อมพระพุทธเจ้า'),
  },
  china(1, 'ชะยาสะนาคะตา พุทธา\nเชต๎วา มารัง สะวาหะนัง\nจะตุสัจจาสะภัง ระสัง\nเย ปิวิงสุ นะราสะภา', 'The Buddhas, on their thrones, beat Mara and his army and drank the taste of the four truths.', 'พระพุทธเจ้าทั้งหลายประทับบนบัลลังก์ ทรงชนะมารและกองทัพ แล้วทรงลิ้มรสอริยสัจ 4'),
  china(2, 'ตัณหังกะราทะโย พุทธา\nอัฏฐะวีสะติ นายะกา\nสัพเพ ปะติฏฐิตา มัยหัง\nมัตถะเก เต มุนิสสะรา', 'May the twenty-eight Buddhas, from Tanhankara on, stay at the crown of my head.', 'ขออัญเชิญพระพุทธเจ้า 28 พระองค์ มีพระตัณหังกรเป็นต้น ประทับกลางกระหม่อมของข้าพเจ้า'),
  china(3, 'สีเส ปะติฏฐิโต มัยหัง\nพุทโธ ธัมโม ทะวิโลจะเน\nสังโฆ ปะติฏฐิโต มัยหัง\nอุเร สัพพะคุณากะโร', 'May the Buddha be on my head, his teaching in my two eyes and the monks at my chest.', 'ขอพระพุทธเจ้าประทับบนศีรษะ พระธรรมอยู่ที่ดวงตาทั้งสอง และพระสงฆ์อยู่ที่อก'),
  china(4, 'หะทะเย เม อะนุรุทโธ\nสารีปุตโต จะ ทักขิเณ\nโกณฑัญโญ ปิฏฐิภาคัส๎มิง\nโมคคัลลาโน จะ วามะเก', 'From here the great disciples stand round the body: Anuruddha at the heart, Sariputta on the right, Kondanna behind, Moggallana on the left.', 'จากบทนี้ไปเป็นการอัญเชิญพระสาวกมาอยู่รอบตัว พระอนุรุทธะอยู่ที่หัวใจ พระสารีบุตรอยู่ทางขวา พระอัญญาโกณฑัญญะอยู่ข้างหลัง พระโมคคัลลานะอยู่ทางซ้าย'),
  china(5, 'ทักขิเณ สะวะเน มัยหัง\nอาสุง อานันทะราหุลา\nกัสสะโป จะ มะหานาโม\nอุภาสุง วามะโสตะเก', 'Ananda and Rahula at my right ear, Kassapa and Mahanama at my left.', 'พระอานนท์กับพระราหุลอยู่ที่หูขวา พระมหากัสสปะกับพระมหานามะอยู่ที่หูซ้าย'),
  china(6, 'เกสันเต ปิฏฐิภาคัส๎มิง\nสุริโย วะ ปะภังกะโร\nนิสินโน สิริสัมปันโน\nโสภิโต มุนิ ปุงคะโว', 'Sobhita, bright as the sun, sits at the ends of my hair and behind me.', 'พระโสภิตะผู้สว่างเหมือนพระอาทิตย์ อยู่ที่ปลายเส้นผมและเบื้องหลัง'),
  china(7, 'กุมาระกัสสะโป เถโร\nมะเหสี จิตตะวาทะโก\nโส มัยหัง วะทะเน นิจจัง\nปะติฏฐาสิ คุณากะโร', 'Kumara Kassapa, who spoke so well, is always at my mouth.', 'พระกุมารกัสสปะผู้พูดไพเราะ อยู่ที่ปากของข้าพเจ้าเสมอ'),
  china(8, 'ปุณโณ อังคุลิมาโล จะ\nอุปาลี นันทะสีวะลี\nเถรา ปัญจะ อิเม ชาตา\nนะลาเฏ ติละกา มะมะ', 'Punna, Angulimala, Upali, Nanda and Sivali are like marks of blessing on my forehead.', 'พระปุณณะ พระองคุลิมาล พระอุบาลี พระนันทะ และพระสีวลี เป็นเหมือนรอยเจิมที่หน้าผาก'),
  china(9, 'เสสาสีติ มะหาเถรา\nวิชิตา ชินะสาวะกา\nเอเตสีติ มะหาเถรา\nชิตะวันโต ชิโนระสา\nชะลันตา สีละเตเชนะ\nอังคะมังเคสุ สัณฐิตา', 'The rest of the eighty great disciples, shining with goodness, are in every part of my body.', 'พระมหาเถระรูปอื่นๆ ในจำนวน 80 รูป ผู้รุ่งเรืองด้วยศีล อยู่ในทุกส่วนของร่างกาย'),
  china(10, 'ระตะนัง ปุระโต อาสิ\nทักขิเณ เมตตะสุตตะกัง\nธะชัคคัง ปัจฉะโต อาสิ\nวาเม อังคุลิมาละกัง', 'Then four protective teachings stand guard: the Jewels in front, Loving Kindness on the right, the Banner behind, Angulimala on the left.', 'จากนั้นอัญเชิญบทสวดคุ้มครอง 4 บท พระรัตนสูตรอยู่ข้างหน้า พระเมตตสูตรอยู่ทางขวา พระธชัคคสูตรอยู่ข้างหลัง พระอังคุลิมาลปริตรอยู่ทางซ้าย'),
  china(11, 'ขันธะโมระปะริตตัญจะ\nอาฏานาฏิยะสุตตะกัง\nอากาเส ฉะทะนัง อาสิ\nเสสา ปาการะสัณฐิตา', 'Three more make a roof over me, and all the others a wall around me.', 'พระขันธปริตร พระโมรปริตร และพระอาฏานาฏิยสูตร เป็นหลังคา ส่วนพระสูตรอื่นๆ เป็นกำแพงล้อมรอบ'),
  china(12, 'ชินาณา วะระสังยุตตา\nสัตตัปปาการะลังกะตา\nวาตะปิตตาทิสัญชาตา\nพาหิรัชฌัตตุปัททะวา', 'The Buddha’s power is a wall seven layers deep against trouble from outside and illness from inside.', 'อำนาจของพระพุทธเจ้าเป็นกำแพง 7 ชั้น กันอันตรายจากภายนอก และโรคภัยจากภายใน'),
  china(13, 'อะเสสา วินะยัง ยันตุ\nอะนันตะชินะเตชะสา\nวะสะโต เม สะกิจเจนะ\nสะทา สัมพุทธะปัญชะเร', 'May every danger that is left go away while I live and work inside the Buddha’s shelter.', 'ขอให้อันตรายที่เหลือหมดไป ขณะที่ข้าพเจ้าใช้ชีวิตและทำงานอยู่ในที่คุ้มครองของพระพุทธเจ้า'),
  china(14, 'ชินะปัญชะระมัชฌัมหิ\nวิหะรันตัง มะหีตะเล\nสะทา ปาเลนตุ มัง สัพเพ\nเต มะหาปุริสาสะภา', 'May all those great ones look after me wherever I live on this earth.', 'ขอพระผู้ยิ่งใหญ่ทุกพระองค์คุ้มครองข้าพเจ้าผู้อยู่บนแผ่นดินนี้ตลอดไป'),
  china(15, 'อิจเจวะมันโต สุคุตโต สุรักโข\nชินานุภาเวนะ ชิตูปัททะโว\nธัมมานุภาเวนะ ชิตาริสังโค\nสังฆานุภาเวนะ ชิตันตะราโย\nสัทธัมมานุภาวะปาลิโต จะรามิ ชินะปัญชะเรติ', 'Protected like this, may I get past obstacles, enemies and danger by the power of the Buddha, his teaching and the monks, and live my life inside that shelter.', 'เมื่อมีผู้คุ้มครองเช่นนี้แล้ว ด้วยอำนาจพระพุทธ พระธรรม และพระสงฆ์ ขอให้ข้าพเจ้าผ่านพ้นอุปสรรค ศัตรู และอันตราย แล้วใช้ชีวิตอยู่ในที่คุ้มครองนั้น'),
]

export const PROTECT_CHANTS: Chant[] = [
  {
    id: 'pahung',
    icon: '🛡️',
    group: 'protect',
    names: b('Pahung Mahaka (the Buddha’s eight victories)', 'พาหุงมหากา (บทชัยมงคลคาถา)'),
    about: b('Eight stories of how the Buddha won without force. Said for courage and to get past obstacles.', 'เล่า 8 เหตุการณ์ที่พระพุทธเจ้าทรงชนะโดยไม่ใช้กำลัง สวดเพื่อความกล้าและให้ผ่านอุปสรรค'),
    namo: true,
    rounds: b('Any number. Most people say it 3 or 9 times.', 'กี่จบก็ได้ ส่วนใหญ่สวด 3 หรือ 9 จบ'),
    when: b('Morning or bedtime, or any time that suits you.', 'ตอนเช้า ก่อนนอน หรือเวลาที่สะดวก'),
    parts: [
      {
        title: b('The short one', 'แบบย่อ (หัวใจพาหุง)'),
        text: 'พา มา นา อุ กะ สะ นะ ทุ',
        means: b('The first sound of each of the eight verses. Say it when there is no time for the whole chant.', 'คำขึ้นต้นของแต่ละบทรวมกัน 8 บท ใช้เมื่อไม่มีเวลาสวดทั้งหมด'),
      },
      ...PAHUNG,
    ],
    notes: [
      b('Many people say Itipiso first, then this.', 'หลายคนสวดอิติปิโสก่อน แล้วต่อด้วยบทนี้'),
      b('“Te” (เต) means “for you”. To ask for yourself, say “me” (เม) in its place.', 'คำว่า “เต” แปลว่าท่าน ถ้าสวดให้ตัวเอง เปลี่ยนเป็น “เม”'),
      b('พรัหมัง is said “phram-mang” and พรัหมะ is said “phram-ma”.', 'พรัหมัง อ่านว่า พรัม-มัง ส่วน พรัหมะ อ่านว่า พรัม-มะ'),
    ],
    places: [],
    sources: [SRC.plook, SRC.pahungThairath, SRC.pahungWongnai, SRC.pahungPhotoDharma, SRC.safeguard],
  },
  {
    id: 'chinabanchon',
    icon: '🏯',
    group: 'protect',
    names: b('Chinabanchon (the Buddha’s shelter)', 'พระคาถาชินบัญชร'),
    about: b('Asks the Buddhas and their great disciples to stand round you like armour. It is tied to the monk Somdet To of Wat Rakhang.', 'อัญเชิญพระพุทธเจ้าและพระสาวกมาคุ้มครองรอบตัว คนนึกถึงคู่กับสมเด็จพระพุฒาจารย์ (โต พรหมรังสี) วัดระฆัง'),
    namo: true,
    rounds: b('The full chant once. The short one 10 times (some people say it 9 times).', 'แบบเต็ม 1 จบ แบบย่อ 10 จบ (บางคนสวด 9 จบ)'),
    when: b('Usually before sleep. Prince Damrong, a son of King Rama IV, said it every morning.', 'ส่วนใหญ่สวดก่อนนอน ส่วนสมเด็จฯ กรมพระยาดำรงราชานุภาพทรงสวดทุกเช้า'),
    how: [
      b('Say the Namo three times.', 'ตั้งนะโม 3 จบ'),
      b('Think of Somdet To and make your wish.', 'ระลึกถึงสมเด็จโต แล้วตั้งใจอธิษฐาน'),
      b('Say the short one, or all of the full one.', 'สวดแบบย่อ หรือสวดแบบเต็มทั้งหมด'),
    ],
    parts: [
      {
        title: b('The short one', 'แบบย่อ'),
        text: 'ชิ นะ ปัญ ชะ ระ ปะ ริต ตัง\nมัง รัก ขะ ตุ สัพ พะ ทา',
        times: b('10 times', '10 จบ'),
        means: b('May the Chinabanchon chant look after me always.', 'ขอพระปริตรชินบัญชรคุ้มครองข้าพเจ้าทุกเมื่อ'),
      },
      ...CHINABANCHON,
    ],
    notes: [
      b('The chant is older than Somdet To: he took an old text from the north and Lanka and shaped it into the one people say now. Books differ on a few words.', 'บทนี้เก่ากว่าสมัยสมเด็จโต ท่านนำของเก่าที่มีในล้านนาและลังกามาปรับจนเป็นบทที่สวดกันทุกวันนี้ แต่ละตำราต่างกันบางคำ'),
      b('Verse 12 begins ชินา นานาวะระสังยุตตา or ชินนานา วะระสังยุตตา in some books, and one has เอตาสีติ for เอเตสีติ in verse 9. If your temple prints it that way, say it that way.', 'บทที่ 12 บางตำราเป็น ชินา นานาวะระสังยุตตา หรือ ชินนานา วะระสังยุตตา ส่วนบทที่ 9 บางตำราเป็น เอตาสีติ แทน เอเตสีติ ถ้าหนังสือของวัดพิมพ์แบบไหน สวดตามนั้นได้เลย'),
    ],
    places: ['wat-rakhang'],
    sources: [SRC.chinaPbs, SRC.chinaWongnai, SRC.chinaSilpa, SRC.chinaThairath, SRC.chinaThairath2, SRC.chinaThairath3, SRC.safeguard],
  },
  {
    id: 'bad-dream',
    icon: '🌙',
    group: 'protect',
    names: b('For a bad dream or a bad sign (Yanthun)', 'ยันทุนนิมิตตัง (สวดเมื่อฝันร้ายหรือเจอลางไม่ดี)'),
    about: b('Asks for bad dreams and worrying signs to fade away.', 'ขอให้ฝันร้ายและลางที่ไม่สบายใจหายไป'),
    namo: true,
    rounds: b('Once is enough to settle your mind.', '1 จบก็พอให้สบายใจ'),
    when: b('When you wake from a bad dream, or after something that worried you.', 'ตอนตื่นจากฝันร้าย หรือหลังเจอเรื่องที่ทำให้กังวล'),
    parts: [{ text: DAY_BUDDHAS[2].full.text.replaceAll(' วินาสะเมนตุ ', ' วินาสะเมนตุ\n'), means: DAY_BUDDHAS[2].full.means }],
    notes: [b('It is also the full prayer for people born on a Monday.', 'บทนี้เป็นบทเต็มของคนเกิดวันจันทร์ด้วย')],
    places: [],
    sources: [SRC.dayBuddhas, SRC.safeguard],
  },
]
