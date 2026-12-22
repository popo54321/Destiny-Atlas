// Fuller entries for the places people ask about most (ROADMAP J43): opening hours, what it
// costs, how to get there, what not to do, and how people give thanks. Joined to the places
// in data.ts by id. A field here replaces the place's own; the sources are added to its own.
// Every fact is from a page opened on 22 December 2026 (sourcesMore.ts) or from the place's
// own sources. Where sources give different hours, the entry says so.
import type { Both } from '../content.types.ts'
import { MORE_SRC } from './sourcesMore.ts'
import type { Place } from './types.ts'

const b = (en: string, th: string): Both => ({ en, th })

const FREE = b('Free.', 'ไม่เสียค่าเข้า')
const NOT_KNOWN = b('The hours are not known. Go in daylight.', 'ยังไม่รู้เวลาเปิดปิดแน่ชัด ควรไปตอนกลางวัน')
const NO_MEAT = b('Don’t offer meat, or any food made with it.', 'ไม่ถวายเนื้อสัตว์หรือของคาว')
const LEGS_AND_SHOULDERS = b('No shorts, short skirts, sleeveless tops or see-through clothes.', 'ไม่ใส่กางเกงขาสั้น กระโปรงสั้น เสื้อแขนกุด หรือผ้าบางมองทะลุ')
const FEET = b('Don’t point your feet at the Buddha image, and don’t climb on it for a photo.', 'ไม่ชี้เท้าไปทางพระพุทธรูป และไม่ปีนขึ้นไปถ่ายรูป')

type More = Partial<Pick<Place, 'hours' | 'fee' | 'getThere' | 'dont' | 'thanks' | 'visitNote' | 'howToPray' | 'offerings' | 'etiquette' | 'sources'>>

/** `visitNote: undefined` takes away a note that these fields now say better. */
export const MORE: Record<string, More> = {
  'erawan-shrine': {
    hours: b('Every day, about 6:00 to 22:00.', 'ทุกวัน ราว 06:00–22:00 น.'),
    fee: b('Free. The offerings and the dancers are paid for separately.', 'ไม่เสียค่าเข้า ค่าของไหว้และค่ารำจ่ายแยก'),
    getThere: b('BTS Chit Lom, then a short walk along the skywalk to the Ratchaprasong crossing.', 'ลง BTS ชิดลม เดินตามสกายวอล์กไปทางแยกราชประสงค์ไม่ไกล'),
    dont: [NO_MEAT, b('Don’t promise more than you can give. People believe a vow to Phra Phrom has to be kept.', 'ไม่บนเกินกว่าที่ทำได้ เชื่อกันว่าบนกับพระพรหมแล้วต้องแก้ให้ครบ')],
    visitNote: undefined,
  },
  'trimurti-shrine': {
    hours: b('Open day and night.', 'ไหว้ได้ทั้งวันทั้งคืน'),
    fee: FREE,
    getThere: b('In the square in front of CentralWorld, a short walk from BTS Chit Lom.', 'อยู่ลานหน้าเซ็นทรัลเวิลด์ เดินจาก BTS ชิดลมไม่ไกล'),
    dont: [NO_MEAT],
    visitNote: undefined,
  },
  'huai-khwang-ganesha': {
    hours: b('Guides differ: some say 24 hours, others from noon to midnight. Afternoon or evening is the safe choice.', 'แต่ละแหล่งบอกไม่ตรงกัน บางแห่งว่าเปิด 24 ชั่วโมง บางแห่งว่าเที่ยงวันถึงเที่ยงคืน ไปช่วงบ่ายหรือค่ำแน่นอนที่สุด'),
    fee: FREE,
    getThere: b('MRT Huai Khwang. The shrine is at the crossroads on Ratchadaphisek Road.', 'ลง MRT ห้วยขวาง ศาลอยู่ตรงสี่แยก ริมถนนรัชดาภิเษก'),
    dont: [NO_MEAT],
    visitNote: undefined,
  },
  'wat-saman-rattanaram': {
    hours: b('Every day, about 8:00 to 18:00.', 'ทุกวัน ราว 08:00–18:00 น.'),
    fee: FREE,
    dont: [NO_MEAT, LEGS_AND_SHOULDERS],
    visitNote: b('Very busy at weekends.', 'เสาร์อาทิตย์คนเยอะมาก'),
  },
  'wat-khaek-silom': {
    hours: b('Monday to Thursday 6:00–20:00, Friday 6:00–21:00, Saturday and Sunday 6:00–20:30.', 'วันจันทร์ถึงพฤหัสบดี 06:00–20:00 น. วันศุกร์ 06:00–21:00 น. วันเสาร์และอาทิตย์ 06:00–20:30 น.'),
    fee: FREE,
    getThere: b('On the corner of Silom and Pan roads, about 10 minutes on foot from BTS Surasak or Chong Nonsi.', 'หัวมุมถนนสีลมตัดถนนปั้น เดินจาก BTS สุรศักดิ์หรือช่องนนทรีราว 10 นาที'),
    dont: [NO_MEAT, b('Don’t take photos inside.', 'ไม่ถ่ายรูปข้างใน'), LEGS_AND_SHOULDERS],
    visitNote: b('For Navaratri (nine nights in September or October) the temple puts out a programme each year. On the last night Silom Road is closed for the procession.', 'ช่วงนวราตรี (เก้าคืนในเดือนกันยายนหรือตุลาคม) วัดประกาศกำหนดการใหม่ทุกปี คืนสุดท้ายปิดถนนสีลมให้ขบวนแห่'),
  },
  'chao-pho-suea': {
    hours: b('Every day, 6:00–17:00. On Saturdays it may close at 16:00.', 'ทุกวัน 06:00–17:00 น. วันเสาร์อาจปิด 16:00 น.'),
    fee: FREE,
    getThere: b('On Tanao Road, a short walk from the Giant Swing (Sao Ching Cha). The nearest MRT is Sam Yot.', 'อยู่ถนนตะนาว เดินจากเสาชิงช้าไม่ไกล MRT ที่ใกล้ที่สุดคือสามยอด'),
    visitNote: b('Very busy around Chinese New Year.', 'ช่วงตรุษจีนคนแน่นมาก'),
  },
  'wat-pho': {
    hours: b('Every day, about 8:00 to 19:30.', 'ทุกวัน ราว 08:00–19:30 น.'),
    fee: b('300 baht for visitors from abroad (price seen in December 2026). Free for Thai people.', 'คนไทยไม่เสียค่าเข้า ชาวต่างชาติ 300 บาท (ราคาเมื่อเดือนธันวาคม 2569)'),
    getThere: b('MRT Sanam Chai, exit 1, or the river boat to Tha Tien pier.', 'ลง MRT สนามไชย ทางออก 1 หรือนั่งเรือมาขึ้นที่ท่าเตียน'),
    dont: [LEGS_AND_SHOULDERS, FEET],
    thanks: [b('When the baby comes, bring the child back to pay respects.', 'เมื่อได้ลูกแล้ว พาลูกกลับมาไหว้')],
    offerings: [b('Incense, candles, bananas, coconuts and boiled eggs.', 'ธูป เทียน กล้วย มะพร้าว และไข่ต้ม')],
    visitNote: undefined,
    sources: [MORE_SRC.watPhoGuide, MORE_SRC.inYourPocket],
  },
  'wat-phra-kaew': {
    hours: b('Every day, 8:30–16:30. Tickets are sold until 15:30.', 'ทุกวัน 08:30–16:30 น. ขายบัตรถึง 15:30 น.'),
    fee: b('500 baht for visitors from abroad (price seen in December 2026). Free for Thai people.', 'คนไทยไม่เสียค่าเข้า ชาวต่างชาติ 500 บาท (ราคาเมื่อเดือนธันวาคม 2569)'),
    getThere: b('MRT Sanam Chai and a walk along the palace wall, or the river boat to Tha Chang pier.', 'ลง MRT สนามไชยแล้วเดินเลียบกำแพงวัง หรือนั่งเรือมาขึ้นที่ท่าช้าง'),
    dont: [LEGS_AND_SHOULDERS, b('Don’t take photos inside the chapel.', 'ไม่ถ่ายรูปในพระอุโบสถ'), b('Don’t point your feet at the Emerald Buddha. Sit with them folded behind you.', 'ไม่ชี้เท้าไปทางพระแก้วมรกต ให้นั่งพับเพียบ')],
    visitNote: b('Inside the Grand Palace, which closes on some days for royal ceremonies. If someone in the street tells you it is closed, walk to the gate and see for yourself.', 'อยู่ในพระบรมมหาราชวัง บางวันปิดเพราะมีพระราชพิธี ถ้ามีคนข้างทางบอกว่าวันนี้ปิด ให้เดินไปดูที่ประตูเอง'),
    sources: [MORE_SRC.grandPalace, MORE_SRC.inYourPocket],
  },
  'bangkok-city-pillar': {
    hours: b('Every day, about 6:30 to 18:00.', 'ทุกวัน ราว 06:30–18:00 น.'),
    fee: FREE,
    getThere: b('Opposite the north-east corner of the Grand Palace, next to the Ministry of Defence. MRT Sanam Chai or Sam Yot, then a walk or a short ride.', 'อยู่ตรงข้ามมุมพระบรมมหาราชวัง ข้างกระทรวงกลาโหม ลง MRT สนามไชยหรือสามยอดแล้วเดินหรือต่อรถ'),
    visitNote: undefined,
  },
  'wat-leng-noei-yi': {
    hours: b('Monday to Friday 8:00–16:30, Saturday and Sunday 8:00–17:30.', 'วันจันทร์ถึงศุกร์ 08:00–16:30 น. วันเสาร์และอาทิตย์ 08:00–17:30 น.'),
    fee: b('Free. The set for warding off a bad year is paid for separately.', 'ไม่เสียค่าเข้า ชุดแก้ชงจ่ายแยก'),
    getThere: b('MRT Wat Mangkon, then a few minutes on foot along Charoen Krung Road.', 'ลง MRT วัดมังกร เดินตามถนนเจริญกรุงไม่กี่นาที'),
    dont: [b('Don’t carry lit incense through a crowd; use the burners outside.', 'ไม่ถือธูปที่จุดแล้วเดินฝ่าคน ให้ปักที่กระถางด้านนอก')],
    visitNote: undefined,
  },
  'ai-khai-wat-chedi': {
    hours: b('Every day, about 8:00 to 18:00.', 'ทุกวัน ราว 08:00–18:00 น.'),
    fee: FREE,
    dont: [b('Don’t ask for several things at once. One visit, one wish.', 'ไม่ขอหลายเรื่องพร้อมกัน ไปหนึ่งครั้งขอเรื่องเดียว'), b('Don’t promise what you can’t give. People believe Ai Khai expects the vow to be kept.', 'ไม่บนเกินกว่าที่ทำได้ เชื่อกันว่าบนไอ้ไข่แล้วต้องแก้ตามที่พูด')],
    thanks: [
      b('Light 1 stick of incense, say what you promised, and leave it. People give rooster statues, red drink, pastries, toys or firecrackers, whatever they named.', 'จุดธูป 1 ดอก บอกสิ่งที่บนไว้ แล้วถวาย ที่คนนำมาแก้บนมีไก่ปูนปั้น น้ำแดง ขนมเปี๊ยะ ของเล่น และประทัด ตามที่แต่ละคนบนไว้'),
      b('Set off firecrackers only at the place the temple has set aside, and let the staff help.', 'จุดประทัดเฉพาะจุดที่วัดจัดไว้ และให้เจ้าหน้าที่ช่วย'),
    ],
    sources: [MORE_SRC.aiKhaiThairath],
  },
  'kham-chanot': {
    hours: b('Every day, about 6:00 to 18:00.', 'ทุกวัน ราว 06:00–18:00 น.'),
    getThere: b('In Wang Thong, Ban Dung district, Udon Thani. You walk in over the bridge from Wat Siri Suttho.', 'อยู่ ต.วังทอง อ.บ้านดุง จ.อุดรธานี เดินเข้าทางสะพานจากวัดศิริสุทโธ'),
    visitNote: b('The rules on the island change from time to time, so read the signs at the bridge.', 'กฎบนเกาะเปลี่ยนเป็นระยะ อ่านป้ายตรงสะพานก่อนเข้า'),
    sources: [MORE_SRC.khamChanotSanook],
  },
  'wat-sothon': {
    hours: b('Every day, about 7:00 to 16:30.', 'ทุกวัน ราว 07:00–16:30 น.'),
    fee: FREE,
    getThere: b('In Chachoengsao town, on the Bang Pakong River, about an hour from Bangkok by car.', 'อยู่ในตัวเมืองฉะเชิงเทรา ริมแม่น้ำบางปะกง ขับรถจากกรุงเทพฯ ราวหนึ่งชั่วโมง'),
    dont: [LEGS_AND_SHOULDERS, FEET],
    thanks: [
      b('Bring boiled eggs, often 99 or more. Offer them until the incense has burned out, then take them home to share.', 'ถวายไข่ต้ม นิยม 99 ฟองขึ้นไป รอจนธูปหมดดอก แล้วลากลับไปแบ่งกันกิน'),
      b('Or pay for a Thai dance at the temple, if that is what you promised.', 'หรือจ้างรำแก้บนที่วัด ถ้าบนไว้แบบนั้น'),
    ],
    visitNote: undefined,
    sources: [MORE_SRC.sothonThairath],
  },
  'wat-arun': {
    hours: b('Every day, about 8:00 to 18:00.', 'ทุกวัน ราว 08:00–18:00 น.'),
    fee: b('200 baht for visitors from abroad (price seen in December 2026). Free for Thai people.', 'คนไทยไม่เสียค่าเข้า ชาวต่างชาติ 200 บาท (ราคาเมื่อเดือนธันวาคม 2569)'),
    getThere: b('MRT Sanam Chai, walk to Tha Tien pier, then a two-minute ferry across the river (5 baht).', 'ลง MRT สนามไชย เดินไปท่าเตียน แล้วนั่งเรือข้ามฟากราวสองนาที (5 บาท)'),
    dont: [LEGS_AND_SHOULDERS, b('Don’t sit or stand on the walls and figures of the spire for a photo.', 'ไม่ขึ้นไปนั่งหรือยืนบนกำแพงและรูปปั้นขององค์พระปรางค์เพื่อถ่ายรูป')],
    visitNote: undefined,
    sources: [MORE_SRC.watArunGuide],
  },
  'wat-rakhang': {
    hours: b('Every day, about 8:00 to 17:00.', 'ทุกวัน ราว 08:00–17:00 น.'),
    fee: FREE,
    getThere: b('Take the ferry from Tha Chang to the Wat Rakhang pier.', 'นั่งเรือข้ามฟากจากท่าช้างมาท่าวัดระฆัง'),
    visitNote: undefined,
  },
  'wat-chana-songkhram': { hours: b('Every day, about 7:30 to 18:00.', 'ทุกวัน ราว 07:30–18:00 น.'), fee: FREE, getThere: b('Next to Khao San Road, on Chakkraphong Road.', 'ติดถนนข้าวสาร อยู่บนถนนจักรพงษ์'), visitNote: undefined },
  'lakshmi-shrine-gaysorn-village': {
    hours: b('Every day, 10:00–18:00.', 'ทุกวัน 10:00–18:00 น.'),
    fee: FREE,
    getThere: b('BTS Chit Lom, exit 6. Follow the skywalk into Gaysorn Village and take the lift to the fourth floor.', 'ลง BTS ชิดลม ทางออก 6 เดินตามสกายวอล์กเข้าเกษรวิลเลจ แล้วขึ้นลิฟต์ไปชั้น 4'),
    dont: [NO_MEAT, b('Don’t promise her a gift in return. The advice is only to ask.', 'ไม่ต้องบน แนะนำกันว่าให้ขออย่างเดียว')],
    thanks: [b('Do good deeds such as giving to a temple (make merit), pray, meditate or eat vegetarian for one to three months, and tell her it is for her.', 'ทำบุญ สวดมนต์ นั่งสมาธิ หรือกินมังสวิรัติ 1–3 เดือน แล้วบอกว่าถวายพระแม่')],
    visitNote: undefined,
  },
  'lakshmi-shrine-central-ladprao': { hours: b('Every day, 10:00–22:00.', 'ทุกวัน 10:00–22:00 น.'), fee: FREE, dont: [NO_MEAT], getThere: b('BTS Ha Yaek Lat Phrao or MRT Phahon Yothin.', 'ลง BTS ห้าแยกลาดพร้าว หรือ MRT พหลโยธิน'), visitNote: undefined },
  'wat-sisa-thong': {
    hours: b('Every day, 8:30–17:00.', 'ทุกวัน 08:30–17:00 น.'),
    fee: b('Free. Offering sets are sold at the temple.', 'ไม่เสียค่าเข้า ที่วัดมีชุดของไหว้ขาย'),
    howToPray: [
      b('Buy a set at the temple, or bring your own eight black things.', 'ซื้อชุดของไหว้ที่วัด หรือเตรียมของดำ 8 อย่างไปเอง'),
      b('Light the black incense, say your name, and ask Rahu to take the bad luck away and bring good luck.', 'จุดธูปดำ บอกชื่อตัวเอง แล้วขอให้พระราหูปัดเป่าเรื่องไม่ดี และให้พบเรื่องดีๆ'),
      b('When the incense has burned down, take the food home to eat or leave it on the temple’s table.', 'เมื่อธูปหมดดอก จะลาของไหว้กลับไปกินหรือวางไว้ที่โต๊ะของวัดก็ได้'),
    ],
    offerings: [
      b('Eight black things, for example black grapes, black coffee, century eggs, black sticky rice, black beans, grass jelly, coconut-ash pudding and a black soft drink.', 'ของดำ 8 อย่าง เช่น องุ่นดำ กาแฟดำ ไข่เยี่ยวม้า ข้าวเหนียวดำ ถั่วดำ เฉาก๊วย ขนมเปียกปูน และน้ำอัดลมสีดำ'),
      b('Black incense, dark roses and gold leaf.', 'ธูปดำ ดอกกุหลาบสีเข้ม และทองคำเปลว'),
    ],
    thanks: [b('Come back with what you promised. Some people pay for a dance at the temple.', 'กลับมาถวายตามที่บนไว้ บางคนจ้างรำแก้บนที่วัด')],
    visitNote: undefined,
    sources: [MORE_SRC.rahuPostToday, MORE_SRC.rahuKhaosod],
  },
  'wat-chulamani': { hours: b('Every day, 6:00–23:45.', 'ทุกวัน 06:00–23:45 น.'), fee: FREE, visitNote: undefined },
  'wat-phra-that-doi-suthep': {
    hours: b('Every day, about 5:00 to 21:00.', 'ทุกวัน ราว 05:00–21:00 น.'),
    fee: b('30 baht for visitors from abroad (price seen in December 2026). Free for Thai people. The tram up is extra.', 'คนไทยไม่เสียค่าเข้า ชาวต่างชาติ 30 บาท (ราคาเมื่อเดือนธันวาคม 2569) ค่ารถรางจ่ายแยก'),
    getThere: b('About 15 km from Chiang Mai. Shared red trucks leave from Chang Phueak Gate, about 40–50 baht each way. From the car park there are just over 300 steps, or a tram.', 'ห่างตัวเมืองเชียงใหม่ราว 15 กม. มีรถสองแถวจากประตูช้างเผือก เที่ยวละราว 40–50 บาท จากลานจอดรถขึ้นบันไดอีก 300 กว่าขั้น หรือขึ้นรถราง'),
    howToPray: [
      b('Climb the stairs lined with nagas (great serpents), just over 300 steps, or take the tram, and take off your shoes.', 'เดินขึ้นบันไดนาค 300 กว่าขั้น หรือขึ้นรถราง แล้วถอดรองเท้า'),
      b('Walk round the chedi clockwise three times with flowers, incense and candles.', 'ถือดอกไม้ธูปเทียนเดินเวียนขวารอบพระธาตุ 3 รอบ'),
      b('Say the short opening prayer, the Namo, three times (“Namo tassa bhagavato arahato samma sambuddhassa”). Add the prayer for the relic if you know it, then make a wish.', 'ตั้งนะโม 3 จบ สวดคำไหว้พระธาตุประจำปีเกิดถ้าสวดได้ แล้วอธิษฐาน'),
    ],
    dont: [LEGS_AND_SHOULDERS],
    visitNote: b('It is over 1,000 metres up and cool in the morning, so bring a jacket in winter.', 'อยู่สูงกว่า 1,000 เมตร ตอนเช้าอากาศเย็น หน้าหนาวเตรียมเสื้อกันหนาวไปด้วย'),
    sources: [MORE_SRC.doiSuthepGuide],
  },
  'wat-phra-that-doi-kham': {
    hours: b('Every day, about 7:30 to 18:00.', 'ทุกวัน ราว 07:30–18:00 น.'),
    fee: FREE,
    getThere: b('On a hill south-west of Chiang Mai, near Royal Park Rajapruek. Go by car or hired red truck.', 'อยู่บนดอยทางตะวันตกเฉียงใต้ของตัวเมืองเชียงใหม่ ใกล้อุทยานหลวงราชพฤกษ์ ขับรถไปเองหรือเหมารถแดง'),
    dont: [LEGS_AND_SHOULDERS],
    offerings: [b('Fresh jasmine garlands, incense and candles.', 'พวงมาลัยดอกมะลิสด ธูป และเทียน')],
    thanks: [b('Come back with the number of jasmine garlands you promised. Many people promise 50 or more.', 'กลับมาถวายพวงมาลัยมะลิให้ครบตามจำนวนที่บนไว้ หลายคนบน 50 พวงขึ้นไป')],
    visitNote: undefined,
    sources: [MORE_SRC.doiKhamThairath],
  },
  'phra-phuttha-chinnarat': {
    hours: b('Every day, about 6:00 to 18:00.', 'ทุกวัน ราว 06:00–18:00 น.'),
    getThere: b('In Phitsanulok town on the Nan River, opposite the provincial hall.', 'อยู่ในตัวเมืองพิษณุโลก ริมแม่น้ำน่าน ตรงข้ามศาลากลางจังหวัด'),
    dont: [LEGS_AND_SHOULDERS, FEET],
    visitNote: undefined,
  },
  'wat-pa-daet': { hours: b('Every day, about 8:30 to 17:00.', 'ทุกวัน ราว 08:30–17:00 น.') },
  'wat-upakhut': { hours: b('Every day, 6:30–18:00.', 'ทุกวัน 06:30–18:00 น.'), visitNote: undefined },
  'wat-chalong': { hours: b('Every day, about 8:00 to 17:00.', 'ทุกวัน ราว 08:00–17:00 น.'), getThere: b('Less than 10 km from Phuket Town.', 'ห่างตัวเมืองภูเก็ตไม่ถึง 10 กม.'), visitNote: undefined },
  'yi-ko-hong-shrine': {
    hours: b('Every day, 8:00–17:00.', 'ทุกวัน 08:00–17:00 น.'),
    getThere: b('From MRT Wat Mangkon, walk into Soi Charoen Krung 16 to Phlapphla Chai 2 police station.', 'จาก MRT วัดมังกร เดินเข้าซอยเจริญกรุง 16 ไปจนถึง สน.พลับพลาไชย 2'),
    visitNote: undefined,
  },
  'empire-tower-trimurti-shrine': {
    hours: b('Open day and night.', 'ไหว้ได้ทั้งวันทั้งคืน'),
    fee: FREE,
    getThere: b('In front of Empire Tower on South Sathon Road, near BTS Chong Nonsi.', 'หน้าตึกเอ็มไพร์ทาวเวอร์ ถนนสาทรใต้ ใกล้ BTS ช่องนนทรี'),
    dont: [NO_MEAT],
    visitNote: undefined,
  },
  'phra-aet-nakhon-si': { hours: b('Every day, about 8:00 to 16:30.', 'ทุกวัน ราว 08:00–16:30 น.'), thanks: [b('When the baby comes, bring a photo of the child for the glass case.', 'เมื่อได้ลูกแล้ว นำรูปเด็กมาใส่ในตู้กระจก')] },

  // Abroad.
  'shwedagon-pagoda': {
    hours: b('Every day, 4:00–22:00. Last entry is at 21:45.', 'ทุกวัน 04:00–22:00 น. เข้าได้ถึง 21:45 น.'),
    fee: b('Visitors from abroad pay at the gate. Reports of the price run from 10,000 to 20,000 kyat.', 'คนไทยต้องเสียค่าเข้าที่ประตู ราคาที่พบมีตั้งแต่ 10,000 ถึง 20,000 จ๊าต'),
    dont: [b('No shoes and no socks, from the foot of the stairs.', 'ไม่ใส่รองเท้าและถุงเท้า ตั้งแต่เชิงบันได'), LEGS_AND_SHOULDERS],
    visitNote: b('The stone floor gets very hot at midday, so go early or in the evening. Look up the travel advice for Myanmar first.', 'พื้นหินร้อนมากตอนเที่ยง ไปเช้าหรือเย็นจะสบายกว่า ดูประกาศเรื่องการเดินทางไปเมียนมาก่อน'),
    sources: [MORE_SRC.shwedagonHours, MORE_SRC.yangon],
  },
  'wong-tai-sin-temple': {
    hours: b('Every day, 7:00–17:00, and all night on Chinese New Year’s Eve.', 'ทุกวัน 07:00–17:00 น. คืนก่อนตรุษจีนเปิดทั้งคืน'),
    fee: FREE,
    getThere: b('Next to Wong Tai Sin MTR station.', 'ติดสถานี MTR หวังต้าเซียน'),
    visitNote: undefined,
  },
  'che-kung-temple': {
    hours: b('Every day, about 8:00 to 18:00.', 'ทุกวัน ราว 08:00–18:00 น.'),
    fee: FREE,
    getThere: b('MTR Che Kung Temple, exit B. Turn right and walk about 300 metres.', 'ลงสถานี MTR เชกงเทมเปิล ทางออก B เลี้ยวขวา แล้วเดินราว 300 เมตร'),
    visitNote: undefined,
  },
  'man-mo-temple': { hours: b('Every day, about 8:00 to 18:00.', 'ทุกวัน ราว 08:00–18:00 น.'), fee: FREE, getThere: b('On Hollywood Road, a short walk uphill from Sheung Wan MTR.', 'อยู่ถนนฮอลลีวูด เดินขึ้นเนินจาก MTR เซิงหว่านไม่ไกล'), visitNote: undefined, sources: [MORE_SRC.hongKongCentral] },
  'longshan-temple-taipei': {
    hours: b('Every day, about 6:00 to 22:00.', 'ทุกวัน ราว 06:00–22:00 น.'),
    fee: FREE,
    getThere: b('MRT Longshan Temple, exit 1.', 'ลงสถานีรถไฟฟ้าวัดหลงซาน ทางออก 1'),
    dont: [b('For a red thread from Yue Lao, ask with the moon blocks first. Take one only if the answer is yes three times in a row.', 'ด้ายแดงของเทพเย่ว์เหล่าไม่ใช่หยิบได้เลย ต้องโยนไม้เสี่ยงทายถามก่อน ได้คำตอบว่าใช่สามครั้งติดกันจึงหยิบได้')],
    thanks: [b('Go back to Yue Lao with sweets and thank him. If you lose the thread, you can ask for another.', 'กลับไปไหว้ขอบคุณเทพเย่ว์เหล่าด้วยขนมหวาน ถ้าด้ายแดงหายก็ขอใหม่ได้')],
    visitNote: undefined,
    sources: [MORE_SRC.ktcTaipei, MORE_SRC.yuelaoThanks],
  },
  'xiahai-city-god-temple': { hours: b('Every day, about 7:00 to 19:00.', 'ทุกวัน ราว 07:00–19:00 น.'), fee: FREE, getThere: b('MRT Shuanglian, exit 2, then a walk to Dihua Street.', 'ลงสถานีรถไฟฟ้าซวงเหลียน ทางออก 2 แล้วเดินไปถนนตี๋ฮว่า'), sources: [MORE_SRC.ktcTaipei] },
  'fushimi-inari-taisha': {
    hours: b('Always open.', 'เปิดตลอดเวลา'),
    fee: FREE,
    getThere: b('Just outside JR Inari Station, two stops from Kyoto Station. The full walk up the mountain and back takes 2 to 3 hours, and you can turn back anywhere.', 'อยู่หน้าสถานี JR อินาริ ห่างจากสถานีเกียวโตสองสถานี ถ้าเดินขึ้นเขาจนครบใช้ 2–3 ชั่วโมง จะเดินกลับตรงไหนก็ได้'),
    dont: [b('Don’t climb or hang on the red gates.', 'ไม่ปีนหรือโหนเสาโทริอิสีแดง')],
  },
  'izumo-taisha': {
    howToPray: [
      b('Rinse your hands at the basin and go to the worship hall.', 'ล้างมือที่บ่อน้ำ แล้วเดินไปที่ศาลากราบไหว้'),
      b('Drop in a coin and bow twice.', 'หยอดเหรียญ แล้วโค้งสองครั้ง'),
      b('Clap four times, not the usual two: twice for yourself and twice for your partner, or the one you hope to meet. Make your wish and bow once more.', 'ตบมือสี่ครั้ง ที่อื่นตบสองครั้ง ที่นี่ตบให้ตัวเองสองครั้งและให้คู่หรือคนที่หวังจะได้พบอีกสองครั้ง อธิษฐาน แล้วโค้งอีกหนึ่งครั้ง'),
    ],
    getThere: b('Five minutes on foot from Izumo Taisha-mae Station.', 'เดินจากสถานีอิซูโมะไทฉะมาเอะห้านาที'),
    sources: [MORE_SRC.guideIzumo],
  },
  'senso-ji': {
    hours: b('The main hall is open 6:00–17:00 (from 6:30 between October and March). The grounds are always open.', 'วิหารหลักเปิด 06:00–17:00 น. (เดือนตุลาคมถึงมีนาคมเปิด 06:30 น.) ส่วนบริเวณวัดเข้าได้ตลอด'),
    fee: FREE,
    getThere: b('A few minutes on foot from Asakusa Station.', 'เดินจากสถานีอาซากุสะไม่กี่นาที'),
    sources: [MORE_SRC.guideSensoji],
  },
  'kek-lok-si': {
    howToPray: [
      b('Light incense and pray at each altar in the order the temple shows, starting with the main hall.', 'จุดธูปแล้วไหว้ทีละแท่นตามลำดับที่วัดบอกไว้ เริ่มจากวิหารหลัก'),
      b('Take the incline lift up to the Guanyin statue and pray there.', 'ขึ้นรถรางไปไหว้เจ้าแม่กวนอิมองค์ใหญ่'),
    ],
    dont: [b('Please don’t buy a turtle to release in the pond. A donation to the temple is a kinder way to make merit.', 'ไม่ซื้อเต่ามาปล่อยในบ่อ ทำบุญกับวัดตามศรัทธาแทนจะดีกว่า')],
  },
  'batu-caves': { getThere: b('A train runs from KL Sentral to Batu Caves station, beside the entrance. The cave is 272 steps up.', 'นั่งรถไฟจากเคแอลเซ็นทรัลมาลงสถานีบาตูเคฟส์ อยู่ข้างทางเข้า แล้วขึ้นบันได 272 ขั้นไปที่ถ้ำ'), dont: [b('Don’t feed the monkeys or carry food in your hand on the steps.', 'ไม่ให้อาหารลิง และไม่ถืออาหารไว้ในมือตอนขึ้นบันได')] },
  'tubtim-saphan-lueang': {
    visitNote: b('Near Chulalongkorn University and MRT Sam Yan. There have been plans since 2020 to move the shrine for building work. It still held its yearly festival in May 2026, but look for the latest news before you travel far.', 'ใกล้จุฬาฯ และ MRT สามย่าน ตั้งแต่ปี พ.ศ. 2563 มีเรื่องที่ศาลอาจต้องย้ายเพราะโครงการก่อสร้าง เดือนพฤษภาคม 2569 ยังจัดงานประจำปีอยู่ ถ้าเดินทางมาไกลควรดูข่าวล่าสุดก่อน'),
    sources: [MORE_SRC.tubtimNews],
  },

  // Places whose own sources give the hours or the way there.
  'wat-phanan-choeng': { hours: b('About 8:00 to 17:00.', 'ราว 08:00–17:00 น.'), fee: b('A small entrance fee.', 'มีค่าเข้าเล็กน้อย'), visitNote: b('On the Chao Phraya River, in Ayutthaya.', 'อยู่ริมแม่น้ำเจ้าพระยา อยุธยา') },
  'wat-huay-mongkol': { hours: b('About 5:00 to 21:00.', 'ราว 05:00–21:00 น.'), getThere: b('About 15 km inland from Hua Hin.', 'ห่างจากหัวหินราว 15 กม.'), visitNote: undefined },
  'thian-fa-guanyin': { hours: b('All day.', 'ทั้งวัน'), getThere: b('Opposite the Chinatown gate, near MRT Hua Lamphong.', 'อยู่ตรงข้ามซุ้มประตูเฉลิมพระเกียรติ ใกล้ MRT หัวลำโพง'), visitNote: undefined },
  'wat-phai-ngoen-chotanaram': { hours: b('Guides differ: 7:00–22:00 or 8:00–20:00.', 'แต่ละแหล่งบอกไม่ตรงกัน บ้างว่า 07:00–22:00 น. บ้างว่า 08:00–20:00 น.'), getThere: b('From BTS Saphan Taksin, take a bus or a motorcycle taxi.', 'ลง BTS สะพานตากสิน แล้วต่อรถเมล์หรือมอเตอร์ไซค์รับจ้าง'), visitNote: undefined },
  'wat-vishnu': { hours: b('Every day, 6:00–12:00 and 15:00–20:30.', 'ทุกวัน 06:00–12:00 น. และ 15:00–20:30 น.'), visitNote: undefined },
  'wat-thep-monthian': { hours: b('Every day, 6:00 to 20:00.', 'ทุกวัน 06:00–20:00 น.'), getThere: b('Opposite Wat Suthat, 6 to 8 minutes on foot from MRT Sam Yot.', 'ตรงข้ามวัดสุทัศน์ฯ เดินจาก MRT สามยอดราว 6–8 นาที'), visitNote: undefined },
  'wat-kanikaphon': { hours: b('Every day, 7:00 to 22:00.', 'ทุกวัน 07:00–22:00 น.'), getThere: b('Opposite Phlapphla Chai police station. From MRT Wat Mangkon exit 3, walk about 350 metres along Phlapphla Chai Road.', 'ตรงข้าม สน.พลับพลาไชย จาก MRT วัดมังกร ทางออก 3 เดินไปตามถนนพลับพลาไชยราว 350 เมตร'), visitNote: undefined },
  'li-ti-miew-shrine': { hours: b('Every day, 8:00 to 16:00.', 'ทุกวัน 08:00–16:00 น.'), getThere: b('From MRT Wat Mangkon exit 1, cross the road and walk about 200 metres along Phlapphla Chai Road.', 'จาก MRT วัดมังกร ทางออก 1 ข้ามถนนแล้วเดินไปตามถนนพลับพลาไชยราว 200 เมตร'), visitNote: undefined },
  'chao-mae-pradu-shrine-yaowarat': { hours: b('7:00 to 17:00.', '07:00–17:00 น.'), getThere: b('In the Talat Kao (old market) part of Yaowarat.', 'อยู่ย่านตลาดเก่า เยาวราช'), visitNote: undefined },
  'wat-maniwong': { hours: b('7:00 to 17:30.', '07:00–17:30 น.'), visitNote: undefined },
  'wat-phra-that-wayo': { hours: NOT_KNOWN, fee: FREE, visitNote: undefined },
  'wat-huai-yai': { hours: b('Guides differ: 8:00–15:30 or 6:00–18:00.', 'แต่ละแหล่งบอกไม่ตรงกัน บ้างว่า 08:00–15:30 น. บ้างว่า 06:00–18:00 น.'), fee: FREE, visitNote: undefined },
  'na-ja-shrine-ang-sila': { hours: b('About 8:00 to 17:00.', 'ราว 08:00–17:00 น.'), fee: FREE, visitNote: undefined },
  'samnak-song-khao-phra-khru': { hours: b('Every day, 6:00 to 18:00.', 'ทุกวัน 06:00–18:00 น.'), fee: FREE, visitNote: undefined },
  'wat-khao-tabaek': { hours: b('Guides differ: 8:00–17:00 or 9:00–18:00.', 'แต่ละแหล่งบอกไม่ตรงกัน บ้างว่า 08:00–17:00 น. บ้างว่า 09:00–18:00 น.'), fee: b('The skywalk costs 40 baht. Bring cash.', 'ค่าขึ้นสกายวอล์ก 40 บาท เตรียมเงินสดไป'), visitNote: undefined },
  'wat-nong-chap-tao': { hours: b('Guides differ on the opening time, 6:00 or 8:00. It closes at 18:00.', 'เวลาเปิดแต่ละแหล่งบอกไม่ตรงกัน บ้างว่า 06:00 น. บ้างว่า 08:00 น. ปิด 18:00 น.'), fee: FREE, visitNote: undefined },
  'abandoned-ganesha-park': { hours: NOT_KNOWN, fee: FREE, visitNote: undefined },
  'wat-chai-mongkhon-pattaya': { hours: NOT_KNOWN, getThere: b('On South Pattaya Road.', 'อยู่ถนนพัทยาใต้'), visitNote: undefined },
  'sriracha-shinto-shrine': { hours: NOT_KNOWN, fee: FREE, visitNote: undefined },
  'durga-shrine-pattaya': { hours: NOT_KNOWN, fee: FREE, visitNote: undefined },
  'wat-chet-yot': { hours: b('Every day, 6:00 to 18:00.', 'ทุกวัน 06:00–18:00 น.'), getThere: b('On the Chiang Mai–Lampang Superhighway.', 'อยู่ริมถนนซูเปอร์ไฮเวย์เชียงใหม่-ลำปาง'), visitNote: undefined },
  'wat-phra-that-si-chom-thong': { hours: b('About 8:00 to 17:00.', 'ราว 08:00–17:00 น.'), visitNote: undefined },
  'wat-phra-that-cho-hae': { hours: b('About 6:30 to 19:00.', 'ราว 06:30–19:00 น.'), visitNote: undefined },
  'wat-phra-that-chae-haeng': { hours: b('About 7:00 to 18:00.', 'ราว 07:00–18:00 น.'), visitNote: undefined },
  'wat-phra-singh': { hours: b('About 6:00 to 17:00.', 'ราว 06:00–17:00 น.'), visitNote: undefined },
  'wat-phra-that-hariphunchai': { hours: b('About 6:00 to 18:00.', 'ราว 06:00–18:00 น.'), visitNote: undefined },
  'wat-ket-karam': { hours: b('About 6:00 to 18:00.', 'ราว 06:00–18:00 น.'), visitNote: undefined },
  'wat-phra-that-doi-tung': { hours: b('About 8:00 to 18:00.', 'ราว 08:00–18:00 น.'), visitNote: undefined },
  'wat-si-muang': { hours: b('About 6:00 to 19:00.', 'ราว 06:00–19:00 น.'), getThere: b('About 1 km from the centre of Vientiane.', 'ห่างใจกลางเวียงจันทน์ราว 1 กม.'), visitNote: undefined },
  'ba-chua-xu-temple': { hours: b('Dawn to dusk.', 'ตั้งแต่เช้าถึงพลบค่ำ'), visitNote: b('The festival on days 23 to 27 of the fourth lunar month draws huge crowds.', 'งานเทศกาลวันที่ 23–27 เดือน 4 ตามจันทรคติคนแน่นมาก') },
  'a-ma-temple': { hours: b('8:00 to 18:00.', '08:00–18:00 น.'), visitNote: undefined },
  'kwuan-tai-temple-macau': { hours: b('9:00 to 18:00.', '09:00–18:00 น.'), visitNote: undefined },
}

/** A place with its fuller entry joined in. */
export function fuller(p: Place): Place {
  const m = Object.hasOwn(MORE, p.id) ? MORE[p.id] : undefined
  if (!m) return p
  const out = { ...p, ...m, sources: [...p.sources, ...(m.sources ?? [])] }
  if (!m.dont) return out
  // What "What not to do" now says is not said again among the offerings and manners.
  const said = m.dont.map((x) => x.en).join(' ')
  const again = (x: Both) => (/^(?:no|bring no) meat/i.test(x.en) && /meat/i.test(said)) || (/^(?:no photos|photos are not)/i.test(x.en) && /photo/i.test(said))
  return { ...out, offerings: out.offerings.filter((x) => !again(x)), etiquette: out.etiquette.filter((x) => !again(x)) }
}
