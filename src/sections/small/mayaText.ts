// The larger Maya day count (ROADMAP J63): what the number adds, the second and third accounts of each
// day, love, work, money and family, what else each day is known for, and the four kinds of year.
//
// Rules in docs/world-2026/arts/maya/: rules.md, put right by sources.md, worded by culture.md. The
// accounts stay apart, each under its own credit, and are never blended. A day with no line for a
// subject has none here, and the page leaves that subject out: don't fill a gap from another line.
// Lines about death, illness and crime, and a daykeeper's own work, are left out on every day.
import type { Both } from '../content.types.ts'

const b = (en: string, th: string): Both => ({ en, th })

/** The day's name in a word or two, for lists of dates. In the order of DAY_SIGNS, as is every list here. */
export const SHORT_SIGNS: readonly Both[] = [
  b('the water', 'สายน้ำ'),
  b('the wind', 'ลม'),
  b('the first light', 'แสงแรก'),
  b('the net', 'ตาข่าย'),
  b('the serpent', 'งู'),
  b('endings and the ancestors', 'การสิ้นสุดและบรรพบุรุษ'),
  b('the deer', 'กวาง'),
  b('the seed', 'เมล็ดพันธุ์'),
  b('the offering', 'ของถวาย'),
  b('the dog', 'สุนัข'),
  b('the thread', 'เส้นด้าย'),
  b('the road', 'ถนน'),
  b('the cane field', 'ไร่อ้อย'),
  b('the jaguar', 'เสือจากัวร์'),
  b('the bird', 'นก'),
  b('the will', 'ความตั้งใจ'),
  b('wisdom', 'ปัญญา'),
  b('the obsidian blade', 'มีดหินภูเขาไฟ'),
  b('the thunder', 'ฟ้าร้อง'),
  b('the sun', 'พระอาทิตย์'),
]

/** Numbers 1 to 13. Small, middle and big are the daykeepers' own words in Momostenango (van den Akker, p. 36). */
export const NUMBER_LINES: readonly Both[] = [
  b('A small day. The first step of something new.', 'วันเล็ก ก้าวแรกของเรื่องใหม่'),
  b('A small day, new and gentle.', 'วันเล็ก ใหม่และนุ่มนวล'),
  b('A small day, liked for doing business.', 'วันเล็ก ผู้คนชอบใช้ทำการค้า'),
  b('A small day, steady like something on four legs.', 'วันเล็ก แต่มั่นคงเหมือนของที่มีสี่ขา'),
  b('The last of the small days.', 'วันสุดท้ายของกลุ่มวันเล็ก'),
  b('A middle day, well balanced.', 'วันกลาง สมดุลดี'),
  b('A middle day, right at the centre of the thirteen.', 'วันกลาง อยู่ตรงกลางของทั้งสิบสามพอดี'),
  b('A middle day of discipline and leading.', 'วันกลาง เรื่องวินัยและการเป็นผู้นำ'),
  b('The first of the big days, linked with new life and with ancestors.', 'วันแรกของกลุ่มวันใหญ่ เกี่ยวกับชีวิตใหม่และบรรพบุรุษ'),
  b('A big day.', 'วันใหญ่'),
  b('A big day, fully ripe.', 'วันใหญ่ที่สุกงอมแล้ว'),
  b('A big day, fully ripe.', 'วันใหญ่ที่สุกงอมแล้ว'),
  b('The biggest day. One round is complete and another is about to begin.', 'วันใหญ่ที่สุด ครบหนึ่งรอบและกำลังจะเริ่มรอบใหม่'),
]

export interface MoreOfDay {
  /** Four K'iche' daykeepers, summed up by Paul van den Akker. No line can be pinned on one of them. */
  four: Both
  /** Barbara Tedlock, Momostenango, 1970s. Only where she has a line that can be told fairly. */
  tedlock?: Both
  love?: Both
  work: Both
  money?: Both
  family?: Both
  /** What else the day is known for, from the same two studies. None for Tz'ikin: they say what Zunil says. */
  suits?: Both
}

export const MORE: readonly MoreOfDay[] = [
  {
    four: b('Loves water and thinks things over a lot. Works well with others, and is good with flowers and with the hands.', 'ชอบน้ำ ชอบคิดทบทวน ทำงานกับคนอื่นได้ดี เก่งเรื่องดอกไม้และงานฝีมือ'),
    work: b('Flowers, handwork and art.', 'งานดอกไม้ งานฝีมือ และงานศิลปะ'),
    suits: b('People ask for a calm mind and give thanks for rain.', 'ผู้คนขอให้ใจสงบ และขอบคุณที่ฝนตก'),
  },
  {
    four: b('Full of life and imagination. A dreamer, and strict about rules.', 'มีชีวิตชีวา ช่างจินตนาการ ช่างฝัน และเคร่งเรื่องกฎ'),
    tedlock: b('Strong-minded, and often reaches a high position.', 'ใจแข็ง และมักได้ตำแหน่งสูง'),
    work: b('Trade, and posts with some authority.', 'ค้าขาย และตำแหน่งที่ต้องดูแลคนอื่น'),
    suits: b('A time to let stress go.', 'เป็นช่วงปล่อยวางเรื่องเครียด'),
  },
  {
    four: b('Calm, strong and kind. Gets up early, travels well and gives good advice. Being stubborn is the thing to work on.', 'ใจเย็น เข้มแข็ง ใจดี ตื่นเช้า เดินทางเก่ง ให้คำแนะนำดี เรื่องที่ฝึกได้คืออย่าดื้อเกินไป'),
    tedlock: b('Good with words.', 'พูดเก่ง'),
    love: b('Lucky in love.', 'มีโชคเรื่องความรัก'),
    work: b('Public life, and advising people.', 'งานที่ต้องพบคนมากๆ และงานให้คำปรึกษา'),
    money: b('Does well with money.', 'หาเงินเก่ง'),
    suits: b('Used for making things clear and ending a family quarrel. In Momostenango, also for visits about a marriage proposal.', 'ใช้คุยเรื่องที่ค้างคาให้ชัดเจน และคืนดีกันในครอบครัว ที่เมืองโมโมสเตนังโกยังใช้เป็นวันไปคุยเรื่องสู่ขอด้วย'),
  },
  {
    four: b('Wise, and a good listener. Can be unsure what they want.', 'ฉลาด และเป็นผู้ฟังที่ดี บางครั้งก็ไม่แน่ใจว่าตัวเองอยากได้อะไร'),
    work: b('Accounts, economics, art and trade.', 'บัญชี เศรษฐกิจ ศิลปะ และค้าขาย'),
    money: b('Likes keeping accounts.', 'ชอบทำบัญชี'),
    suits: b('Good for untangling a problem before it grows.', 'เหมาะกับแก้ปัญหาก่อนที่เรื่องจะใหญ่'),
  },
  {
    four: b('Sincere, with a strong sense of justice. Can be slow to get going.', 'จริงใจ รักความยุติธรรม อาจเริ่มลงมือช้าบ้าง'),
    tedlock: b('Strong and powerful.', 'เข้มแข็งและมีพลัง'),
    work: b('Teaching and law.', 'งานสอนและงานกฎหมาย'),
    suits: b('People ask for fair treatment, to let go of anger, and for help with a problem.', 'ผู้คนขอความเป็นธรรม ขอให้หายโกรธ และขอให้แก้ปัญหาได้'),
  },
  {
    four: b('Humble, friendly and respectful, and doesn’t give up. Good at work and at art.', 'ถ่อมตัว เป็นมิตร ให้เกียรติคนอื่น และไม่ยอมแพ้ ทำงานเก่งและมีฝีมือเรื่องศิลปะ'),
    tedlock: b('Good with words, and brings people together.', 'พูดเก่ง และช่วยให้คนได้มาเจอกัน'),
    work: b('Art, and work that needs patience.', 'งานศิลปะ และงานที่ต้องใช้ความอดทน'),
    money: b('Does well with money.', 'หาเงินเก่ง'),
    suits: b('A time to remember those who came before us, and to put down a burden.', 'เป็นวันระลึกถึงคนรุ่นก่อน และวางเรื่องหนักใจลง'),
  },
  {
    four: b('Confident, agile, persuasive and responsible. Travels, and builds things. Can ask a lot of other people.', 'มั่นใจ คล่องแคล่ว พูดโน้มน้าวเก่ง รับผิดชอบ ชอบเดินทางและชอบสร้างสิ่งต่างๆ บางครั้งก็คาดหวังกับคนอื่นมาก'),
    tedlock: b('Strong in mind and words.', 'ใจเข้มแข็ง พูดมีน้ำหนัก'),
    work: b('Building, advising and leading.', 'งานก่อสร้าง งานให้คำปรึกษา และงานหัวหน้า'),
    suits: b('Used for taking on a responsibility, choosing leaders and holding meetings, and for time in nature.', 'ใช้รับหน้าที่ใหม่ เลือกผู้นำ ประชุม และออกไปอยู่กับธรรมชาติ'),
  },
  {
    four: b('Gets on with people, responsible and patient. Follows intuition, and is good at growing things. Comparing yourself with others is the thing to watch.', 'เข้ากับคนง่าย รับผิดชอบ อดทน เชื่อความรู้สึกตัวเอง และปลูกอะไรก็ขึ้น ระวังเรื่องชอบเปรียบเทียบตัวเองกับคนอื่น'),
    work: b('Farming, office work and advising.', 'งานเกษตร งานบริหาร และงานให้คำปรึกษา'),
    suits: b('Used for sowing and harvest, and for starting a business.', 'ใช้เริ่มหว่าน เก็บเกี่ยว และเริ่มทำธุรกิจ'),
  },
  {
    four: b('Creative, honest, lively and generous, and does things by the rules.', 'มีความคิดสร้างสรรค์ ซื่อสัตย์ กระตือรือร้น ใจกว้าง และทำตามกฎ'),
    work: b('Work that is done by the rules.', 'งานที่มีกฎชัดเจน'),
    money: b('Generous, and happy to pay what is owed.', 'ใจกว้าง และเต็มใจจ่ายสิ่งที่ค้างไว้'),
    suits: b('Used for paying a debt, saying thank you and giving a present.', 'ใช้คืนเงิน ขอบคุณ และให้ของขวัญ'),
  },
  {
    four: b('Friendly, respected, fair and brave, and knows what is right. Can be unsure at times.', 'เป็นมิตร มีคนนับถือ ยุติธรรม กล้า และรู้ว่าอะไรถูก บางครั้งก็ลังเล'),
    work: b('Law and investigation.', 'งานกฎหมายและงานสืบสวน'),
    suits: b('People ask for a disagreement to be settled fairly.', 'ผู้คนขอให้เรื่องที่ขัดแย้งกันจบอย่างเป็นธรรม'),
  },
  {
    four: b('Very artistic, and good at trade and investing. Can take a long time to decide.', 'มีหัวศิลปะมาก ค้าขายและลงทุนเก่ง แต่อาจตัดสินใจนาน'),
    tedlock: b('Lucky in business, marriage and life.', 'มีโชคเรื่องค้าขาย ชีวิตคู่ และเรื่องอื่นๆ ในชีวิต'),
    love: b('Lucky in marriage.', 'มีโชคเรื่องชีวิตคู่'),
    work: b('Art, weaving and trade.', 'งานศิลปะ งานทอผ้า และค้าขาย'),
    money: b('Good with investing and trade.', 'ลงทุนและค้าขายเก่ง'),
    suits: b('Used for weaving and making art. In Momostenango, also for marriage proposals.', 'ใช้ทอผ้าและทำงานศิลปะ ที่เมืองโมโมสเตนังโกยังใช้เป็นวันสู่ขอด้วย'),
  },
  {
    four: b('Clever, organised and kind, and leads people. Can doubt themselves.', 'ฉลาด เป็นระเบียบ ใจดี และนำคนอื่นได้ บางครั้งก็ไม่มั่นใจในตัวเอง'),
    tedlock: b('Has a good life.', 'มีชีวิตที่ดี'),
    work: b('Organising, and leading people.', 'งานจัดการและงานหัวหน้า'),
    family: b('Often on the road, so make time for home.', 'มักไม่ค่อยอยู่บ้าน หาเวลาให้คนที่บ้านด้วย'),
    suits: b('Used for setting out on a journey and starting a project.', 'ใช้ออกเดินทางและเริ่มโปรเจกต์'),
  },
  {
    four: b('Kind, attentive and thankful. Loves nature and animals, and does best with people who understand them.', 'ใจดี ใส่ใจคนอื่น รู้บุญคุณ รักธรรมชาติและสัตว์ ไปได้ดีเมื่ออยู่กับคนที่เข้าใจ'),
    tedlock: b('Responsible, and lucky in love, business and family life.', 'รับผิดชอบ มีโชคเรื่องความรัก ค้าขาย และครอบครัว'),
    love: b('Lucky in love, and needs a partner who understands them.', 'มีโชคเรื่องความรัก และต้องการแฟนที่เข้าใจ'),
    work: b('Work with animals and plants.', 'งานที่อยู่กับสัตว์และต้นไม้'),
    money: b('Lucky in business.', 'มีโชคเรื่องค้าขาย'),
    family: b('Close to the family, and loved at home.', 'สนิทกับครอบครัว และคนที่บ้านรัก'),
    suits: b('Used for home, children and family meetings, and for building a house.', 'ใช้ทำเรื่องบ้าน เรื่องลูกหลาน นัดคุยกันในครอบครัว และสร้างบ้าน'),
  },
  {
    four: b('Patient, generous and practical, good at trade, negotiation and music. Easily annoyed.', 'อดทน ใจกว้าง ทำอะไรได้จริง ค้าขาย เจรจา และเล่นดนตรีเก่ง แต่หงุดหงิดง่าย'),
    tedlock: b('Close to the earth.', 'ผูกพันกับผืนดิน'),
    work: b('Trade, negotiation and music.', 'ค้าขาย งานเจรจา และดนตรี'),
    money: b('Does well with money.', 'หาเงินเก่ง'),
    suits: b('People thank the earth, and ask for land or a house of their own.', 'ผู้คนขอบคุณผืนดิน และขอให้มีที่ดินหรือบ้านของตัวเอง'),
  },
  {
    four: b('Kind, thinks things through, and takes charge of their own future. Comparing yourself with others is the thing to watch.', 'ใจดี คิดวิเคราะห์เก่ง และกำหนดอนาคตตัวเอง ระวังเรื่องชอบเปรียบเทียบตัวเองกับคนอื่น'),
    tedlock: b('Goes after what makes a good life, for themselves and for others.', 'ตั้งใจหาสิ่งที่ทำให้ชีวิตดี ทั้งของตัวเองและของคนอื่น'),
    love: b('Romantic, and falls in love easily.', 'โรแมนติก และตกหลุมรักง่าย'),
    work: b('Trade, and work with figures and facts.', 'ค้าขายและงานวิเคราะห์'),
    money: b('Lucky with money.', 'มีโชคเรื่องเงิน'),
  },
  {
    four: b('Good at making peace between people. Plans ahead, studies, and has a good memory. Respectful and patient, a little shy, and likes to be admired.', 'ช่วยให้คนคืนดีกันเก่ง วางแผนล่วงหน้า ขยันเรียน ความจำดี ให้เกียรติคนอื่น อดทน ขี้อายนิดหน่อย และชอบให้คนชื่นชม'),
    tedlock: b('Lucky in business.', 'มีโชคเรื่องค้าขาย'),
    work: b('Mediation, planning and study.', 'งานไกล่เกลี่ย งานวางแผน และงานค้นคว้า'),
    money: b('Lucky in business.', 'มีโชคเรื่องค้าขาย'),
    suits: b('Used for saying sorry, making peace in the family and telling the grandparents’ stories. In Momostenango, also for journeys and money.', 'ใช้ขอโทษ คืนดีกันในครอบครัว และเล่าเรื่องของปู่ย่าตายาย ที่เมืองโมโมสเตนังโกยังใช้กับเรื่องเดินทางและเรื่องเงินด้วย'),
  },
  {
    four: b('Wise, patient and curious. Looks after what there is, and cares for the old and the young in the community. Tends to lose things.', 'ฉลาด อดทน อยากรู้อยากเห็น ใช้ของอย่างรู้ค่า ดูแลทั้งคนแก่และเด็กในชุมชน แต่ชอบทำของหาย'),
    tedlock: b('Creative, and thinks of new ways to solve a problem.', 'มีความคิดสร้างสรรค์ และคิดวิธีแก้ปัญหาใหม่ๆ ได้'),
    work: b('Science, advising, trade and medicine.', 'วิทยาศาสตร์ งานให้คำปรึกษา ค้าขาย และการแพทย์'),
    money: b('Careful with what there is, but tends to lose things.', 'ใช้ของอย่างรู้ค่า แต่ชอบทำของหาย'),
    suits: b('Used for study, and for giving thanks when a problem is solved.', 'ใช้เรียนหนังสือ และขอบคุณเมื่อแก้ปัญหาได้'),
  },
  {
    four: b('A good speaker who helps others and takes their problems to heart. Can say one thing and then another.', 'พูดเก่ง ชอบช่วยคนอื่น และเก็บปัญหาของเขามาคิดเหมือนเป็นเรื่องตัวเอง บางครั้งก็พูดไม่ตรงกับที่เคยพูด'),
    work: b('Medicine, and speaking in public.', 'งานการแพทย์ และงานที่ต้องพูดต่อหน้าคนมากๆ'),
    suits: b('A time to let go of bad feelings and to speak plainly.', 'เป็นวันปล่อยวางเรื่องที่ค้างใจ และพูดกันตรงๆ'),
  },
  {
    four: b('Calm, balanced and tender. Knows plants, and is slow to trust.', 'ใจเย็น หนักแน่น อ่อนโยน รู้เรื่องต้นไม้ และกว่าจะไว้ใจใครต้องใช้เวลา'),
    work: b('Midwifery, work with plants, and judging.', 'งานผดุงครรภ์ งานต้นไม้ และงานตัดสิน'),
    family: b('A responsible parent.', 'เป็นพ่อแม่ที่รับผิดชอบ'),
    suits: b('Kept for family matters.', 'เป็นวันของเรื่องในครอบครัว'),
  },
  {
    four: b('A born leader, wise and brave, who stands up for a cause. May take time to let go of a hurt.', 'เป็นผู้นำโดยธรรมชาติ ฉลาด กล้า และยืนหยัดในสิ่งที่เชื่อ อาจใช้เวลาหน่อยกว่าจะหายโกรธ'),
    work: b('Leading, and farming.', 'งานหัวหน้าและงานเกษตร'),
    suits: b('People ask for wisdom and remember their ancestors. Also used for planning a house.', 'ผู้คนขอปัญญาและระลึกถึงบรรพบุรุษ และใช้วางแผนสร้างบ้านด้วย'),
  },
]

/** The kind of year, by the name of its first day. Two accounts, both from Momostenango; the advice in them is ours. */
export const YEAR_LINES: Readonly<Record<number, Both>> = {
  6: b('A forceful year, when new people take the lead. Spend with care.', 'ปีที่มีแรงผลักดัน คนใหม่ขึ้นมาเป็นผู้นำ ใช้เงินอย่างระวัง'),
  11: b('A calm year, good for making plans and for trade.', 'ปีที่สงบ เหมาะกับวางแผนและค้าขาย'),
  16: b('A year for thinking and for carrying out plans. Check an idea before you follow it.', 'ปีของความคิดและการลงมือทำตามแผน คิดอะไรได้ให้ทบทวนก่อนทำ'),
  1: b('A changeable year, when old things make way for new ones. Leave yourself some room.', 'ปีที่เปลี่ยนแปลงบ่อย ของเก่าหลีกทางให้ของใหม่ เผื่อเวลาและเงินไว้บ้าง'),
}
