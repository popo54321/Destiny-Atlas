// Home customs of Bali, Java, Vietnam, the Philippines and Mongolia (J103,
// docs/world-2026/sections/home-compass.md). Each source was opened and read on 22 December 2026. Ways of
// doing it in a flat, and safety lines, are ours: they say "in a flat" or "at home".
import { b } from '../sources.ts'
import type { WorldHouse } from '../world.ts'

const NOW_BALI = { title: 'Asta Kosala Kosali: Ordering Space, Mirroring the Cosmos', by: 'NOW! Bali', url: 'https://www.nowbali.co.id/asta-kosala-kosali-ordering-space-mirroring-the-cosmos/' }

export default {
  tips: [
    {
      id: 'bali-mountain',
      names: { en: 'Sleep with your head to the mountain', th: 'นอนหันหัวไปทางภูเขา' },
      tradition: 'balinese',
      topic: 'sleeping',
      terms: 'kaja · kelod · kangin · kauh',
      summary: b('In Bali the mountain side is the pure side, so people sleep with their heads towards it.', 'ที่บาหลี ฝั่งภูเขาเป็นฝั่งบริสุทธิ์ คนจึงนอนหันหัวไปทางนั้น'),
      belief: b(
        'Balinese directions go by the mountain and the Sun. The best corner is where the mountain side meets the sunrise side, and the family temple stands there. In the south of the island that is the north-east. In the north the mountain lies to the south, so people turn the other way.',
        'ทิศของชาวบาหลีดูจากภูเขากับดวงอาทิตย์ มุมที่ดีที่สุดคือตรงที่ฝั่งภูเขามาเจอกับฝั่งดวงอาทิตย์ขึ้น ศาลประจำบ้านจึงอยู่ตรงนั้น ทางใต้ของเกาะ มุมนี้คือตะวันออกเฉียงเหนือ ส่วนทางเหนือของเกาะ ภูเขาอยู่ทางใต้ คนจึงหันกลับกัน',
      ),
      doThis: [b('Staying in Bali? Ask which way the mountain is, and turn your pillow.', 'ถ้าไปพักที่บาหลี ลองถามว่าภูเขาอยู่ทางไหน แล้วหันหมอนไปทางนั้น'), b('At home, try your head to the east, where the Sun comes up. Thai custom likes that too.', 'อยู่บ้านเราลองหันหัวไปทางตะวันออกที่ดวงอาทิตย์ขึ้น ตำราไทยก็ถือว่าดี')],
      avoid: [],
      sources: [NOW_BALI],
    },
    {
      id: 'bali-body-measure',
      names: { en: 'A house measured by its owner', th: 'บ้านที่วัดจากตัวเจ้าของ' },
      tradition: 'balinese',
      topic: 'building',
      terms: 'Asta Kosala Kosali',
      summary: b('A Balinese builder measures the house with the owner’s own body.', 'ช่างบาหลีวัดบ้านจากตัวเจ้าของ'),
      belief: b(
        'The span of the arms, elbow to fingertip, and the sole of the foot are the units, so house and owner match. Each part has its place round an open yard: the family temple in the mountain and sunrise corner, the kitchen usually to the south. A wall just inside the gate stops bad spirits, who can’t turn corners.',
        'หน่วยวัดคือช่วงแขนที่กางออก ช่วงศอกถึงปลายนิ้ว และความยาวฝ่าเท้า บ้านจึงพอดีกับเจ้าของ แต่ละส่วนมีที่ของมันรอบลานกลางบ้าน ศาลประจำบ้านอยู่มุมภูเขากับดวงอาทิตย์ขึ้น ครัวมักอยู่ทางใต้ หลังประตูรั้วมีกำแพงบังไว้ เพราะเชื่อว่าสิ่งไม่ดีเลี้ยวไม่เป็น',
      ),
      doThis: [b('In a flat, measure a desk or a bed against your own arms before you buy it.', 'ถ้าอยู่คอนโด ก่อนซื้อโต๊ะหรือเตียง ลองวัดเทียบกับแขนของตัวเอง')],
      avoid: [b('Copying “lucky” measurements off the internet. The full rules stay with the builders and their palm-leaf books.', 'ลอกตัวเลข "มงคล" จากในเน็ต กฎทั้งหมดอยู่กับช่างและตำราใบลานของเขา')],
      sources: [NOW_BALI, { title: 'Balinese architecture', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Balinese_architecture' }],
    },
    {
      id: 'java-south-sea',
      names: { en: 'Never turn your back on the South Sea', th: 'บ้านชวาไม่หันหลังให้ทะเลใต้' },
      tradition: 'javanese',
      topic: 'facing',
      terms: 'joglo · Nyai Roro Kidul',
      summary: b('In old towns such as Kotagede, Javanese houses face south, towards the Queen of the Southern Sea.', 'ในย่านเก่าอย่างโกตาเกอเด บ้านชวาหันหน้าไปทางใต้ หาเจ้าแม่แห่งทะเลใต้'),
      belief: b(
        'Nyai Roro Kidul rules the sea south of Java, and a house with its back to her is thought rude. Elsewhere in Java ordinary homes face north or south, while east and west were for nobles.',
        'เจ้าแม่ญาอี โรโร กีดุล ปกครองทะเลทางใต้ของชวา บ้านที่หันหลังให้ท่านถือว่าไม่สุภาพ ที่อื่นในชวา บ้านคนทั่วไปหันเหนือหรือใต้ ส่วนตะวันออกกับตะวันตกเป็นของขุนนาง',
      ),
      doThis: [b('Open the south windows in the hot season and let the breeze through.', 'หน้าร้อนเปิดหน้าต่างทางใต้รับลม')],
      avoid: [],
      sense: b('A neighbour in Kotagede gives a second reason: the wind comes off the southern sea, and a house that faces it stays cool.', 'คนในโกตาเกอเดบอกอีกเหตุผลว่า ลมพัดมาจากทะเลใต้ บ้านที่หันไปทางนั้นจึงเย็น'),
      sources: [
        { title: 'Uniknya Tata Kota Kotagede Jogja, Jejak Peradaban Kerajaan Mataram', by: 'detikJogja', year: 2023, url: 'https://www.detik.com/jogja/budaya/d-6863839/uniknya-tata-kota-kotagede-jogja-jejak-peradaban-kerajaan-mataram' },
        { title: 'Konsep “Feng Shui” Arsitektur Rumah Joglo', by: 'Good News From Indonesia', year: 2025, url: 'https://goodnewsfromindonesia.id/2025/02/10/konsep-feng-shui-arsitektur-rumah-joglo-keseimbangan-energi-ala-jawa' },
      ],
    },
    {
      id: 'vietnam-moving-in',
      names: { en: 'Nobody goes in empty-handed', th: 'เข้าบ้านใหม่ต้องมีของติดมือทุกคน' },
      tradition: 'vietnamese',
      topic: 'moving',
      terms: 'lễ nhập trạch',
      summary: b('On moving day in Vietnam the family walks in together, each carrying something: fire, rice, water, salt, a new broom.', 'วันย้ายบ้านที่เวียดนาม ทั้งครอบครัวเดินเข้าไปด้วยกัน ถือของคนละอย่าง ไฟ ข้าวสาร น้ำ เกลือ และไม้กวาดใหม่'),
      belief: b(
        'The flame warms an empty house and greets the kitchen god. Rice, salt and water are for having enough, and a new broom sweeps old troubles out. The mat or mattress you sleep on comes along so that you sleep well there. The first thing cooked is a kettle of water for tea.',
        'ไฟทำให้บ้านที่ว่างอยู่อบอุ่นและเป็นการทักทายเทพเจ้าเตา ข้าวสาร เกลือ และน้ำขอให้มีกินมีใช้ ไม้กวาดใหม่กวาดเรื่องเก่าๆ ออกไป เสื่อหรือที่นอนที่ใช้อยู่เอาไปด้วยจะได้หลับสบาย เรื่องแรกที่ทำบนเตาคือต้มน้ำชงชา',
      ),
      doThis: [b('Give everyone one thing to carry in.', 'แบ่งของให้ทุกคนถือเข้าบ้านคนละชิ้น'), b('Turn on all the lights, open the windows and boil water for tea.', 'เปิดไฟทุกดวง เปิดหน้าต่าง แล้วต้มน้ำชงชา'), b('In a flat an electric kettle does for the fire. Vietnamese guides say so too.', 'ถ้าอยู่คอนโดใช้กาต้มน้ำไฟฟ้าแทนไฟได้ คู่มือเวียดนามก็บอกแบบนี้')],
      avoid: [b('Bringing in knives, broken things or an old broom first.', 'เอามีด ของแตกหัก หรือไม้กวาดเก่าเข้าไปก่อน'), b('A lit charcoal stove in a doorway or a closed room.', 'จุดเตาถ่านขวางประตูหรือในห้องปิด')],
      goodDay: 'housewarming',
      sources: [
        { title: 'Về nhà mới nên mang gì vào đầu tiên', by: 'Đồ Cúng Tâm Linh', url: 'https://docungtamlinh.com.vn/ve-nha-moi-nen-mang-gi-vao-dau-tien/' },
        { title: 'Nhập trạch nhà mới: chọn ngày, chuẩn bị và các bước', by: 'Phong Thuỷ Liên Hoa', url: 'https://vugioi.com/bai-viet/nhap-trach-nha-moi' },
      ],
    },
    {
      id: 'philippines-coins',
      names: { en: 'Coins, salt and counting the stairs', th: 'โปรยเหรียญ โรยเกลือ นับบันได' },
      tradition: 'filipino',
      topic: 'moving',
      terms: 'oro, plata, mata',
      summary: b('Throw coins into the corners of a new home, sprinkle salt, and don’t let the stairs end on the third word.', 'โปรยเหรียญตามมุมบ้านใหม่ โรยเกลือ และอย่าให้บันไดขั้นบนสุดตรงกับคำที่สาม'),
      belief: b(
        'Coins on the floor invite more to follow, and salt keeps bad spirits and unwanted guests out. Filipinos count the steps “gold, silver, bad luck” and begin again, so the top step should fall on gold or silver.',
        'เหรียญบนพื้นเรียกเงินให้ตามเข้ามา เกลือกันสิ่งไม่ดีและแขกที่ไม่ได้เชิญ คนฟิลิปปินส์นับขั้นบันไดว่า ทอง เงิน โชคไม่ดี วนไปเรื่อยๆ ขั้นบนสุดจึงควรตรงกับทองหรือเงิน',
      ),
      doThis: [b('Leave a coin in each corner for a day, then put them in a jar and keep adding.', 'วางเหรียญไว้มุมละเหรียญ 1 วัน แล้วเก็บใส่กระปุกออมสินและหยอดเพิ่มเรื่อยๆ'), b('Sprinkle a little salt, then sweep it up.', 'โรยเกลือนิดหน่อยแล้วกวาดเก็บ')],
      avoid: [b('Coins where a small child or a pet can swallow one.', 'วางเหรียญในที่ที่เด็กเล็กหรือสัตว์เลี้ยงกลืนได้')],
      goodDay: 'housewarming',
      sources: [{ title: 'A Few Filipino Superstitions When Moving Into a New Home', by: 'BluPrint, Philippines', year: 2023, url: 'https://bluprint-onemega.com/architecture/residential/a-few-filipino-superstitions-when-moving-into-a-new-home' }],
    },
    {
      id: 'ger-threshold',
      names: { en: 'Step over the threshold of a ger', th: 'ก้าวข้ามธรณีประตูกระโจมมองโกล' },
      tradition: 'mongolian',
      topic: 'guests',
      terms: 'гэр · хоймор',
      summary: b('In a Mongolian tent home, step over the threshold and respect the fire. The seat opposite the door is for the honoured guest.', 'เข้ากระโจมมองโกลให้ก้าวข้ามธรณีประตู ให้เกียรติไฟในเตา ที่นั่งตรงข้ามประตูเป็นของแขกสำคัญ'),
      belief: b(
        'The spirit of the home is said to live in the threshold, so standing on it is like stepping on the owner’s neck. Fire is sacred. The door looks south or south-east, away from the winter wind and from bad luck.',
        'เชื่อว่าผู้ดูแลบ้านอยู่ที่ธรณีประตู ถ้าเหยียบก็เหมือนเหยียบคอเจ้าของบ้าน ไฟเป็นของศักดิ์สิทธิ์ ประตูหันไปทางใต้หรือตะวันออกเฉียงใต้ หลบลมหนาวและโชคไม่ดี',
      ),
      doThis: [b('As a guest, take a little of whatever food or tea you are offered.', 'ถ้าเป็นแขก เขายื่นอาหารหรือชาให้ รับมาชิมสักนิด'), b('At home, keep your best chair, one that looks towards the door, for visitors.', 'ที่บ้าน เก็บเก้าอี้ที่นั่งสบายที่สุดซึ่งมองเห็นประตูไว้ให้แขก')],
      avoid: [b('Standing on the threshold, leaning on the posts, or throwing rubbish or water on the fire.', 'เหยียบธรณีประตู พิงเสา หรือทิ้งขยะและเทน้ำลงไฟ')],
      sources: [
        { title: 'Life in a ger', by: 'Facts and Details', url: 'https://factsanddetails.com/asian/cat65/sub422/entry-8221.html' },
        { title: 'The ins and outs of visiting a Mongolian ger', by: 'Wanderlust', url: 'https://www.wanderlustmagazine.com/inspiration/the-ins-and-outs-of-visiting-a-mongolian-ger/' },
      ],
    },
  ],
} satisfies Partial<WorldHouse>
