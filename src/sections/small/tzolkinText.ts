// The twenty Maya day signs (ROADMAP J44), first by their K'iche' names, as daykeepers in Guatemala use
// them now. The meanings are retold from the list written by Komon Tohil, a group of daykeepers in
// Zunil, Guatemala, and published with their permission by the Smithsonian's National Museum of the
// American Indian. What it says of people born on a day is kept short, and its few hard words are
// told as something to look after.
import type { Both, Source } from '../content.types.ts'

export interface DaySign {
  /** The K'iche' name. */
  kiche: string
  /** The Yucatec name, the one most books use. */
  yucatec: string
  /** The K'iche' name in Thai letters. */
  thai: string
  /** What the name means. */
  sign: Both
  /** What the day is for. */
  day: Both
  /** What the list says of people born on it. */
  born: Both
}
const d = (kiche: string, yucatec: string, thai: string, sign: [string, string], day: [string, string], born: [string, string]): DaySign => ({
  kiche, yucatec, thai,
  sign: { en: sign[0], th: sign[1] },
  day: { en: day[0], th: day[1] },
  born: { en: born[0], th: born[1] },
})

/** In the order of the count, from Imox (Imix) to Ajpu (Ajaw). */
export const DAY_SIGNS: readonly DaySign[] = [
  d('Imox', 'Imix', 'อิโมช', ['sea, river and lake', 'ทะเล แม่น้ำ และทะเลสาบ'], ['A day when people ask for rain, for calm at home, and for someone far away to come home.', 'วันที่ผู้คนขอฝน ขอให้บ้านสงบ และขอให้คนที่ไปไกลได้กลับบ้าน'], ['Hard-working, creative, and good at sensing things.', 'ขยัน มีความคิดสร้างสรรค์ และรับรู้อะไรได้ไว']),
  d('Iq’', 'Ik’', 'อิก', ['wind, air and spirit', 'ลม อากาศ และจิตวิญญาณ'], ['A day when people ask for trouble at home to blow away.', 'วันที่ผู้คนขอให้เรื่องวุ่นวายในบ้านผ่านไป'], ['Warm, friendly and thoughtful, with a life that changes often.', 'อบอุ่น เข้ากับคนง่าย ใส่ใจคนอื่น ชีวิตเปลี่ยนบ่อย']),
  d('Aq’ab’al', 'Ak’b’al', 'อักอาบัล', ['darkness, and the first light of dawn', 'ความมืดและแสงแรกของเช้า'], ['A day when people ask for light, and for what is in the heart.', 'วันที่ผู้คนขอแสงสว่าง และขอเรื่องที่อยู่ในใจ'], ['Brave, humble and serious. A “no” doesn’t knock them down.', 'กล้า ถ่อมตัว จริงจัง ถูกปฏิเสธก็ไม่ท้อ']),
  d('K’at', 'K’an', 'กัต', ['a net, for fish or for storing maize', 'ตาข่าย ใช้จับปลาหรือเก็บข้าวโพด'], ['A day of fire, when people ask for a child.', 'วันของไฟ เป็นวันที่ผู้คนขอลูก'], ['Kind, and good at setting out rules and putting them to use.', 'ใจดี วางหลักเกณฑ์เก่ง และเอาไปใช้ได้จริง']),
  d('Kan', 'Chikchan', 'กัน', ['the feathered serpent', 'งูมีขนนก'], ['A day of justice, truth and peace, when people ask for strength and for work.', 'วันของความยุติธรรม ความจริง และความสงบ ผู้คนขอความเข้มแข็งและขอเรื่องงาน'], ['Strong, skilful, wise and sincere.', 'เข้มแข็ง มีฝีมือ ฉลาด และจริงใจ']),
  d('Kame', 'Kimi', 'คาเม', ['endings and the ancestors', 'การสิ้นสุดและบรรพบุรุษ'], ['A day that holds both good and bad, when people ask to be kept from bad choices.', 'วันที่มีทั้งเรื่องดีและเรื่องไม่ดี ผู้คนขอให้ไม่เลือกทางผิด'], ['Strong, and used to carrying a lot. Let others help.', 'เข้มแข็ง และมักแบกเรื่องไว้เยอะ ให้คนอื่นช่วยบ้าง']),
  d('Kej', 'Manik’', 'เกฆ', ['the deer', 'กวาง'], ['One of the four pillars of sky and earth, the strength that carries people’s destinies.', 'หนึ่งในสี่เสาที่ค้ำฟ้ากับดิน แบกชะตาของผู้คนไว้'], ['Stands up for others, and strong. A hot temper needs watching.', 'ชอบปกป้องคนอื่น เข้มแข็ง แต่ใจร้อนอยู่บ้าง']),
  d('Q’anil', 'Lamat', 'กานิล', ['the seed, and the colour yellow', 'เมล็ดพันธุ์และสีเหลือง'], ['A day of people, animals and plants, and of the four seasons.', 'วันของคน สัตว์ พืช และสี่ฤดู'], ['Does best with people who encourage them.', 'ไปได้ดีเมื่อมีคนคอยให้กำลังใจ']),
  d('Toj', 'Muluk', 'โตฆ', ['an offering, and paying what is owed', 'ของถวายและการใช้หนี้'], ['A day of fire, when people ask for strength and for hidden things to come to light.', 'วันของไฟ ผู้คนขอแรงใจ และขอให้เรื่องที่ซ่อนอยู่เปิดเผย'], ['A peacemaker who learns alone, with moods and fortunes that go up and down.', 'ช่วยให้คนคืนดีกัน เรียนรู้เองได้ อารมณ์และดวงขึ้นๆ ลงๆ']),
  d('Tz’i’', 'Ok', 'ซี', ['the dog', 'สุนัข'], ['A day of justice, when people ask for gossip and bad habits to stay away.', 'วันของความยุติธรรม ผู้คนขอให้คำนินทาและนิสัยไม่ดีอยู่ห่างๆ'], ['Clever. Jealousy is the thing to watch.', 'ฉลาด แต่อาจขี้หวงบ้าง']),
  d('B’atz’', 'Chuwen', 'บัตซ์', ['the thread, of time and of life', 'เส้นด้ายของเวลาและชีวิต'], ['The day new rounds begin and new daykeepers are presented. It ties people to those before them.', 'วันเริ่มรอบใหม่และวันแนะนำผู้ดูแลปฏิทินคนใหม่ เชื่อมคนรุ่นนี้กับคนรุ่นก่อน'], ['Respected and sociable, a teacher, with luck in business and marriage.', 'มีคนนับถือ เข้าสังคมเก่ง เป็นครูได้ดี มีโชคเรื่องค้าขายและชีวิตคู่']),
  d('E', 'Eb’', 'เอ', ['the road', 'ถนน'], ['A day to wish someone well, and for a first proposal of marriage. The ancestors are listening.', 'วันอวยพรให้คนอื่น และวันเริ่มไปสู่ขอ เชื่อกันว่าบรรพบุรุษกำลังฟังอยู่'], ['Sociable and generous, and likes to travel.', 'เข้ากับคนง่าย ใจกว้าง ชอบเดินทาง']),
  d('Aj', 'B’en', 'อัฆ', ['the cane field and the young maize', 'ไร่อ้อยและข้าวโพดอ่อน'], ['A day of triumph, and of the staff that stands for good qualities.', 'วันแห่งชัยชนะ และวันของไม้เท้าที่แทนความดี'], ['Lucky, calm and clever, though moods can change.', 'โชคดี ใจเย็น ฉลาด อารมณ์เปลี่ยนบ้างเป็นบางครั้ง']),
  d('I’x', 'Ix', 'อีช', ['the jaguar', 'เสือจากัวร์'], ['The day of the earth and the altar, of life and wisdom, and of animals kept at home.', 'วันของแผ่นดินและแท่นบูชา ของชีวิตและปัญญา และของสัตว์เลี้ยง'], ['Strong and full of life.', 'เข้มแข็งและกระฉับกระเฉง']),
  d('Tz’ikin', 'Men', 'ซีกิน', ['the bird', 'นก'], ['A day for money, business and traders, and for all there is in the sky.', 'วันของเงิน การค้า และพ่อค้าแม่ค้า และของทุกอย่างบนท้องฟ้า'], ['Kind, friendly and quick to love.', 'ใจดี เป็นมิตร ตกหลุมรักง่าย']),
  d('Ajmaq', 'K’ib’', 'อัฆมัก', ['the will', 'ความตั้งใจ'], ['A day to give thanks for being well, and to stop mistakes before they happen.', 'วันขอบคุณที่ยังสบายดี และวันกันไม่ให้พลาด'], ['Brave. The temper needs watching.', 'กล้าหาญ แต่ให้ระวังเรื่องใจร้อน']),
  d('No’j', 'Kab’an', 'โนฆ', ['wisdom and thought', 'ปัญญาและความคิด'], ['A day when people put ideas together, take advice, and ask for good plans.', 'วันที่ผู้คนรวมความคิด ขอคำแนะนำ และขอให้คิดแผนดีๆ ได้'], ['Good and careful, suited to trade or healing.', 'เป็นคนดี รอบคอบ เหมาะกับค้าขายหรืองานรักษาคน']),
  d('Tijax', 'Etz’nab’', 'ติฆัช', ['the obsidian blade', 'มีดหินภูเขาไฟ'], ['A day when people ask for protection from wrongdoing, for themselves and for everyone.', 'วันที่ผู้คนขอให้พ้นจากเรื่องไม่ถูกต้อง ทั้งของตัวเองและของทุกคน'], ['Good, brave and a healer. Keep out of gossip and quarrels.', 'เป็นคนดี กล้า และช่วยรักษาคน อย่าไปยุ่งกับเรื่องนินทาหรือทะเลาะกัน']),
  d('Kawoq', 'Kawak', 'กาโวก', ['thunder, and woman', 'ฟ้าร้องและผู้หญิง'], ['A day when people ask for a project to succeed and for the land to do well.', 'วันที่ผู้คนขอให้งานสำเร็จ และขอให้แผ่นดินอุดมสมบูรณ์'], ['A good judge, and good at seeing what is coming.', 'ตัดสินเรื่องต่างๆ ได้ดี และมองออกว่าอะไรจะเกิด']),
  d('Ajpu', 'Ajaw', 'อัฆปู', ['the sun, and the hunter', 'พระอาทิตย์และนักล่า'], ['The day of the Sun, of life, plants and animals, and of ideas that come from the community.', 'วันของพระอาทิตย์ ของชีวิต พืช และสัตว์ และของความคิดจากคนในชุมชน'], ['Good, gifted and gentle, with a temper and sound judgement.', 'เป็นคนดี เก่ง อ่อนโยน มีเหตุผล เวลาโกรธให้พักก่อนค่อยพูด']),
]

/** The daykeepers' own text comes first. Tedlock's book is linked at its publisher: the scan online may not be authorised. */
export const TZOLKIN_SOURCES: readonly Source[] = [
  { title: 'The Meaning of the Days in the Maya Sacred Calendar (PDF, English)', by: 'Komon Tohil, daykeepers of Zunil, Guatemala; published with their permission by the Smithsonian National Museum of the American Indian', url: 'https://maya.nmai.si.edu/sites/default/files/resources/The%20Meaning%20of%20the%20Days%20in%20the%20Maya%20Sacred%20Calendar.pdf' },
  { title: 'El significado de los días en el calendario sagrado maya (PDF, Spanish)', by: 'Komon Tohil', url: 'https://maya.nmai.si.edu/sites/default/files/resources/Significado%20de%20los%20dias%20del%20calendario%20sagrado%20maya.pdf' },
  { title: 'Time, History and Ritual in a K’iche’ Community', by: 'Paul van den Akker, Leiden University, with don José A. Xeloj and don Rigoberto Itzep Chanchavac (Momostenango), don Miguel Chan (Chichicastenango) and don Roberto Poz Pérez (Zunil)', year: 2018, url: 'https://hdl.handle.net/1887/61632' },
  { title: 'Time and the Highland Maya', by: 'Barbara Tedlock, University of New Mexico Press', url: 'https://www.unmpress.com/9780826313584/time-and-the-highland-maya/' },
  { title: 'El ciclo ritual del día 8 B’atz’ y la renovación del mundo (PDF)', by: 'Canek Estrada Peña', year: 2013, url: 'https://www.mesoweb.com/Simposio/pdf/26/Estrada.2013.pdf' },
  { title: 'Calendario maya', by: 'Academy of Mayan Languages of Guatemala', url: 'https://almg.org.gt/calendario/' },
  { title: 'Armonización de los calendarios mayas (PDF)', by: 'Alejandro Garay and Igor Xoyon, Ministry of Culture and Sports, Guatemala', year: 2016, url: 'https://mcd.gob.gt/wp-content/uploads/2017/02/Armonizacion-Maya.pdf' },
  { title: 'Pueblos originarios celebran el Waqxaqib’ B’atz, el Año Nuevo maya', by: 'Agencia Guatemalteca de Noticias', year: 2025, url: 'https://agn.gt/pueblos-originarios-celebran-el-waqxaqib-batz-el-ano-nuevo-maya/' },
]
