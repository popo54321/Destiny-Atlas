// Home customs of Europe, people by people (J103, docs/world-2026/sections/home-compass.md). Each source
// was opened and read on 22 December 2026. Ways of doing it in a flat, and safety lines, are ours. The
// Basque sun flower is a charm (charms/world/europe.ts).
import { b } from '../sources.ts'
import type { WorldHouse } from '../world.ts'

export default {
  tips: [
    {
      id: 'bread-salt',
      names: { en: 'Bread and salt for a new home', th: 'ขนมปังกับเกลือสำหรับบ้านใหม่' },
      tradition: 'german',
      topic: 'moving',
      terms: 'Brot und Salz',
      summary: b('Bring bread and salt to someone who has just moved, so the home never goes hungry.', 'ถือขนมปังกับเกลือไปฝากคนที่เพิ่งย้ายบ้าน ขอให้บ้านนั้นมีกินไม่ขาด'),
      belief: b('Bread fills you and salt makes food keep, so people once trusted them to keep bad things out as well. Germans still give them to anyone who moves in. Finns, Estonians, Latvians and Lithuanians do it too, with dark rye bread.', 'ขนมปังทำให้อิ่ม เกลือทำให้อาหารเก็บได้นาน คนสมัยก่อนจึงเชื่อว่าสองอย่างนี้กันสิ่งไม่ดีได้ด้วย คนเยอรมันยังให้คนที่ย้ายเข้าบ้านใหม่อยู่ คนฟินแลนด์ เอสโตเนีย ลัตเวีย และลิทัวเนียก็ทำ แต่ใช้ขนมปังไรย์สีเข้ม'),
      doThis: [b('Take a loaf and a small jar of salt to a friend’s new place.', 'ถือขนมปังกับเกลือกระปุกเล็กไปบ้านใหม่ของเพื่อน'), b('Moving yourself? Carry them in before the boxes and share the bread on the first night.', 'ถ้าย้ายเอง ถือเข้าไปก่อนขนกล่อง แล้วกินขนมปังด้วยกันคืนแรก')],
      avoid: [],
      goodDay: 'housewarming',
      sources: [
        { title: 'Salz: Bräuche und Sagen', by: 'Planet Wissen, WDR', year: 2020, url: 'https://www.planet-wissen.de/gesellschaft/lebensmittel/salz/pwiebraeucheundsagen100.html' },
        { title: 'Bread and salt', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Bread_and_salt' },
      ],
    },
    {
      id: 'latvian-threshold',
      names: { en: 'Good luck lives under the threshold', th: 'โชคดีอยู่ใต้ธรณีประตู' },
      tradition: 'latvian',
      topic: 'door',
      terms: 'slieksnis · Laima',
      summary: b('Laima, goddess of luck, lives under the threshold. So don’t sweep dirt over it, and don’t shake hands across it.', 'ไลมา เทพีแห่งโชค อยู่ใต้ธรณีประตู จึงไม่กวาดขยะข้าม และไม่จับมือกันข้ามธรณีประตู'),
      belief: b(
        'Dirt swept over the threshold goes in her eyes. Something handed across it gives the home’s blessing away. Latvians still don’t shake hands there, though the reason they give now is that it starts a quarrel. A new bride goes into every room and over every threshold to make the home hers.',
        'ถ้ากวาดขยะข้ามธรณีประตู ฝุ่นจะเข้าตาท่าน ถ้าส่งของข้าม ก็เท่ากับยกสิริมงคลของบ้านให้คนอื่น คนลัตเวียทุกวันนี้ยังไม่จับมือกันตรงนั้น แต่บอกว่ากลัวทะเลาะกัน ส่วนเจ้าสาวใหม่จะเดินเข้าทุกห้องและข้ามธรณีประตูให้ครบ บ้านจะได้เป็นบ้านของเธอ',
      ),
      doThis: [b('Step inside before you greet someone or take a parcel.', 'เดินเข้ามาก่อน แล้วค่อยทักทายหรือรับของ'), b('Sweep inwards at the door and use a dustpan.', 'กวาดเข้าหาตัวแล้วตักขยะไปทิ้ง'), b('On your first day in a new home, go into every room, right foot first.', 'วันแรกที่ย้ายเข้า เดินให้ครบทุกห้อง ก้าวเท้าขวาก่อน')],
      avoid: [b('Sitting on the threshold.', 'นั่งบนธรณีประตู')],
      sources: [{ title: 'The Semantics of Threshold in Latvian Traditions', by: 'Edita Olupe, Folk Belief Today, Tartu', year: 1995, url: 'https://www.folklore.ee/rl/pubte/ee/usund/fbt/olupe.pdf' }],
    },
    {
      id: 'gabija',
      names: { en: 'Tuck the fire in at night', th: 'ห่มไฟให้หลับตอนกลางคืน' },
      tradition: 'lithuanian',
      topic: 'kitchen',
      terms: 'Gabija',
      summary: b('Lithuanian women covered the embers with ash every night, so that Gabija, the hearth fire, would sleep at home.', 'ผู้หญิงลิทัวเนียเอาขี้เถ้ากลบถ่านทุกคืน ให้กาบิยา ไฟประจำบ้าน หลับอยู่กับบ้าน'),
      belief: b(
        'Gabija guards the home and family. Her name comes from a word for covering. People fed her bread and salt, and some left clean water beside the hearth for her to wash in. Left uncovered, she might “go for a walk”, and then the house burns. In parts of the country people still say good night to her.',
        'กาบิยาคอยดูแลบ้านและครอบครัว ชื่อมาจากคำที่แปลว่าห่ม คนให้ขนมปังกับเกลือ บางบ้านวางน้ำสะอาดข้างเตาให้ล้างตัว ถ้าไม่กลบถ่าน กาบิยาอาจ "ออกไปเดินเที่ยว" แล้วไฟก็ไหม้บ้าน บางท้องถิ่นยังกล่าวราตรีสวัสดิ์กับไฟอยู่',
      ),
      doThis: [b('Last thing at night, wipe the hob, check that the gas is off and say good night to the kitchen.', 'ก่อนนอนเช็ดเตาให้สะอาด ดูว่าปิดแก๊สแล้ว แล้วบอกราตรีสวัสดิ์ห้องครัว')],
      avoid: [b('Leaving a flame or a candle burning while you sleep.', 'จุดไฟหรือเทียนทิ้งไว้ตอนนอน')],
      sources: [
        { title: 'Lietuvių dievai ir deivės', by: 'Etninė kultūra, Lithuanian schools site', url: 'https://namai.etnine.emokykla.lt/1.php?id=3&level=0' },
        { title: 'Gabija', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Gabija' },
      ],
    },
    {
      id: 'domovoy',
      names: { en: 'Invite the house spirit along', th: 'เชิญผู้ดูแลบ้านย้ายไปด้วย' },
      tradition: 'russian',
      topic: 'moving',
      terms: 'домовой',
      summary: b('The domovoy looks after a Russian home. When people moved, they invited him along with a slice of bread.', 'โดโมวอยคือผู้ดูแลบ้านของชาวรัสเซีย เวลาย้ายบ้าน คนสมัยก่อนเชิญไปด้วยขนมปังแผ่นแรก'),
      belief: b(
        'The first slice cut at the first supper in the new house was his. He is said to live by the threshold, so Russians don’t shake hands or kiss across a doorway. Before a long journey everyone sits down together for a moment in silence.',
        'ขนมปังแผ่นแรกของมื้อเย็นแรกในบ้านใหม่เป็นของเขา เล่ากันว่าเขาอยู่ตรงธรณีประตู คนรัสเซียจึงไม่จับมือหรือหอมแก้มกันข้ามประตู และก่อนเดินทางไกล ทุกคนจะนั่งเงียบๆ ด้วยกันสักพัก',
      ),
      doThis: [b('Ask a Russian guest in before you shake hands.', 'ถ้ามีแขกชาวรัสเซีย ชวนเข้าบ้านก่อนแล้วค่อยจับมือ'), b('Sit quietly for a minute before a long trip. You may remember what you forgot.', 'ก่อนเดินทางไกลลองนั่งเงียบๆ สักนาที เผื่อนึกได้ว่าลืมอะไร')],
      avoid: [],
      sources: [
        { title: 'Domovoy (citing Jan Máchal, 1918)', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Domovoy' },
        { title: '11 Russian superstitions', by: 'The Moscow Times', year: 2015, url: 'https://www.themoscowtimes.com/2015/06/09/11-russian-superstitions-because-we-were-scared-to-do-13-a47241' },
      ],
    },
    {
      id: 'vardtrad',
      names: { en: 'A tree to look after', th: 'ต้นไม้ประจำบ้านแบบสวีเดน' },
      tradition: 'swedish',
      topic: 'trees',
      terms: 'vårdträd',
      summary: b('Swedish farms had one tree in the yard that stood for the luck of the home. Everyone looked after it.', 'ฟาร์มในสวีเดนมีต้นไม้ประจำลานบ้าน 1 ต้นที่แทนโชคของบ้าน ทุกคนช่วยกันดูแล'),
      belief: b('How well the tree grew showed how well the farm was doing, and people in the south of Sweden told this into the 1900s. Hurting it or cutting it down would drive the luck away.', 'ต้นไม้โตดีแค่ไหน บ้านก็อยู่ดีแค่นั้น คนทางใต้ของสวีเดนยังเล่าเรื่องนี้กันมาจนราว 100 ปีก่อน ใครทำร้ายหรือตัดต้นไม้นี้ โชคจะหายไป'),
      doThis: [b('In a flat, choose one pot plant as the home’s plant and give it a fixed day for water.', 'ถ้าอยู่คอนโด เลือกต้นไม้กระถาง 1 ต้นเป็นต้นประจำบ้าน แล้วกำหนดวันรดน้ำ')],
      avoid: [b('Breaking branches off for no reason.', 'หักกิ่งโดยไม่จำเป็น')],
      sources: [{ title: 'Praktiker kring vårdträd', by: 'Student thesis, Lund University, from the folklife archives', url: 'https://lup.lub.lu.se/student-papers/record/9223830/file/9223831.pdf' }],
    },
    {
      id: 'pomegranate-door',
      names: { en: 'A pomegranate at the door for New Year', th: 'ทุบทับทิมหน้าประตูรับปีใหม่' },
      tradition: 'greek',
      topic: 'door',
      terms: 'ρόδι · ποδαρικό',
      summary: b('At New Year a Greek family breaks a pomegranate at the front door. The more seeds scatter, the better the year.', 'ปีใหม่ ครอบครัวกรีกทุบทับทิมที่หน้าประตู เมล็ดกระจายมากเท่าไร ปีนั้นยิ่งดีเท่านั้น'),
      belief: b('The many seeds stand for plenty. The first person through the door brings the year’s luck, so families choose who that will be.', 'เมล็ดที่มีมากหมายถึงความอุดมสมบูรณ์ คนแรกที่ก้าวเข้าบ้านในปีใหม่พาโชคของทั้งปีเข้ามา ครอบครัวจึงเลือกกันไว้ก่อนว่าจะให้ใครเข้า'),
      doThis: [b('Put the pomegranate in a clean bag, break it on the doorstep and share the seeds.', 'ใส่ทับทิมในถุงสะอาด ทุบตรงหน้าประตู แล้วแบ่งเมล็ดกันกิน'), b('Send the kindest person you know in first.', 'ให้คนใจดีที่สุดเดินเข้าบ้านเป็นคนแรก')],
      avoid: [b('Leaving juice on a shared corridor. It stains and it’s slippery.', 'ทิ้งน้ำทับทิมไว้บนทางเดินส่วนกลาง เปื้อนและลื่น')],
      sources: [
        { title: 'Why Greek people smash a pomegranate every New Year’s', by: 'The Greek Herald', year: 2022, url: 'https://greekherald.com.au/culture/why-greek-people-smash-a-pomegranate-every-new-years' },
        { title: 'First-foot', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/First-foot' },
      ],
    },
  ],
} satisfies Partial<WorldHouse>
