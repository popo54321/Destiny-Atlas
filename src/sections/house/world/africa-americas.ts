// Home customs of Madagascar, the Igbo, Ethiopia, Mexico, the Gullah Geechee, the Pennsylvania Dutch and
// Hawaiʻi (J103, docs/world-2026/sections/home-compass.md and gaps/charms-signs-dreams.md, section 7). Each
// source was opened and read on 22 December 2026. Ways of doing it in a flat, and safety lines, are ours.
// The clay bulls of Peru are a charm (charms/world/americas.ts).
import { b } from '../sources.ts'
import type { WorldHouse } from '../world.ts'

export default {
  tips: [
    {
      id: 'merina-corner',
      names: { en: 'The honoured north-east corner', th: 'มุมตะวันออกเฉียงเหนือที่คนให้เกียรติ' },
      tradition: 'merina',
      topic: 'facing',
      terms: 'zoro firarazana · vintana',
      summary: b('In an old house of highland Madagascar, the north-east corner belongs to the ancestors and the grandparents.', 'ในบ้านแบบเก่าบนที่ราบสูงมาดากัสการ์ มุมตะวันออกเฉียงเหนือเป็นที่ของบรรพบุรุษและปู่ย่าตายาย'),
      belief: b(
        'Each month and birth sign has its place round the walls, and the first of them sits in the north-east. In 1838 William Ellis wrote that every Merina house stood north to south, with its door in the south-west and a window in the north-west.',
        'เดือนและราศีวันเกิดแต่ละอันมีที่ของมันรอบผนังบ้าน อันแรกอยู่ที่มุมตะวันออกเฉียงเหนือ เมื่อ ค.ศ. 1838 วิลเลียม เอลลิส บันทึกว่าบ้านชาวเมรีนาทุกหลังวางแนวเหนือใต้ ประตูอยู่ทางตะวันตกเฉียงใต้ หน้าต่างอยู่ทางตะวันตกเฉียงเหนือ',
      ),
      doThis: [b('At home, keep the north-east corner tidy and put a family photo there.', 'ที่บ้าน เก็บมุมตะวันออกเฉียงเหนือให้เรียบร้อย แล้ววางรูปครอบครัวไว้ตรงนั้น')],
      avoid: [b('Copying a rite. That is for Malagasy families.', 'ทำพิธีเลียนแบบ เรื่องนั้นเป็นของครอบครัวชาวมาดากัสการ์')],
      sources: [
        { title: 'Traditional Malagasy Houses: Symbols of a People’s Identity', by: 'Madagascar Travel', url: 'https://www.madagascartravel.com/les-maisons-traditionnelles-malgaches-symboles-identitaire-du-peuple' },
        { title: 'History of Madagascar, vol. 1, p. 111', by: 'William Ellis', year: 1838, url: 'https://archive.org/details/b29350943_0001' },
      ],
    },
    {
      id: 'kola-welcome',
      names: { en: 'Kola before anything else', th: 'ลูกโคล่าต้อนรับแขก' },
      tradition: 'igbo',
      topic: 'guests',
      terms: 'ọjị',
      summary: b('An Igbo host in Nigeria offers kola nut before anything else, even water. It stands for life and peace.', 'เจ้าบ้านชาวอิกโบในไนจีเรียยื่นลูกโคล่าให้แขกก่อนอย่างอื่น ก่อนน้ำด้วยซ้ำ แทนชีวิตและความสงบสุข'),
      belief: b('The plate goes round so that every guest sees it. The oldest person holds up a nut and says good wishes, often in a proverb, and then it is broken and shared.', 'เจ้าบ้านส่งจานให้แขกดูทุกคน ผู้อาวุโสที่สุดถือลูกโคล่าแล้วกล่าวคำอวยพร มักเป็นสุภาษิต จากนั้นหักแบ่งกันกิน'),
      doThis: [b('Keep one small thing ready to share with whoever comes to your door.', 'เตรียมของกินเล็กๆ ไว้แบ่งทุกคนที่มาถึงบ้าน'), b('If kola is offered to you, use your right hand and wait for the eldest to speak.', 'ถ้ามีคนยื่นลูกโคล่าให้ ใช้มือขวา แล้วรอผู้อาวุโสกล่าวก่อน')],
      avoid: [],
      sources: [
        { title: 'Why kolanuts are not grown in Igboland but cherished by Igbos', by: 'BusinessDay, Nigeria', year: 2024, url: 'https://businessday.ng/bd-weekender/article/why-kolanuts-are-not-grown-in-igboland-but-cherished-by-igbos/' },
        { title: 'Kola Nut', by: 'IgboGuide', url: 'https://igboguide.org/HT-chapter8.htm' },
      ],
    },
    {
      id: 'three-coffees',
      names: { en: 'Stay for the third cup', th: 'อยู่ให้ถึงกาแฟแก้วที่สาม' },
      tradition: 'ethiopian',
      topic: 'guests',
      terms: 'አቦል · ቶና · በረካ',
      summary: b('In Ethiopia and Eritrea coffee comes in three rounds, and the third cup carries good wishes.', 'ที่เอธิโอเปียและเอริเทรีย เจ้าบ้านรินกาแฟ 3 รอบ แก้วที่สามเป็นแก้วของคำอวยพร'),
      belief: b('Fresh grass is spread on the floor, sometimes with small yellow flowers. The beans are roasted and ground in front of the guests. Each round is lighter than the last, and people stay for all three if they can.', 'ปูหญ้าสดบนพื้น บางครั้งโรยดอกไม้สีเหลืองดอกเล็กๆ คั่วและบดกาแฟให้แขกเห็น แต่ละรอบอ่อนลงเรื่อยๆ ใครอยู่ได้ก็อยู่จนครบสามแก้ว'),
      doThis: [b('Ask the neighbours in for coffee and don’t hurry them.', 'ชวนเพื่อนบ้านมาดื่มกาแฟ แล้วนั่งคุยกันไม่ต้องรีบ')],
      avoid: [b('Burning charcoal in a flat. The fumes can kill.', 'จุดเตาถ่านในห้อง ควันเป็นอันตรายถึงชีวิต')],
      sources: [
        { title: 'Ethiopian Coffee Ceremony: Steps, Three Rounds and Meaning', by: 'Auroma', url: 'https://www.thisisauroma.com/journal/ethiopian-coffee-ceremony-explained' },
        { title: 'Coffee ceremony of Ethiopia and Eritrea', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Coffee_ceremony_of_Ethiopia_and_Eritrea' },
      ],
    },
    {
      id: 'old-broom',
      names: { en: 'Leave the old broom behind', th: 'ย้ายบ้านไม่เอาไม้กวาดเก่าไป' },
      tradition: 'pennsylvania-dutch',
      topic: 'moving',
      terms: 'Pennsylfaanisch Deitsch',
      summary: b('Don’t take the old broom when you move. Send a broom and a loaf of bread ahead, and nobody will be homesick.', 'ย้ายบ้านไม่เอาไม้กวาดเก่าไปด้วย ให้ส่งไม้กวาดกับขนมปังไปก่อน จะได้ไม่คิดถึงบ้านเดิม'),
      belief: b(
        'The Pennsylvania Dutch are descendants of German settlers in America. In 1915 Edwin Fogel printed their sayings: never take an old broom along, send sugar, salt and pepper ahead for luck, and leave something behind in the old house.',
        'ชาวเพนซิลเวเนียดัตช์คือลูกหลานของชาวเยอรมันที่ย้ายไปอยู่อเมริกา เมื่อ ค.ศ. 1915 เอ็ดวิน โฟเกล รวมคำสอนของพวกเขาไว้เป็นเล่ม เช่น อย่าเอาไม้กวาดเก่าไป ส่งน้ำตาล เกลือ และพริกไทยไปก่อนจะโชคดี และทิ้งของไว้ที่บ้านเก่าสักชิ้น',
      ),
      doThis: [b('Put a new broom, a loaf, sugar and salt in the new place first.', 'เอาไม้กวาดใหม่ ขนมปัง น้ำตาล และเกลือไปวางที่บ้านใหม่ก่อน'), b('Give the old broom away if it’s still good.', 'ไม้กวาดเก่าถ้ายังดีก็ให้คนอื่นใช้ต่อ')],
      avoid: [],
      sense: b('An old broom carries old dirt.', 'ไม้กวาดเก่าพาฝุ่นเก่าไปด้วย'),
      goodDay: 'housewarming',
      sources: [{ title: 'Beliefs and Superstitions of the Pennsylvania Germans, nos. 685 to 694', by: 'Edwin Miller Fogel', year: 1915, url: 'https://archive.org/details/cu31924029888660' }],
    },
    {
      id: 'aloe-ribbon',
      names: { en: 'Aloe by the door with a red ribbon', th: 'ว่านหางจระเข้ผูกริบบิ้นแดงข้างประตู' },
      tradition: 'mexican',
      topic: 'trees',
      terms: 'sábila',
      summary: b('A pot of aloe with a red ribbon by the door keeps envy out. Mexican shops do it as well as homes.', 'วางกระถางว่านหางจระเข้ผูกริบบิ้นแดงไว้ข้างประตู กันความอิจฉา ที่เม็กซิโกทำกันทั้งบ้านและร้านค้า'),
      belief: b('It is said to protect everyone who lives or works there from envious people and bad moods. An aloe given as a present brings a new business luck.', 'เชื่อกันว่าช่วยดูแลทุกคนที่อยู่หรือทำงานที่นั่นให้พ้นจากคนอิจฉาและอารมณ์ไม่ดี ถ้าให้เป็นของขวัญ กิจการใหม่จะโชคดี'),
      doThis: [b('Put it near a sunny window by the door and tie the ribbon loosely round the pot.', 'วางใกล้หน้าต่างที่มีแดดแถวประตู ผูกริบบิ้นรอบกระถางหลวมๆ'), b('Buy a plant from a nursery. Aloe vera is easy to grow.', 'ซื้อจากร้านต้นไม้ ว่านหางจระเข้เลี้ยงง่าย')],
      avoid: [b('Letting a cat or dog chew it.', 'ปล่อยให้แมวหรือหมากัดกิน')],
      sources: [{ title: 'Popular beliefs from Mexico: Sábila (in Spanish)', by: 'Gabriel Medrano de Luna, Centro Virtual Cervantes', url: 'https://cvc.cervantes.es/lengua/biblioteca_fraseologica/n3_sardelli/medrano_03.htm' }],
    },
    {
      id: 'haint-blue',
      names: { en: 'A sky-blue porch (Haint blue)', th: 'เพดานระเบียงสีฟ้าของชาวกัลลา' },
      tradition: 'gullah',
      topic: 'door',
      terms: 'haint blue',
      summary: b('Gullah Geechee families painted porches, doors and shutters pale blue, so that restless spirits would take it for sky or water.', 'ครอบครัวชาวกัลลากีชีทาระเบียง ประตู และบานหน้าต่างเป็นสีฟ้าอ่อน ให้วิญญาณเร่ร่อนนึกว่าเป็นท้องฟ้าหรือผืนน้ำ'),
      belief: b(
        'They are descendants of Africans enslaved on the coast of Georgia and South Carolina. The blue came from indigo, which their ancestors were forced to grow. Not everyone holds to it: Louise Miller Cohen, who founded a Gullah museum on Hilton Head Island, says that her family never spoke of it. Her museum is blue all the same.',
        'พวกเขาเป็นลูกหลานของคนแอฟริกันที่ตกเป็นทาสแถบชายฝั่งจอร์เจียและเซาท์แคโรไลนา สีฟ้านี้มาจากต้นครามที่บรรพบุรุษถูกบังคับให้ปลูก ไม่ใช่ทุกบ้านที่ถือเรื่องนี้ หลุยส์ มิลเลอร์ โคเฮน ผู้ก่อตั้งพิพิธภัณฑ์กัลลาบนเกาะฮิลตันเฮด บอกว่าที่บ้านไม่เคยพูดถึง แต่พิพิธภัณฑ์ของเธอก็ทาสีฟ้า',
      ),
      doThis: [b('In a flat, hang a pale blue cloth or stand a blue glass bottle by the balcony door. Blue bottles are part of the custom too.', 'ถ้าอยู่คอนโด แขวนผ้าสีฟ้าอ่อนหรือวางขวดแก้วสีฟ้าใกล้ประตูระเบียง ขวดสีฟ้าก็เป็นส่วนหนึ่งของธรรมเนียมนี้')],
      avoid: [b('Using the colour without saying whose it is.', 'ใช้สีนี้โดยไม่เล่าว่าเป็นของใคร')],
      sources: [
        { title: 'What the Color “Haint Blue” Means to the Descendants of Enslaved Africans', by: 'Atlas Obscura', year: 2020, url: 'https://www.atlasobscura.com/articles/what-haint-blue-means-to-descendants-enslaved-africans' },
        { title: 'Haint blue', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Haint_blue' },
      ],
    },
    {
      id: 'hawaii-house-site',
      names: { en: 'What a Hawaiian house diviner looked for', th: 'คนดูที่ปลูกบ้านของฮาวายดูอะไรบ้าง' },
      tradition: 'native-hawaiian',
      topic: 'plot',
      terms: 'S. N. Haleʻole, 1862',
      summary: b('A nice, level place that nobody had built on was best: a chief will enter that house.', 'ที่ราบสวยๆ ที่ยังไม่เคยมีใครปลูกบ้านดีที่สุด บ้านนั้นจะมีหัวหน้าเผ่ามาเยือน'),
      belief: b(
        'In 1862 the Hawaiian writer S. N. Haleʻole put down what a diviner told people who wanted to build. A door facing a cliff, a house on top of a mound, and a road running right past the door were poor spots. A house shut in between a stone wall and a hill could be put right by opening a door at the back.',
        'เมื่อ ค.ศ. 1862 เอส. เอ็น. ฮาเลโอเล นักเขียนชาวฮาวาย บันทึกสิ่งที่คนดูที่บอกคนจะปลูกบ้าน ประตูที่หันหาหน้าผา บ้านบนยอดเนิน และถนนที่ผ่านหน้าประตูเป็นที่ที่ไม่ค่อยดี บ้านที่ติดกำแพงหินด้านหน้าและมีเนินอยู่ข้างหลัง แก้ได้ด้วยการเปิดประตูหลังบ้าน',
      ),
      doThis: [b('Look for a place that is level, open and light.', 'เลือกที่ที่พื้นเรียบ โล่ง และสว่าง'), b('If a room feels shut in, find a second way for air to get through.', 'ถ้าห้องอับ หาทางให้ลมผ่านได้อีกทาง')],
      avoid: [b('Building on a burial ground or an old temple, out of respect.', 'ปลูกบ้านบนที่ฝังศพหรือวิหารเก่า เพื่อให้เกียรติ')],
      sources: [{ title: 'Fornander Collection of Hawaiian Antiquities: Divining a location for the house', by: 'S. N. Haleʻole, 1862', url: 'https://www.gutenberg.org/ebooks/74570' }],
    },
  ],
} satisfies Partial<WorldHouse>
