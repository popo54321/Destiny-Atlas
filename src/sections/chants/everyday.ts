// The chants most Thai Buddhists know: the Namo, the three refuges and the praise of the Buddha,
// and the two for sharing good wishes and merit. The words are the ones the pages in sources.ts
// give; the meanings are in our own words.
import type { Both } from '../content.types.ts'
import { SRC } from './sources.ts'
import type { Chant } from './types.ts'

const b = (en: string, th: string): Both => ({ en, th })
const ONCE = b('Once.', '1 จบ')

/** The Namo, said three times before any other prayer. Every page that shows it takes it from here. */
export const NAMO = {
  text: 'นะโม ตัสสะ ภะคะวะโต อะระหะโต สัมมาสัมพุทธัสสะ',
  means: b('Honour to the Buddha, the blessed one, who became enlightened by himself.', 'ขอนอบน้อมแด่พระผู้มีพระภาคเจ้า ผู้ตรัสรู้ชอบด้วยพระองค์เอง'),
}

export const EVERYDAY_CHANTS: Chant[] = [
  {
    id: 'namo',
    icon: '🙏',
    group: 'everyday',
    names: b('Namo', 'นะโม'),
    about: b('A greeting to the Buddha. It comes before every other chant.', 'บทไหว้พระพุทธเจ้า สวดนำก่อนทุกบท'),
    namo: false,
    rounds: b('Three times.', '3 จบ'),
    when: b('Before any prayer, at a temple or at home.', 'ก่อนสวดบทอื่นทุกครั้ง ทั้งที่วัดและที่บ้าน'),
    parts: [NAMO],
    places: [],
    sources: [SRC.plook, SRC.pahungThairath],
  },
  {
    id: 'three-refuges',
    icon: '🪷',
    group: 'everyday',
    names: b('The three refuges', 'ไตรสรณคมน์ (พุทธัง สะระณัง)'),
    about: b('Says you turn to the Buddha, his teaching and the monks. Often said at ceremonies.', 'บอกว่าขอยึดพระพุทธ พระธรรม พระสงฆ์เป็นที่พึ่ง ได้ยินบ่อยในงานบุญ'),
    namo: true,
    rounds: b('Once. The chant already repeats itself three times.', '1 จบ เพราะในบทว่าซ้ำ 3 รอบอยู่แล้ว'),
    when: b('Straight after the Namo, before longer chants or before taking the five precepts.', 'ต่อจากนะโม ก่อนสวดบทยาวหรือก่อนรับศีล 5'),
    parts: [
      {
        text: 'พุทธัง สะระณัง คัจฉามิ\nธัมมัง สะระณัง คัจฉามิ\nสังฆัง สะระณัง คัจฉามิ\nทุติยัมปิ พุทธัง สะระณัง คัจฉามิ\nทุติยัมปิ ธัมมัง สะระณัง คัจฉามิ\nทุติยัมปิ สังฆัง สะระณัง คัจฉามิ\nตะติยัมปิ พุทธัง สะระณัง คัจฉามิ\nตะติยัมปิ ธัมมัง สะระณัง คัจฉามิ\nตะติยัมปิ สังฆัง สะระณัง คัจฉามิ',
        means: b('I go to the Buddha for refuge. I go to his teaching for refuge. I go to the monks for refuge. Then the same a second and a third time.', 'ขอยึดพระพุทธเจ้าเป็นที่พึ่ง ขอยึดพระธรรมเป็นที่พึ่ง ขอยึดพระสงฆ์เป็นที่พึ่ง แล้วว่าซ้ำเป็นครั้งที่ 2 และครั้งที่ 3'),
      },
    ],
    places: [],
    sources: [SRC.plook, SRC.pahungThairath],
  },
  {
    id: 'itipiso',
    icon: '📿',
    group: 'everyday',
    names: b('Itipiso (praise of the Buddha, his teaching and the monks)', 'อิติปิโส (บทสรรเสริญพระพุทธคุณ พระธรรมคุณ พระสังฆคุณ)'),
    about: b('Lists the good qualities of the Buddha, his teaching and the monks. The chant to start with if you want to learn one.', 'สรรเสริญคุณของพระพุทธเจ้า พระธรรม และพระสงฆ์ ถ้าอยากหัดสวดสักบท เริ่มจากบทนี้ได้เลย'),
    namo: true,
    rounds: b('Once is enough. Some people say the first part, on the Buddha, once for each year of their age and once more: 27 times at 26.', '1 จบก็พอ บางคนสวดเฉพาะบทพระพุทธคุณเท่าอายุบวก 1 เช่น อายุ 26 ปี สวด 27 จบ'),
    when: b('Morning or bedtime, or whenever you want to feel calm.', 'ตอนเช้า ก่อนนอน หรือตอนที่อยากให้ใจสงบ'),
    parts: [
      {
        title: b('On the Buddha', 'พระพุทธคุณ'),
        text: 'อิติปิ โส ภะคะวา อะระหัง สัมมาสัมพุทโธ\nวิชชาจะระณะสัมปันโน สุคะโต โลกะวิทู\nอะนุตตะโร ปุริสะทัมมะสาระถิ\nสัตถา เทวะมะนุสสานัง พุทโธ ภะคะวาติ',
        means: b('The Buddha is free of greed and anger. He found the truth by himself, lived as he taught, knows the world as it is, and teaches gods and people better than anyone. He is awake, and he shares what he knows.', 'พระพุทธเจ้าทรงไกลจากกิเลส ตรัสรู้ด้วยพระองค์เอง ทรงมีทั้งความรู้และความประพฤติดี ทรงรู้จักโลกอย่างแจ่มแจ้ง ทรงฝึกคนได้ไม่มีใครเทียบ เป็นครูของเทวดาและมนุษย์ ทรงเป็นผู้ตื่นและทรงสอนธรรมแก่ผู้อื่น'),
      },
      {
        title: b('On his teaching', 'พระธรรมคุณ'),
        text: 'สะวากขาโต ภะคะวะตา ธัมโม\nสันทิฏฐิโก อะกาลิโก เอหิปัสสิโก\nโอปะนะยิโก ปัจจัตตัง เวทิตัพโพ วิญญูหีติ',
        means: b('His teaching is well explained. You can see for yourself that it works, at any time, and invite others to come and look. Take it to heart; each person comes to know it on their own.', 'พระธรรมที่พระพุทธเจ้าตรัสไว้ดีแล้ว ใครทำตามก็เห็นผลเอง ใช้ได้ทุกเวลา ชวนคนอื่นมาดูได้ ควรน้อมมาใส่ใจ และผู้รู้ย่อมรู้ได้ด้วยตัวเอง'),
      },
      {
        title: b('On the monks', 'พระสังฆคุณ'),
        text: 'สุปะฏิปันโน ภะคะวะโต สาวะกะสังโฆ\nอุชุปะฏิปันโน ภะคะวะโต สาวะกะสังโฆ\nญายะปะฏิปันโน ภะคะวะโต สาวะกะสังโฆ\nสามีจิปะฏิปันโน ภะคะวะโต สาวะกะสังโฆ\nยะทิทัง จัตตาริ ปุริสะยุคานิ อัฏฐะ ปุริสะปุคคะลา\nเอสะ ภะคะวะโต สาวะกะสังโฆ\nอาหุเนยโย ปาหุเนยโย ทักขิเณยโย อัญชะลี กะระณีโย\nอะนุตตะรัง ปุญญักเขตตัง โลกัสสาติ',
        means: b('The Buddha’s disciples practise well and honestly, to understand and to live rightly. They deserve gifts, a welcome and our respect. Giving to them is like planting in the best field in the world.', 'พระสงฆ์สาวกของพระพุทธเจ้าปฏิบัติดี ปฏิบัติตรง ปฏิบัติเพื่อรู้ธรรม และปฏิบัติสมควร จึงควรแก่ของถวาย ควรแก่การต้อนรับ และควรแก่การกราบไหว้ เป็นเนื้อนาบุญที่ดีที่สุดของโลก'),
      },
    ],
    notes: [
      b('The word วิญญูหีติ is said “win-yu-hi-ti”. In อาหุเนยโย, ปาหุเนยโย and ทักขิเณยโย the “ney” is said close to “nai”.', 'วิญญูหีติ อ่านว่า วิน-ยู-ฮี-ติ ส่วน อาหุเนยโย ปาหุเนยโย ทักขิเณยโย ออกเสียงใกล้ อาหุไนยโย ปาหุไนยโย ทักขิไณยโย'),
    ],
    places: [],
    sources: [SRC.plook, SRC.pahungSanook, SRC.pahungWongnai],
  },
  {
    id: 'metta',
    icon: '💗',
    group: 'give',
    names: b('Sending kind wishes (Phae Metta)', 'แผ่เมตตา'),
    about: b('Wishes yourself well first, then every living thing.', 'ขอให้ตัวเองมีความสุขก่อน แล้วขอให้ทุกชีวิตมีความสุขด้วย'),
    namo: false,
    rounds: ONCE,
    when: b('At the end, after your other chants, and before sleep.', 'สวดปิดท้ายหลังสวดบทอื่น หรือก่อนนอน'),
    parts: [
      {
        title: b('For yourself', 'แผ่เมตตาให้ตัวเอง'),
        text: 'อะหัง สุขิโต โหมิ\nอะหัง นิททุกโข โหมิ\nอะหัง อะเวโร โหมิ\nอะหัง อัพยาปัชโฌ โหมิ\nสุขี อัตตานัง ปะริหะรามิ',
        means: b('May I be happy. May I be free of suffering, of enemies and of trouble. May I look after myself and stay well.', 'ขอให้ข้าพเจ้ามีความสุข ไม่มีทุกข์ ไม่มีเวรกับใคร ไม่มีอุปสรรคอันตราย และดูแลตัวเองให้มีความสุขกายสบายใจ'),
      },
      {
        title: b('For all living things', 'แผ่เมตตาให้สัตว์ทั้งหลาย'),
        text: 'สัพเพสัตตา\nอะเวรา โหนตุ\nอัพยาปัชฌา โหนตุ\nอนีฆา โหนตุ\nสุขี อัตตานัง ปะริหะรันตุ',
        means: b('All living things share birth, old age, illness and death with us. May they bear no grudges, hurt no one, have no pain in body or mind, and keep themselves safe and happy.', 'สัตว์ทั้งหลายที่เป็นเพื่อนทุกข์ เกิด แก่ เจ็บ ตายด้วยกัน ขออย่าได้มีเวรต่อกัน อย่าได้เบียดเบียนกัน อย่าได้ทุกข์กายทุกข์ใจ ขอให้มีความสุขและพ้นจากภัย'),
      },
    ],
    notes: [
      b('Some books, a book of morning and evening chants among them, add one more line for yourself, just before the last: อะหัง อะนีโฆ โหมิ (a-hang a-ni-kho ho-mi), “may I have no pain in body or mind”. Many books leave it out. You can say it either way.', 'บางตำรา รวมทั้งหนังสือทำวัตรเช้าทำวัตรเย็นเล่มหนึ่ง มีบทแผ่เมตตาให้ตัวเองเพิ่มอีกหนึ่งบรรทัดก่อนบรรทัดสุดท้าย คือ อะหัง อะนีโฆ โหมิ แปลว่า ขอให้ข้าพเจ้าไม่มีทุกข์กายทุกข์ใจ หลายตำราไม่มีบรรทัดนี้ สวดแบบไหนก็ได้'),
    ],
    places: [],
    sources: [SRC.pahungWongnai, SRC.pahungSanook, SRC.pahungThairath, SRC.templeBook, SRC.mettaShopee, SRC.mettaThairath],
  },
  {
    id: 'share-merit',
    icon: '💧',
    group: 'give',
    names: b('Sharing merit (Kruat Nam)', 'กรวดน้ำ อุทิศส่วนกุศล'),
    about: b('Gives the merit you have just made to your parents, family, teachers and the dead.', 'อุทิศบุญที่เพิ่งทำให้พ่อแม่ ญาติ ครูอาจารย์ และผู้ล่วงลับ'),
    namo: false,
    rounds: ONCE,
    when: b('After making merit, giving food to monks, or chanting.', 'หลังทำบุญ ใส่บาตร หรือสวดมนต์เสร็จ'),
    prepare: [b('Clean water and a bowl to pour it into. With no water, put your hands together and share the merit in your mind.', 'น้ำสะอาดกับภาชนะรองน้ำ ถ้าไม่มีน้ำ พนมมือแล้วตั้งใจอุทิศบุญก็ได้')],
    how: [
      b('Pour the water slowly into the bowl while you say the words.', 'ค่อยๆ รินน้ำลงภาชนะระหว่างสวด'),
      b('Afterwards, pour that water at the foot of a tree, or on any clean ground.', 'สวดจบแล้วนำน้ำไปรดโคนต้นไม้ ถ้าไม่มีต้นไม้ รดตรงที่สะอาดก็ได้'),
    ],
    parts: [
      {
        text: 'อิทัง เม มาตาปิตูนัง โหตุ สุขิตา โหนตุ มาตาปิตะโร\nอิทัง เม ญาตีนัง โหตุ สุขิตา โหนตุ ญาตะโย\nอิทัง เม คุรูปัชฌายาจริยานัง โหตุ สุขิตา โหนตุ คุรูปัชฌายาจริยา\nอิทัง สัพพะ เทวะตานัง โหตุ สุขิตา โหนตุ สัพเพ เทวา\nอิทัง สัพพะเปตานัง โหตุ สุขิตา โหนตุ สัพเพ เปตา\nอิทัง สัพพะ เวรีนัง โหตุ สุขิตา โหนตุ สัพเพ เวรี\nอิทัง สัพพะสัตตานัง โหตุ สุขิตา โหนตุ สัพเพ สัตตา',
        means: b('May this merit reach my parents, and may they be happy. The lines after it say the same for relatives, for teachers, for the gods, for hungry spirits, for those I have wronged, and for every living thing.', 'ขอบุญนี้ไปถึงพ่อแม่ ขอให้พ่อแม่มีความสุข บรรทัดต่อๆ ไปขอแบบเดียวกันให้ญาติ ครูอุปัชฌาย์อาจารย์ เทวดา เปรต เจ้ากรรมนายเวร และสัตว์ทั้งหลาย'),
      },
    ],
    places: [],
    sources: [SRC.pahungWongnai, SRC.pahungSanook, SRC.waterSanook, SRC.waterThairath, SRC.tirokudda],
  },
]
