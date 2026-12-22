// Mongolia and Tibet (J102). Evidence: docs/world-2026/sections/places.md, and the pages below, opened on
// 22 December 2026. Where women may not go is told as a plain fact, never explained or judged. Offerings of
// alcohol are named only where the custom can't be told without them.
import { b } from '../sources.ts'
import type { WorldPlaces } from '../world.ts'

const mn = (text: string) => [{ lang: b('Mongolian', 'มองโกเลีย'), text }]
const WARM = b('Dress warmly and modestly. It is open country, with wind and no shade.', 'แต่งตัวมิดชิดและอุ่นพอ เพราะเป็นที่โล่ง ลมแรง ไม่มีร่ม')

export default {
  places: [
    {
      id: 'eej-khad',
      names: { en: 'Eej Khad, the Mother Rock', th: 'หินแม่ (เอจคาด) มองโกเลีย', local: mn('Ээж хад') },
      kind: 'sacred-nature',
      country: 'mongolia',
      origins: ['mongolian'],
      region: b('Sergelen, Töv Province, south of Zuunmod', 'แซร์เกเลน จังหวัดเทิฟ ทางใต้ของซุนมอด'),
      deity: b('A rock that Mongolians call Mother, and come to for comfort and advice', 'หินที่คนมองโกเลียเรียกว่าแม่ มาหาเพื่อให้สบายใจและขอคำแนะนำ'),
      askFor: ['anything'],
      why: b('Pilgrims ask the rock for three wishes. They walk round it three times, and the custom is to come on three separate visits.', 'คนที่มาขอพรจากหินได้สามข้อ ให้เดินวนรอบหินสามรอบ และตามธรรมเนียมจะมาให้ครบ 3 ครั้ง'),
      howToPray: [b('Walk round the rock three times.', 'เดินวนรอบหิน 3 รอบ'), b('Tell it your three wishes, as you would tell your mother.', 'บอกคำขอ 3 ข้อ เหมือนเล่าให้แม่ฟัง')],
      offerings: [b('A blue silk scarf (khadag) or milk.', 'ผ้าไหมสีฟ้า (คาดัก) หรือนม')],
      etiquette: [WARM],
      dont: [b('Don’t drop anything: the ground round the rock is sacred.', 'อย่าทิ้งอะไรลงพื้น เพราะดินรอบหินเป็นที่ศักดิ์สิทธิ์'), b('Don’t take stones or soil home.', 'อย่าเก็บหินหรือดินกลับบ้าน')],
      getThere: b('About 15 km south of Zuunmod, the nearest town. Go by day with a driver who knows the way.', 'อยู่ทางใต้ของซุนมอดซึ่งเป็นเมืองที่ใกล้ที่สุดราว 15 กม. ไปตอนกลางวันกับคนขับที่รู้ทาง'),
      thanks: [b('Come back until you have made three visits.', 'กลับมาให้ครบ 3 ครั้ง')],
      sources: [{ title: 'Eej Khad (Mother Rock)', by: 'Legend Tour', url: 'https://legendtour.mn/mongolia/regions/eej_khad.shtml' }],
    },
    {
      id: 'khan-bayanzurkh',
      names: { en: 'Khan Bayanzürkh, the wishing mountain', th: 'ภูเขาขอพรข่านบายันซูร์ค มองโกเลีย', local: mn('Хан Баянзүрх') },
      search: ['wishing black mountain', 'khamar monastery', 'khamariin khiid', 'ภูเขาขอพร', 'วัดคามาร์'],
      kind: 'sacred-nature',
      country: 'mongolia',
      origins: ['mongolian'],
      region: b('Near Sainshand, Dornogovi, in the Gobi', 'ใกล้เมืองไซน์ชานด์ จังหวัดดอร์โนโกวี ในทะเลทรายโกบี'),
      deity: b('The mountain itself. A Buddhist teacher of the Gobi is said to have made it his home after he died.', 'ตัวภูเขาเอง เล่ากันว่าอาจารย์ทางพุทธของโกบีรูปหนึ่งมาสถิตที่นี่หลังมรณภาพ'),
      askFor: ['anything'],
      why: b('People from the Gobi call it the Wishing Black Mountain. They believe it grants what you whisper to it.', 'คนโกบีเรียกที่นี่ว่าภูเขาดำขอพร เชื่อกันว่ากระซิบขออะไรไว้ภูเขาจะให้'),
      howToPray: [
        b('Men climb to the cairn at the top and whisper a wish there. Women, children and anyone who can’t climb make theirs at the small temple lower down.', 'ผู้ชายขึ้นไปกระซิบคำขอที่กองหินบนยอด ผู้หญิง เด็ก และคนที่ขึ้นไม่ไหว ขอที่วิหารเล็กด้านล่าง'),
        b('People also write a wish on paper and burn it, at the place set aside for that.', 'อีกวิธีคือเขียนคำขอลงกระดาษแล้วเผา ตรงจุดที่จัดไว้ให้'),
      ],
      offerings: [b('Paper and a pen.', 'กระดาษและปากกา')],
      etiquette: [WARM],
      dont: [b('Women don’t go up to the top. Everyone can go as far as the temple.', 'ผู้หญิงไม่ขึ้นไปถึงยอด แต่ทุกคนไปถึงวิหารได้'), b('Don’t light a fire anywhere else.', 'อย่าจุดไฟนอกจุดที่จัดไว้')],
      getThere: b('Train or road to Sainshand, then about 21 km south with a driver. Khamar Monastery is about 17 km further on.', 'นั่งรถไฟหรือรถไปไซน์ชานด์ แล้วจ้างรถต่อไปทางใต้ราว 21 กม. วัดคามาร์อยู่เลยไปอีกราว 17 กม.'),
      sources: [
        { title: 'Khan Bayanzurkh Khairkhan mountain in Dornogobi', by: 'Escape to Mongolia', url: 'https://www.escapetomongolia.com/blog/khan-bayanzurkh-khairkhan-mountain-in-dornogobi' },
        { title: 'Khamar Monastery and Khusliin Khar Mountain', by: 'Buman Tour', url: 'https://bumantourmongolia.com/?p=7559' },
      ],
    },
    {
      id: 'drapchi-lhasa',
      names: { en: 'Drapchi Temple (Zhaji Temple)', th: 'วัดดรับชี (จ๋าจี) ลาซา', local: [{ lang: b('Chinese', 'จีน'), text: '扎基寺' }] },
      search: ['trapchi', 'zaki temple', 'zhaji', 'drapchi lhamo', 'วัดจ๋าจี', 'วัดจาจี', 'ดรับชี ลาโม'],
      kind: 'buddhist-temple',
      country: 'china',
      origins: ['tibetan'],
      region: b('Lhasa, Tibet', 'ลาซา ทิเบต'),
      deity: b('Drapchi Lhamo, a guardian goddess of Lhasa with a dark face and wide-open eyes', 'ดรับชี ลาโม เทพีผู้คุ้มครองลาซา พักตร์สีเข้ม พระเนตรเบิกกว้าง'),
      askFor: ['money', 'safety'],
      why: b(
        'Traders found that prayers for business came true here, and the small temple became known as Lhasa’s temple of wealth. Tibetans leaving the city for trade or study also ask her to keep them safe.',
        'พ่อค้ามาขอเรื่องค้าขายแล้วได้ตามที่ขอ วัดเล็กๆ นี้เลยขึ้นชื่อเรื่องขอเงินขอทองที่สุดในลาซา คนทิเบตที่จะออกไปค้าขายหรือไปเรียนต่างเมืองก็มาขอให้เดินทางปลอดภัย',
      ),
      howToPray: [
        b('Burn the juniper or herbs you bought in the big burner outside.', 'เผากิ่งไม้หอมที่ซื้อมาในเตาใหญ่ด้านนอก'),
        b('Queue for the main hall, hand your bottle to the monk in front of the goddess, and lay the white scarf before her.', 'ต่อแถวเข้าวิหารหลัก ส่งขวดเหล้าให้พระที่อยู่หน้าองค์เทพี แล้ววางผ้าขาวถวาย'),
        b('Make your wish, then go on round the hall clockwise with everyone else.', 'ขอพร แล้วเดินต่อไปตามเข็มนาฬิกาพร้อมคนอื่น'),
      ],
      offerings: [b('A white scarf (khata), a small bottle of clear spirit and a bundle of juniper or herbs. The stalls by the gate sell all of them.', 'ผ้าขาว (คาตะ) เหล้าขาวขวดเล็ก และกิ่งไม้หอม ร้านหน้าวัดมีขายครบ')],
      etiquette: [b('Cover your shoulders and knees, and take off your hat in the hall.', 'แต่งกายปิดไหล่และเข่า ถอดหมวกในวิหาร'), b('This is a working temple. Let people who are praying go first.', 'มีคนมาไหว้จริงทุกวัน ให้คนที่กำลังไหว้ไปก่อน')],
      dont: [b('Don’t take photos in the hall unless a monk says you may.', 'อย่าถ่ายรูปในวิหาร ถ้าพระยังไม่อนุญาต')],
      hours: b('8:30–16:00, by one guide. The mornings are busiest.', '08:30–16:00 น. ตามที่เว็บท่องเที่ยวแห่งหนึ่งบอก ตอนเช้าคนเยอะที่สุด'),
      fee: b('Free.', 'ไม่เสียค่าเข้า'),
      visitNote: b('Foreign visitors to Tibet need a permit and a guide, booked before the trip.', 'คนต่างชาติจะไปทิเบตต้องมีใบอนุญาตและไกด์ ต้องจองไว้ก่อนเดินทาง'),
      sources: [
        { title: 'Trapchi Monastery', by: 'Tibetan Trekking', url: 'https://tibetantrekking.com/gelug-pa-monasteries/trapchi-monastery/' },
        { title: 'Zaki Temple (Zhaji Temple)', by: 'TravelChinaGuide', url: 'https://www.travelchinaguide.com/attraction/tibet/lhasa/zaki-temple.htm' },
        { title: 'Tibet travel permit', by: 'Tibet Travel', url: 'https://www.tibettravel.org/tibet-travel-permit.html' },
      ],
    },
  ],
} satisfies Partial<WorldPlaces>
