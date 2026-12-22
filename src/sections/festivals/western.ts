// The Western year (ROADMAP J39, J67): New Year, the turning points of the Sun, and the old
// festivals of Ireland, northern Europe and Rome. By Po's rule nothing here rests on
// Christianity, Judaism or Islam; docs/world-2026/sections/festivals.md has the evidence
// for each older day and what is not known about it. The solstices and equinoxes go by the
// clock in London.
import type { Festival } from './types.ts'
import { b, SRC } from './sources.ts'

const FIRE = b('Never leave a candle or a fire alone, and keep it away from dry leaves, hair and long sleeves.', 'อย่าทิ้งเทียนหรือไฟไว้โดยไม่มีคนเฝ้า และให้ห่างใบไม้แห้ง ผม และแขนเสื้อยาว')
const CLOCK = b('The day is by the clock in London; in Asia it can be a day later.', 'วันที่นับตามเวลาลอนดอน ในเอเชียอาจช้ากว่า 1 วัน')

export const WESTERN_FESTIVALS: Festival[] = [
  {
    id: 'western-new-year',
    names: { en: 'New Year’s Eve and Day', th: 'คืนส่งท้ายปีและวันขึ้นปีใหม่' },
    origins: ['western'],
    when: b('31 December and 1 January.', '31 ธันวาคมและ 1 มกราคม'),
    whatFor: b('People see the old year out together and try to start the new one with luck on their side.', 'คนมาส่งท้ายปีเก่าด้วยกัน และหาทางเริ่มปีใหม่ให้โชคดี'),
    offerings: [b('Spain: 12 grapes, one for each strike of the clock at midnight and each month ahead.', 'สเปน องุ่น 12 ผล กินทีละผลตามเสียงระฆังเที่ยงคืน แทน 12 เดือนข้างหน้า'), b('Scotland: the first visitor of the year brings a coin, bread, salt, coal or whisky, never empty hands.', 'สกอตแลนด์ แขกคนแรกของปีต้องมีของติดมือ เช่น เหรียญ ขนมปัง เกลือ ถ่าน หรือวิสกี้'), b('Ancient Rome: dates, dried figs and honey as presents, so that the year would be as sweet as its first day.', 'โรมันโบราณ ให้อินทผลัม มะเดื่อแห้ง และน้ำผึ้งเป็นของขวัญ ขอให้หวานทั้งปีเหมือนวันแรก')],
    whatToDo: [b('Count down to midnight and wish the people around you well.', 'นับถอยหลังถึงเที่ยงคืน แล้วอวยพรคนรอบตัว'), b('Write down one thing you want to do this year.', 'เขียนเรื่องที่อยากทำในปีนี้สักเรื่อง')],
    avoid: [b('Eat the grapes slowly. Whole grapes are a choking risk for small children, so cut them.', 'กินองุ่นช้าๆ ถ้าให้เด็กเล็กต้องหั่นก่อน กันติดคอ')],
    sources: [SRC.newYearsEve, SRC.grapes, SRC.firstFoot, SRC.ovid1],
  },
  {
    id: 'imbolc',
    names: { en: 'Imbolc, the start of spring', th: 'อิมบอล์ก วันเริ่มฤดูใบไม้ผลิของไอริช', local: [{ lang: b('Irish', 'ไอริช'), text: 'Imbolc' }] },
    origins: ['western'],
    when: b('1 February.', '1 กุมภาพันธ์'),
    whatFor: b('The first day of spring in old Ireland, when the ewes had milk again after the winter. The old Irish stories give the day and the sheep, but not what people did.', 'วันแรกของฤดูใบไม้ผลิในไอร์แลนด์สมัยก่อน เป็นช่วงที่แม่แกะเริ่มมีน้ำนมหลังผ่านหน้าหนาว เรื่องเล่าเก่าของไอริชบอกไว้แค่วันและเรื่องแกะ ไม่ได้บอกว่าคนทำอะไรกันบ้าง'),
    offerings: [b('No set offering is known. Milk fits the day.', 'ไม่มีบันทึกว่าไหว้อะไร ใช้นมก็เข้ากับวันนี้')],
    whatToDo: [b('Have something warm and milky.', 'ดื่มนมอุ่นหรือเครื่องดื่มใส่นมสักแก้ว'), b('Look for the first sign of spring where you live. In Thailand that may be a tree in flower.', 'มองหาสัญญาณของฤดูใหม่แถวบ้าน ในไทยอาจเป็นต้นไม้ที่เริ่มออกดอก')],
    sources: [SRC.emer, SRC.imbolcRte, SRC.imbolc],
  },
  {
    id: 'parentalia',
    names: { en: 'Parentalia, Roman days for family who have died', th: 'พาเรนทาเลีย วันไหว้บรรพบุรุษของโรมัน', local: [{ lang: b('Latin', 'ละติน'), text: 'Parentalia' }] },
    origins: ['western'],
    when: b('13 to 21 February. On the 22nd the living family ate together.', '13 ถึง 21 กุมภาพันธ์ แล้ววันที่ 22 คนในครอบครัวกินข้าวด้วยกัน'),
    whatFor: b('In ancient Rome, families visited their tombs over these nine days. It is close in spirit to Qingming and Sart Thai.', 'ชาวโรมันโบราณไปไหว้สุสานของครอบครัวในช่วง 9 วันนี้ คล้ายกับเช็งเม้งและสารทไทย'),
    offerings: [b('Garlands, a little grain and salt, bread soaked in wine, and loose violets. The poet Ovid wrote that the dead ask for little.', 'พวงดอกไม้ ข้าวกับเกลือนิดหน่อย ขนมปังชุบไวน์ และดอกไวโอเล็ต โอวิด กวีโรมัน เขียนไว้ว่าผู้ล่วงลับไม่ได้ขออะไรมาก')],
    whatToDo: [b('Put a few flowers by a photo of someone in your family who has died.', 'วางดอกไม้ข้างรูปคนในครอบครัวที่ล่วงลับ'), b('Then have a meal with the people who are still here. The Romans called that day Caristia.', 'แล้วกินข้าวกับคนที่ยังอยู่ ชาวโรมันเรียกวันนี้ว่าคาริสเทีย')],
    sources: [SRC.ovid2, SRC.parentalia],
  },
  {
    id: 'spring-equinox',
    names: { en: 'Spring equinox', th: 'วันวสันตวิษุวัต (เริ่มฤดูใบไม้ผลิ)' },
    origins: ['western'],
    when: b(`Day and night are about the same length, 20 March most years. ${CLOCK.en}`, `วันที่กลางวันกับกลางคืนยาวพอๆ กัน ส่วนใหญ่ตรงกับ 20 มีนาคม ${CLOCK.th}`),
    whatFor: b('The Sun crosses the equator and the days in the north grow longer than the nights. Astrologers start their year here, as the Sun enters Aries.', 'ดวงอาทิตย์ผ่านเส้นศูนย์สูตร ทางซีกโลกเหนือกลางวันเริ่มยาวกว่ากลางคืน โหราศาสตร์ตะวันตกนับวันนี้เป็นต้นปี เพราะดวงอาทิตย์เข้าราศีเมษ'),
    offerings: [b('No set offering. Seeds, fresh flowers or an open window will do.', 'ไม่มีของไหว้ตายตัว ใช้เมล็ดพันธุ์หรือดอกไม้สดก็ได้')],
    whatToDo: [b('Plant something, or clean one corner of the house.', 'ปลูกต้นไม้สักต้น หรือทำความสะอาดมุมหนึ่งของบ้าน')],
    sources: [SRC.marchEquinox, SRC.tadUk],
  },
  {
    id: 'beltane',
    names: { en: 'Beltane, the start of summer', th: 'เบลเทน วันเริ่มหน้าร้อนของไอริชและสกอต', local: [{ lang: b('Irish', 'ไอริช'), text: 'Bealtaine' }] },
    origins: ['western'],
    when: b('1 May.', '1 พฤษภาคม'),
    whatFor: b('The day the herds went up to their summer grass in old Ireland and Scotland, and people asked for them to be kept safe. Two old Irish texts tell of cattle driven between two fires.', 'วันที่คนไอริชและสกอตสมัยก่อนต้อนสัตว์ขึ้นไปกินหญ้าหน้าร้อน และขอให้สัตว์ปลอดภัย บันทึกเก่าของไอริชสองเล่มเล่าว่ามีการต้อนวัวเดินผ่านระหว่างกองไฟสองกอง'),
    offerings: [b('Yellow flowers, put on doors and windows.', 'ดอกไม้สีเหลือง วางหรือแขวนที่ประตูและหน้าต่าง')],
    whatToDo: [b('Hang a green branch or yellow flowers by your door.', 'แขวนกิ่งไม้เขียวหรือดอกไม้สีเหลืองไว้ข้างประตู')],
    avoid: [b('Some fire festivals today have people jumping over flames. Please don’t.', 'งานกองไฟบางแห่งมีคนกระโดดข้ามไฟ อันตราย อย่าทำตาม')],
    sources: [SRC.emer, SRC.beltane],
  },
  {
    id: 'summer-solstice',
    names: { en: 'Midsummer, the longest day', th: 'มิดซัมเมอร์ วันที่กลางวันยาวที่สุด (ครีษมายัน)' },
    origins: ['western'],
    when: b(`20 or 21 June. Sweden keeps it on a Friday and Saturday between 19 and 26 June. ${CLOCK.en}`, `20 หรือ 21 มิถุนายน สวีเดนจัดวันศุกร์และเสาร์ระหว่าง 19 ถึง 26 มิถุนายน ${CLOCK.th}`),
    whatFor: b('The Sun reaches its highest point in the north, and the nights are at their shortest. Stonehenge in England was built about 4,500 years ago in line with the Sun on this day and on the shortest day, and crowds still go to watch it rise.', 'ดวงอาทิตย์ขึ้นสูงที่สุดทางซีกโลกเหนือ และกลางคืนสั้นที่สุดของปี สโตนเฮนจ์ในอังกฤษสร้างเมื่อราว 4,500 ปีก่อน วางหินตรงแนวดวงอาทิตย์ของวันนี้และของวันที่กลางวันสั้นที่สุด ทุกวันนี้คนจำนวนมากยังไปรอดูพระอาทิตย์ขึ้นที่นั่น'),
    offerings: [b('Wild flowers and green leaves, worn or hung on the door.', 'ดอกไม้ป่าและใบไม้เขียว เอามาใส่หรือแขวนหน้าประตู')],
    whatToDo: [b('Eat outside with friends while it is still light, or go to a local bonfire.', 'กินข้าวนอกบ้านกับเพื่อนตอนที่ฟ้ายังสว่าง หรือไปงานกองไฟแถวบ้าน'), b('Watch the Sun rise or set.', 'ดูพระอาทิตย์ขึ้นหรือตก')],
    avoid: [b('Never look straight at the Sun when it is high.', 'อย่ามองดวงอาทิตย์ตรงๆ ตอนที่อยู่สูง'), b('In old stories people jump over the fire. Please don’t.', 'ในเรื่องเล่าเก่าๆ คนกระโดดข้ามกองไฟ แต่อันตราย อย่าทำตาม')],
    sources: [SRC.midsummer, SRC.stonehenge, SRC.tadUk],
  },
  {
    id: 'autumn-equinox',
    names: { en: 'Autumn equinox', th: 'วันศารทวิษุวัต (เริ่มฤดูใบไม้ร่วง)' },
    origins: ['western'],
    when: b(`22 or 23 September, when day and night are about equal again. ${CLOCK.en}`, `22 หรือ 23 กันยายน กลางวันกับกลางคืนกลับมายาวพอๆ กัน ${CLOCK.th}`),
    whatFor: b('The Sun crosses the equator again, and in the north the nights grow longer than the days. It falls at harvest time.', 'ดวงอาทิตย์ผ่านเส้นศูนย์สูตรอีกครั้ง ทางซีกโลกเหนือกลางคืนเริ่มยาวกว่ากลางวัน เป็นช่วงเก็บเกี่ยวพอดี'),
    offerings: [b('No set offering. Fruit, vegetables or bread of the season will do.', 'ไม่มีของไหว้ตายตัว ใช้ผลไม้ ผัก หรือขนมปังตามฤดูก็ได้')],
    whatToDo: [b('Give some food to someone who needs it, or cook for a friend. This is our own idea for the day.', 'แบ่งอาหารให้คนที่ลำบาก หรือทำกับข้าวให้เพื่อน ข้อนี้แอปแนะนำเอง')],
    sources: [SRC.septEquinox, SRC.tadUk],
  },
  {
    id: 'samhain',
    names: { en: 'Samhain, the start of winter', th: 'ซาวิน วันเข้าหน้าหนาวของไอริช', local: [{ lang: b('Irish', 'ไอริช'), text: 'Samhain' }] },
    origins: ['western'],
    when: b('From sunset on 31 October to 1 November.', 'ตั้งแต่พระอาทิตย์ตกวันที่ 31 ตุลาคม ถึงวันที่ 1 พฤศจิกายน'),
    whatFor: b('Said “sow-in”. The older feast behind Halloween: in old Ireland summer was over, the herds were home, and people met to eat together before the dark months.', 'เทศกาลที่เก่ากว่าฮาโลวีนและอยู่ในคืนเดียวกัน ในไอร์แลนด์สมัยก่อน พอหมดหน้าร้อนและต้อนสัตว์กลับบ้านแล้ว คนจะมากินเลี้ยงด้วยกันก่อนเข้าช่วงที่มืดและหนาว'),
    offerings: [b('Apples and nuts, from later folk custom. What was offered in the oldest days is not known.', 'แอปเปิลและถั่ว เป็นธรรมเนียมที่มาทีหลัง ส่วนสมัยแรกๆ ใช้อะไรไม่มีใครรู้')],
    whatToDo: [b('Share a warm meal with the people you live with.', 'กินข้าวอุ่นๆ กับคนที่บ้าน'), b('Turn the lights down for a few minutes and welcome the new season.', 'หรี่ไฟสักพัก แล้วต้อนรับฤดูใหม่'), b('Dressing up came later and is just for fun.', 'แต่งตัวแฟนซีก็ได้ เป็นเรื่องสนุกที่มาทีหลัง')],
    avoid: [FIRE],
    sources: [SRC.hutton, SRC.emer, SRC.samhain],
  },
  {
    id: 'saturnalia',
    names: { en: 'Saturnalia, Rome’s midwinter holiday', th: 'แซตเทอร์นาเลีย วันหยุดกลางหน้าหนาวของโรมัน', local: [{ lang: b('Latin', 'ละติน'), text: 'Saturnalia' }] },
    origins: ['western'],
    when: b('17 to 23 December. The 17th is the feast itself.', '17 ถึง 23 ธันวาคม งานใหญ่คือวันที่ 17'),
    whatFor: b('A week of rest in ancient Rome for the god Saturn. People gave each other candles and small clay figures, and masters served their slaves at table.', 'ช่วงพักผ่อนของชาวโรมันโบราณเพื่อเทพแซตเทิร์น คนให้เทียนและตุ๊กตาดินเผาตัวเล็กเป็นของขวัญ และเจ้านายเป็นฝ่ายเสิร์ฟอาหารให้ทาส'),
    offerings: [b('Candles, small figures and nuts.', 'เทียน ตุ๊กตาตัวเล็ก และถั่ว')],
    whatToDo: [b('Swap places for one evening: whoever is always served does the serving.', 'สลับหน้าที่กันหนึ่งมื้อ ใครที่ปกติมีคนทำให้ วันนี้เป็นคนทำให้คนอื่น'), b('Give someone a candle or a funny little present.', 'ให้เทียนหรือของขวัญเล็กๆ ตลกๆ กับใครสักคน')],
    avoid: [FIRE],
    sources: [SRC.saturnalia],
  },
  {
    id: 'winter-solstice',
    names: { en: 'Yule, the longest night', th: 'ยูล คืนที่ยาวที่สุดของปี (เหมายัน)', local: [{ lang: b('Old Norse', 'นอร์สโบราณ'), text: 'Jól' }] },
    origins: ['western'],
    when: b(`21 or 22 December, the winter solstice. The old northern feast had no fixed day that we know of, so the app uses this one. ${CLOCK.en}`, `21 หรือ 22 ธันวาคม ซึ่งเป็นวันเหมายัน งานยูลสมัยก่อนตรงกับวันไหนแน่ไม่มีใครรู้ แอปจึงใช้วันนี้ ${CLOCK.th}`),
    whatFor: b('The midwinter feast of northern Europe: an old Norse saga tells of three nights of ale, food and toasts. After this night the days grow longer again. At Newgrange, a very old stone tomb in Ireland, the rising Sun reaches the inner room only at this time of year.', 'งานฉลองกลางหน้าหนาวของยุโรปเหนือ เรื่องเล่าเก่าของชาวนอร์สบอกว่าเลี้ยงฉลองกันสามคืน มีเบียร์ อาหาร และการดื่มอวยพร หลังคืนนี้กลางวันจะเริ่มยาวขึ้นอีกครั้ง ที่นิวเกรนจ์ สุสานหินเก่าแก่ในไอร์แลนด์ แสงอาทิตย์ยามเช้าส่องถึงห้องด้านในเฉพาะช่วงนี้ของปี'),
    offerings: [b('Ale, bread, evergreen branches and a shared meal.', 'เบียร์ ขนมปัง กิ่งไม้ที่เขียวตลอดปี และอาหารที่กินด้วยกัน')],
    whatToDo: [b('Cook for people you love and light a candle.', 'ทำกับข้าวกินกับคนที่รัก แล้วจุดเทียนสักเล่ม'), b('Drink to someone who can’t be there. Any drink will do.', 'ชนแก้วให้คนที่ไม่ได้มาด้วย ใช้เครื่องดื่มอะไรก็ได้')],
    avoid: [FIRE],
    sources: [SRC.heimskringla, SRC.yule, SRC.winterSolstice, SRC.stonehenge, SRC.tadUk],
  },
]
