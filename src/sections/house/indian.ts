// Indian Vastu for the home (J42): where its writers like each room, and what someone who can't
// move a wall, a renter above all, can do for free. Shown only when "What to see" includes India.
import type { HouseTip } from './types.ts'
import { SRC, b } from './sources.ts'

export const INDIAN_TIPS: readonly HouseTip[] = [
  {
    id: 'vastu-rooms',
    names: { en: 'Which side for which room', th: 'ห้องไหนควรอยู่ทางไหน' },
    tradition: 'indian',
    topic: 'facing',
    terms: 'Vastu Shastra · वास्तु शास्त्र',
    summary: b('Kitchen south-east, main bedroom south-west, prayer corner north-east. Few homes fit it all, and its teachers say that is no reason to leave one.', 'ห้องครัวทางตะวันออกเฉียงใต้ ห้องนอนใหญ่ทางตะวันตกเฉียงใต้ มุมไหว้พระทางตะวันออกเฉียงเหนือ บ้านที่ครบทุกข้อหายาก และอาจารย์วาสตุเองก็บอกว่าไม่ต้องย้ายหนี'),
    belief: b(
      'Vastu is India’s old art of building. Seen from the middle of the home, it gives the south-east to fire and cooking, the south-west to rest and heavy things, and the north-east to light, water and prayer. The middle is kept open. Vastu guides agree on these, and disagree on the rest, such as a door or a toilet in the south.',
      'วาสตุเป็นศาสตร์สร้างบ้านเก่าแก่ของอินเดีย เมื่อมองจากกลางบ้าน ทางตะวันออกเฉียงใต้เป็นด้านของไฟและการทำอาหาร ทางตะวันตกเฉียงใต้เป็นที่พักผ่อนและวางของหนัก ทางตะวันออกเฉียงเหนือเป็นที่ของแสง น้ำ และการไหว้พระ ส่วนกลางบ้านเว้นให้โล่ง ตำราวาสตุเห็นตรงกันในข้อเหล่านี้ แต่เรื่องอื่นยังเห็นต่างกัน เช่น ประตูหรือห้องน้ำทางทิศใต้',
    ),
    doThis: [
      b('If you can choose a bedroom, try the south-west one.', 'ถ้าเลือกห้องนอนได้ ลองห้องทางตะวันตกเฉียงใต้'),
      b('Keep the middle of the home and the north-east side open, light and tidy.', 'เปิดกลางบ้านและด้านตะวันออกเฉียงเหนือให้โล่ง สว่าง และเรียบร้อย'),
      b('Stand the heaviest cupboard on the south-west side.', 'วางตู้ใบที่หนักที่สุดไว้ด้านตะวันตกเฉียงใต้'),
    ],
    avoid: [b('Knocking down walls or turning down a good home over one room. A Vastu guide says the same.', 'ทุบผนังหรือทิ้งบ้านดีๆ เพราะห้องเดียว ตำราวาสตุเองก็บอกแบบนี้')],
    sense: b('North-east rooms get soft morning sun, and south-west walls take the afternoon heat.', 'ห้องทางตะวันออกเฉียงเหนือได้แดดอ่อนตอนเช้า ส่วนผนังทางตะวันตกเฉียงใต้รับแดดบ่าย'),
    sources: [SRC.vastuDharma, SRC.vastuPanchang, SRC.vastuFlats],
  },
  {
    id: 'vastu-kitchen',
    names: { en: 'A kitchen in the south-east', th: 'ห้องครัวทางตะวันออกเฉียงใต้' },
    tradition: 'indian',
    topic: 'kitchen',
    summary: b('South-east is the fire side, so the kitchen goes there. North-west is the usual second choice.', 'ทางตะวันออกเฉียงใต้เป็นด้านของไฟ จึงเหมาะกับห้องครัว รองลงมาคือทางตะวันตกเฉียงเหนือ'),
    belief: b('Fire belongs to the south-east. In the north-east it meets water, which the guides like least. Wherever the kitchen is, they ask the cook to face east.', 'ทางตะวันออกเฉียงใต้เป็นด้านของไฟ ถ้าครัวอยู่ทางตะวันออกเฉียงเหนือ ไฟจะไปเจอน้ำ ตำราจึงไม่ค่อยชอบ แต่ครัวอยู่ตรงไหนก็แนะนำให้ยืนทำกับข้าวหันหน้าไปทางตะวันออก'),
    doThis: [
      b('If the hob can turn, face east while you cook.', 'ถ้าเตาหันได้ ให้ยืนทำกับข้าวหันหน้าไปทางตะวันออก'),
      b('Put the stove and the sink at opposite ends of the counter.', 'วางเตากับอ่างล้างจานคนละฝั่งของเคาน์เตอร์'),
      b('In the north-east, go for light, calm colours and keep the bin somewhere else.', 'ถ้าครัวอยู่ทางตะวันออกเฉียงเหนือ ใช้สีอ่อนๆ และวางถังขยะไว้ที่อื่น'),
    ],
    avoid: [b('Moving gas pipes yourself. That is a job for a trained fitter.', 'ย้ายท่อแก๊สเอง งานนี้ให้ช่างทำ')],
    sources: [SRC.vastuDharma, SRC.vastuRent, SRC.vastuPanchang],
  },
  {
    id: 'vastu-bed',
    names: { en: 'Head to the south or east in bed', th: 'นอนหันหัวไปทางใต้หรือตะวันออก' },
    tradition: 'indian',
    topic: 'sleeping',
    summary: b('Turn the bed so your head points south or east. It is the easiest Vastu change to make.', 'หันเตียงให้หัวอยู่ทางใต้หรือตะวันออก เป็นข้อที่ปรับง่ายที่สุดของวาสตุ'),
    belief: b('Vastu keeps the head away from the north in bed. South is what most guides choose, and east is good too. West is where they differ: one accepts it and another avoids it.', 'วาสตุไม่ให้นอนหันหัวไปทางเหนือ ตำราส่วนใหญ่เลือกทางใต้ ทางตะวันออกก็ดี ส่วนทางตะวันตกยังเห็นต่างกัน บางตำราใช้ได้ บางตำราให้เลี่ยง'),
    doThis: [
      b('Turn the bed, or sleep with your head at the other end.', 'หันเตียง หรือสลับหัวกับปลายเตียง'),
      b('Turn or cover a mirror that faces the bed.', 'ถ้ามีกระจกส่องเตียง ให้หันไปทางอื่นหรือหาผ้าคลุม'),
    ],
    avoid: [b('Head to the north.', 'นอนหันหัวไปทางเหนือ')],
    sources: [SRC.vastuPanchang, SRC.vastuRent, SRC.vastuDharma],
  },
  {
    id: 'vastu-toilet',
    names: { en: 'A toilet on the wrong side', th: 'ห้องน้ำอยู่ผิดทิศ' },
    tradition: 'indian',
    topic: 'toilet',
    summary: b('North-west is the usual choice. Anywhere else, a shut door and a dry floor are the fix.', 'ปกติให้ห้องน้ำอยู่ทางตะวันตกเฉียงเหนือ ถ้าอยู่ทางอื่น แค่ปิดประตูและดูแลให้แห้งก็พอ'),
    belief: b('Vastu guides like a toilet least in the north-east, the middle and the south-west of a home. They also say it can’t be moved in most flats, and give small daily habits instead.', 'วาสตุว่าห้องน้ำไม่ค่อยเหมาะจะอยู่ทางตะวันออกเฉียงเหนือ กลางบ้าน หรือทางตะวันตกเฉียงใต้ แต่ตำราก็รู้ว่าคอนโดส่วนใหญ่ย้ายห้องน้ำไม่ได้ จึงแนะนำเรื่องเล็กๆ ที่ทำได้ทุกวันแทน'),
    doThis: [
      b('Keep the door shut and the lid down, and run the fan.', 'ปิดประตู ปิดฝาชักโครก และเปิดพัดลมดูดอากาศ'),
      b('Fix leaks and keep it dry, bright and clean.', 'ซ่อมจุดที่น้ำรั่ว ดูแลให้แห้ง สว่าง และสะอาด'),
    ],
    avoid: [b('A prayer shelf on the toilet’s wall.', 'หิ้งพระติดผนังห้องน้ำ')],
    sense: b('A dry, aired bathroom grows less mould.', 'ห้องน้ำที่แห้งและอากาศถ่ายเทขึ้นราน้อยกว่า'),
    sources: [SRC.vastuRent, SRC.vastuFlats, SRC.vastuPanchang, SRC.vastuDharma],
  },
  {
    id: 'vastu-door',
    names: { en: 'A bright, clear way in', th: 'ทางเข้าสว่างและโล่ง' },
    tradition: 'indian',
    topic: 'door',
    summary: b('North, north-east and east doors are liked best. With any other, how you keep it counts.', 'ประตูทางเหนือ ตะวันออกเฉียงเหนือ และตะวันออกดีที่สุด ถ้าอยู่ทางอื่นก็อยู่ที่การดูแล'),
    belief: b('Good fortune is said to come in by the front door, best of all from the north or east. South-west is the side the guides warn about most. A tenant can’t turn a door, so they look at its light, its cleanliness and the space around it.', 'เชื่อกันว่าโชคดีเข้ามาทางประตูหน้าบ้าน ดีที่สุดคือทางเหนือหรือตะวันออก ทิศที่ต้องดูแลมากที่สุดคือตะวันตกเฉียงใต้ คนเช่าหันประตูไม่ได้ ตำราจึงดูที่แสง ความสะอาด และพื้นที่รอบประตูแทน'),
    doThis: [b('Light it well, wipe it down and keep shoes and boxes out of the way.', 'เปิดไฟให้สว่าง เช็ดให้สะอาด และเก็บรองเท้ากับกล่องไม่ให้ขวาง'), b('Put your name or room number where people can read it.', 'ติดชื่อหรือเลขห้องให้คนอ่านเห็นชัด')],
    avoid: [b('A mirror straight across from the door.', 'กระจกที่อยู่ตรงข้ามประตูพอดี')],
    sources: [SRC.vastuDharma, SRC.vastuRent, SRC.vastuFlats, SRC.vastuPanchang],
  },
]
