// Stones well known in Thai and Chinese belief that are not among the nine gems.
import type { Stone } from './types.ts'
import { b, LINE, SRC } from './sources.ts'

export const ASIAN_STONES: Stone[] = [
  {
    id: 'jade',
    names: { en: 'Jade', th: 'หยก', local: [{ lang: b('Chinese', 'จีน'), text: '玉' }] },
    colours: ['green', 'white'],
    wishes: ['money', 'health', 'protection', 'luck'],
    saidToHelp: b(
      'In Chinese belief jade protects the wearer and stands for long life; Thai lucky-stone lists add good health and a calm mind. Thai birthday-gem guides give green jade to people born on Wednesday, for wealth. Jade pendants are often carved as the pixiu (貔貅), a beast said to bring money in and stop it leaking away. There is no scientific proof that stones do this.',
      'ความเชื่อจีนถือว่าหยกคุ้มครองคนใส่และเป็นสัญลักษณ์ของอายุยืน บทความหินมงคลของไทยเพิ่มเรื่องสุขภาพดีและใจสงบ ตำราพลอยประจำวันเกิดให้คนเกิดวันพุธใส่หยกเขียว เสริมความมั่งคั่ง จี้หยกมักแกะเป็นปี่เซียะ (貔貅) สัตว์ที่เชื่อว่าเรียกเงินเข้าและกันเงินรั่วไหล ยังไม่มีหลักฐานทางวิทยาศาสตร์ว่าหินช่วยเรื่องนี้ได้',
    ),
    whatItIs: b(
      'A name for two different minerals, jadeite and nephrite. Both are very tough, so jade rarely breaks. Hardness 6 to 7 out of 10.',
      'ชื่อเรียกแร่สองชนิด คือเจไดต์กับเนฟไรต์ ทั้งคู่เหนียวมากจึงไม่ค่อยแตก ความแข็ง 6 ถึง 7 จาก 10',
    ),
    goesWith: [b('People born on Wednesday, whose colour is green.', 'คนเกิดวันพุธ ซึ่งมีสีประจำวันเป็นสีเขียว')],
    wear: [b('As a bangle, a pendant or a carved charm.', 'ใส่เป็นกำไลหยก จี้ หรือเครื่องรางแกะสลัก'), LINE.carryOnDay],
    care: [b('Clean it with lukewarm water and mild soap.', 'ล้างด้วยน้ำอุ่นพอสบายผสมสบู่อ่อนๆ'), LINE.noHeat],
    cleanse: [LINE.cleanseWet],
    caution: b(
      'Some jade is bleached and then filled with plastic resin to look brighter. Heat and chemicals damage it, and it is worth much less: ask the seller.',
      'หยกบางชิ้นผ่านการฟอกสีแล้วอัดเรซินพลาสติกให้ดูใสสวยขึ้น โดนความร้อนหรือสารเคมีแล้วเสียได้ และราคาต่ำกว่ามาก ควรถามคนขาย',
    ),
    sources: [SRC.chineseJade, SRC.pixiu, SRC.sanookStones, SRC.shopeeWeekday, SRC.healthline, SRC.ccJade, SRC.ccJadeEntry, SRC.giaJade, SRC.giaTreatment],
  },
  {
    id: 'rutilated-quartz',
    names: { en: 'Rutilated quartz', th: 'ไหมทอง' },
    colours: ['clear', 'yellow'],
    wishes: ['work', 'luck', 'protection'],
    saidToHelp: b(
      'Thai sellers call it ไหมทอง, "gold silk", for the golden threads inside. Western crystal sellers say it makes your wishes stronger, clears your head, pushes away bad energy and builds confidence. The Romans and the Chinese both wore it for strength. There is no scientific proof that stones do this.',
      'คนไทยเรียกว่าไหมทองตามเส้นสีทองข้างใน คนขายคริสตัลฝั่งตะวันตกว่าช่วยขยายพลังของสิ่งที่ตั้งใจ ทำให้คิดชัด ไล่พลังไม่ดี และเพิ่มความมั่นใจ ชาวโรมันและชาวจีนเคยใส่เป็นเครื่องรางเสริมพลัง ยังไม่มีหลักฐานทางวิทยาศาสตร์ว่าหินช่วยเรื่องนี้ได้',
    ),
    whatItIs: b(
      'Clear quartz with fine needles of rutile, a titanium mineral, growing inside. The needles can be gold, silver, red or black. Hard: 7 out of 10, like all quartz.',
      'ควอตซ์ใสที่มีเข็มแร่รูไทล์ (แร่ไทเทเนียม) เส้นเล็กๆ อยู่ข้างใน เข็มมีทั้งสีทอง เงิน แดง และดำ แข็ง 7 จาก 10 เท่ากับควอตซ์ทั่วไป',
    ),
    wear: [LINE.beads],
    care: [LINE.soapy],
    cleanse: [LINE.cleanseWet, LINE.saltOk],
    sources: [SRC.sanookStones, SRC.ccRutilated, SRC.fireMountain, SRC.wRutilated, SRC.giaAmethyst],
  },
  {
    id: 'black-obsidian',
    names: { en: 'Black obsidian', th: 'ออบซิเดียนดำ' },
    colours: ['black'],
    wishes: ['protection', 'calm'],
    saidToHelp: b(
      'Western crystal sellers call it a shield against bad energy, and say it helps you see yourself honestly and let go of old hurt. Thai lucky-stone lists say snowflake obsidian brings truth, balance and the ability to accept change. There is no scientific proof that stones do this.',
      'คนขายคริสตัลฝั่งตะวันตกว่าเป็นเกราะกันพลังไม่ดี ช่วยให้มองตัวเองตามจริงและปล่อยวางเรื่องที่ค้างใจ บทความหินมงคลของไทยว่าออบซิเดียนลายเกล็ดหิมะช่วยเรื่องความจริง ความสมดุล และการยอมรับความเปลี่ยนแปลง ยังไม่มีหลักฐานทางวิทยาศาสตร์ว่าหินช่วยเรื่องนี้ได้',
    ),
    whatItIs: b(
      'Natural glass, made when lava cools too fast to form crystals. Medium hard (5 to 6 out of 10) and brittle: it breaks with very sharp edges.',
      'แก้วธรรมชาติ เกิดเมื่อลาวาเย็นตัวเร็วจนไม่ทันเป็นผลึก ความแข็งปานกลาง (5 ถึง 6 จาก 10) และเปราะ แตกแล้วขอบคมมาก',
    ),
    wear: [LINE.beads],
    care: [b('Rinse it briefly and wipe it with a soft cloth.', 'ล้างน้ำผ่านๆ แล้วเช็ดด้วยผ้านุ่ม'), LINE.knocks],
    cleanse: [LINE.cleanseWet],
    caution: b('A chipped bead can be sharp enough to cut skin.', 'ลูกปัดที่บิ่นอาจคมจนบาดผิวได้'),
    sources: [SRC.healthline, SRC.ccObsidian, SRC.ccAZ, SRC.wongnaiStones, SRC.wObsidian, SRC.ccWater],
  },
  {
    id: 'tigers-eye',
    names: { en: 'Tiger’s eye', th: 'ตาเสือ' },
    colours: ['brown', 'yellow'],
    wishes: ['money', 'work', 'protection'],
    saidToHelp: b(
      'Thai lucky-stone lists say it brings a steady income, keeps harm away, smooths obstacles and helps you decide. Western crystal sellers say courage, confidence and less fear and self-doubt. There is no scientific proof that stones do this.',
      'บทความหินมงคลของไทยว่าช่วยให้มีรายได้สม่ำเสมอ กันภัย ทำให้อุปสรรคผ่านไปได้ง่าย และช่วยตัดสินใจ คนขายคริสตัลฝั่งตะวันตกว่าช่วยให้กล้า มั่นใจ และกลัวน้อยลง ยังไม่มีหลักฐานทางวิทยาศาสตร์ว่าหินช่วยเรื่องนี้ได้',
    ),
    whatItIs: b(
      'Quartz that grew in place of fibres of another mineral, which turned golden brown. The fibres make a silky band of light that moves as you turn it. Hard: 6.5 to 7 out of 10.',
      'ควอตซ์ที่เข้าไปแทนที่เส้นใยของแร่อีกชนิดซึ่งกลายเป็นสีน้ำตาลทอง เส้นใยทำให้เกิดแถบแสงมันวาวที่เลื่อนไปตามมุมที่หมุน แข็ง 6.5 ถึง 7 จาก 10',
    ),
    wear: [LINE.beads],
    care: [b('Rinse it briefly and polish it with a soft cloth.', 'ล้างน้ำผ่านๆ แล้วขัดด้วยผ้านุ่ม')],
    cleanse: [LINE.cleanseWet],
    caution: b(
      'Red tiger’s eye is usually heated, and fibre-glass fakes are common. Wearing it is safe, but cutting or grinding the stone can release asbestos dust.',
      'ตาเสือสีแดงมักผ่านการเผา และของปลอมที่ทำจากแก้วเส้นใยก็พบบ่อย ใส่ได้ปลอดภัย แต่การตัดหรือเจียหินอาจทำให้ฝุ่นแร่ใยหินฟุ้งออกมา',
    ),
    sources: [SRC.wongnaiStones, SRC.sanookStones, SRC.healthline, SRC.ccTigersEye, SRC.ccAZ, SRC.wTigersEye],
  },
  {
    id: 'black-onyx',
    names: { en: 'Black onyx', th: 'นิลดำ (โอนิกซ์)' },
    colours: ['black'],
    wishes: ['protection', 'health'],
    saidToHelp: b(
      'Western crystal sellers call it a stone of strength, protection and keeping your feet on the ground. Thai birthday-gem guides suggest it to people born on Wednesday, for health. There is no scientific proof that stones do this.',
      'คนขายคริสตัลฝั่งตะวันตกว่าเป็นหินแห่งความแข็งแกร่ง คุ้มครอง และช่วยให้มั่นคงไม่หวั่นไหว ตำราพลอยประจำวันเกิดแนะนำให้คนเกิดวันพุธใส่เสริมสุขภาพ ยังไม่มีหลักฐานทางวิทยาศาสตร์ว่าหินช่วยเรื่องนี้ได้',
    ),
    whatItIs: b(
      'Chalcedony, a kind of quartz made of tiny crystals. Natural onyx has black and white bands. Hard: 6.5 to 7 out of 10.',
      'คาลซิโดนี ควอตซ์ชนิดที่เป็นผลึกเล็กละเอียด โอนิกซ์ธรรมชาติมีลายแถบขาวสลับดำ แข็ง 6.5 ถึง 7 จาก 10',
    ),
    goesWith: [b('People born on Wednesday, for health (Thai guides).', 'คนเกิดวันพุธ เสริมสุขภาพ (ตามตำราไทย)')],
    wear: [LINE.beads],
    care: [b('Rinse it briefly, avoid harsh chemicals and polish it with a soft cloth.', 'ล้างน้ำผ่านๆ อย่าให้โดนสารเคมีแรงๆ แล้วขัดด้วยผ้านุ่ม')],
    cleanse: [LINE.cleanseWet],
    caution: b(
      'Most "black onyx" on sale is grey chalcedony dyed black. Some is banded calcite, which is much softer.',
      '"นิลดำ" ที่วางขายส่วนใหญ่เป็นคาลซิโดนีสีเทาที่ย้อมให้ดำ บางชิ้นเป็นแคลไซต์ลายแถบ ซึ่งอ่อนกว่ามาก',
    ),
    sources: [SRC.ccOnyx, SRC.centralWeekday, SRC.wOnyx],
  },
  {
    id: 'red-coral',
    names: { en: 'Red coral', th: 'ปะการังแดง' },
    colours: ['red', 'orange'],
    wishes: ['calm', 'love', 'protection'],
    saidToHelp: b(
      'The gem of Mars in the Indian nine gems. Thai birthday-gem guides give coral to people born on Thursday, whose colour is orange, for a calm mind, love and safety. There is no scientific proof that stones do this.',
      'พลอยของดาวอังคารในนพรัตน์แบบอินเดีย ตำราพลอยประจำวันเกิดให้คนเกิดวันพฤหัสบดี ซึ่งมีสีประจำวันเป็นสีส้ม ใส่ปะการังเสริมความสงบ ความรัก และความปลอดภัย ยังไม่มีหลักฐานทางวิทยาศาสตร์ว่าหินช่วยเรื่องนี้ได้',
    ),
    whatItIs: b(
      'Not a stone: the hard red skeleton of a sea animal. Soft (3.5 out of 10), so it is cut into beads and smooth domes.',
      'ไม่ใช่หิน แต่เป็นโครงร่างแข็งสีแดงของสัตว์ทะเล เนื้ออ่อน (3.5 จาก 10) จึงนิยมทำเป็นลูกปัดหรือเม็ดหลังเบี้ย',
    ),
    goesWith: [
      b('Mars, the planet of Tuesday, in the Indian nine gems.', 'ดาวอังคาร ดาวประจำวันอังคาร ในนพรัตน์แบบอินเดีย'),
      b('People born on Thursday, whose colour is orange.', 'คนเกิดวันพฤหัสบดี ซึ่งมีสีประจำวันเป็นสีส้ม'),
    ],
    wear: [LINE.beads, LINE.carryOnDay],
    care: [LINE.wipeDry, LINE.noHeat, LINE.noSun, LINE.storeApart],
    cleanse: [LINE.cleanseDry, LINE.noSalt],
    caution: b(
      'Much coral is bleached, dyed or coated in resin. Red coral has been fished out in parts of the Mediterranean, so ask where it came from.',
      'ปะการังจำนวนมากผ่านการฟอก ย้อมสี หรือเคลือบเรซิน ปะการังแดงในบางส่วนของทะเลเมดิเตอร์เรเนียนถูกเก็บจนแทบหมด ควรถามที่มาก่อนซื้อ',
    ),
    sources: [SRC.navaratna, SRC.nopparat, SRC.shopeeWeekday, SRC.centralWeekday, SRC.wCoral, SRC.giaTreatment],
  },
]
