// Vietnam, Cambodia and Bali (J102), beside the ones in ../asia.ts and ../asiaNew.ts. Evidence: the pages
// below, opened on 22 December 2026.
import { b } from '../sources.ts'
import type { WorldPlaces } from '../world.ts'

const DRESS = b('Cover your shoulders and knees.', 'แต่งกายปิดไหล่และเข่า')

export default {
  places: [
    {
      id: 'ba-chua-kho-bac-ninh',
      names: { en: 'Bà Chúa Kho Temple', th: 'ศาลเจ้าแม่บ่าจั๊วคอ บั๊กนิญ', local: [{ lang: b('Vietnamese', 'เวียดนาม'), text: 'Đền Bà Chúa Kho' }] },
      search: ['ba chua kho', 'lady of the storehouse', 'bac ninh', 'เจ้าแม่คลังสมบัติ', 'ยืมเงินเจ้าแม่', 'บั๊กนิญ'],
      kind: 'spirit-shrine',
      country: 'vietnam',
      origins: ['vietnamese'],
      region: b('Bắc Ninh, near Hanoi', 'บั๊กนิญ ใกล้ฮานอย'),
      deity: b('Bà Chúa Kho, the Lady of the Storehouse, who is said to have looked after the kingdom’s grain nearly a thousand years ago', 'เจ้าแม่บ่าจั๊วคอ แปลว่าเจ้าแม่ผู้ดูแลคลัง เล่ากันว่าท่านดูแลเสบียงของบ้านเมืองเมื่อเกือบพันปีก่อน'),
      askFor: ['money'],
      why: b(
        'Business people come at the start of the lunar year to “borrow” money from the goddess, so that trade goes well. At the end of the year they come back to pay it back.',
        'คนค้าขายมา “ยืมเงิน” เจ้าแม่ตอนต้นปีใหม่เวียดนาม เพื่อให้ค้าขายดีทั้งปี พอปลายปีก็กลับมาใช้คืน',
      ),
      howToPray: [
        b('Write on the prayer sheet your name and how much you want to “borrow”.', 'เขียนชื่อและจำนวนเงินที่อยาก “ยืม” ลงในใบคำขอ'),
        b('Put the sheet on a tray with paper offerings, and set it before the altar.', 'วางใบคำขอบนถาดพร้อมกระดาษไหว้ แล้วตั้งหน้าแท่นบูชา'),
        b('Bow, say what the business is for and promise when you will come back.', 'ไหว้ บอกว่าจะเอาไปทำธุรกิจอะไร และจะกลับมาคืนเมื่อไร'),
      ],
      offerings: [b('A tray of paper offerings with fruit, flowers and incense. It is for the goddess: no real money is lent.', 'ถาดกระดาษไหว้ ผลไม้ ดอกไม้ และธูป ทั้งหมดเป็นของถวายเจ้าแม่ ไม่มีการกู้เงินจริง'), b('Small notes for the donation boxes.', 'แบงก์ย่อยสำหรับตู้ทำบุญ')],
      etiquette: [DRESS, b('Wear shoes that are good for steps.', 'ใส่รองเท้าที่ขึ้นบันไดสะดวก')],
      dont: [b('Don’t take photos in the inner halls.', 'ห้ามถ่ายรูปในห้องบูชาด้านใน'), b('You don’t have to pay the people who offer to pray for you. A polite no is fine.', 'มีคนมาเสนอสวดให้โดยคิดเงิน ถ้าไม่ต้องการ ปฏิเสธสุภาพๆ ได้')],
      thanks: [b('Come back before the lunar year ends with a tray of the same kind, to “repay” what you borrowed and say thank you.', 'ก่อนหมดปีเวียดนาม กลับมาพร้อมถาดของไหว้แบบเดิม เพื่อ “ใช้คืน” และขอบคุณเจ้าแม่')],
      fee: b('Free. A ready-made tray costs about 200,000 to 500,000 dong.', 'ไม่เสียค่าเข้า ถาดของไหว้สำเร็จรูปราคาราว 200,000–500,000 ดอง'),
      getThere: b('An hour to an hour and a half from Hanoi by car.', 'นั่งรถจากฮานอยราว 1 ชั่วโมงถึงชั่วโมงครึ่ง'),
      visitNote: b('Visitors from abroad are welcome and may simply watch. The first lunar month is very crowded.', 'คนต่างชาติไปได้ จะยืนดูเฉยๆ ก็ได้ เดือนแรกของปีเวียดนามคนแน่นมาก'),
      sources: [
        { title: 'Devotees seek luck and capital at Bac Ninh’s Ba Chua Kho Temple', by: 'VietNamNet', url: 'https://vietnamnet.vn/en/devotees-seek-luck-and-capital-at-bac-ninh-s-ba-chua-kho-temple-2492009.html' },
        { title: 'Ba Chua Kho Temple: a guide to the “borrowing” ritual', by: 'Local Vietnam', year: 2025, url: 'https://localvietnam.com/bac-ninh/ba-chua-kho-temple/' },
        { title: 'Đền Bà Chúa Kho', by: 'VinWonders', url: 'https://vinwonders.com/vi/wonderpedia/news/den-ba-chua-kho-bac-ninh/' },
      ],
    },
    {
      id: 'preah-ang-chek-siem-reap',
      names: { en: 'Preah Ang Chek Preah Ang Chorm Shrine', th: 'ศาลองค์เจ๊ก องค์จอม เสียมราฐ', local: [{ lang: b('Khmer', 'กัมพูชา'), text: 'ព្រះអង្គចេក ព្រះអង្គចម' }] },
      search: ['preah ang chek', 'ang chom', 'royal gardens siem reap', 'องค์เจก องค์จอม', 'พระองค์เจ๊ก พระองค์จอม'],
      kind: 'spirit-shrine',
      country: 'cambodia',
      origins: ['khmer'],
      region: b('Royal Gardens, Siem Reap', 'สวนหลวง เสียมราฐ'),
      deity: b('Two sacred statues from Angkor, honoured as princesses, sisters and the guardians of Siem Reap', 'รูปเคารพ 2 องค์จากนครวัด คนกัมพูชานับถือเป็นเจ้าหญิงพี่น้องผู้คุ้มครองเสียมราฐ'),
      askFor: ['love', 'luck'],
      why: b('Newlyweds come to ask for a happy marriage, and people of the town come all day to ask for luck. They believe the two sisters answer those who bring them something.', 'คู่แต่งงานใหม่มาขอให้ชีวิตคู่ราบรื่น คนในเมืองก็แวะมาขอโชคกันทั้งวัน เชื่อกันว่าสองพี่น้องจะช่วยคนที่นำของมาไหว้'),
      howToPray: [b('Take off your shoes and hat before you step up.', 'ถอดรองเท้าและหมวกก่อนขึ้นไป'), b('Light incense and a candle where others do, kneel and make your wish.', 'จุดธูปเทียนตรงที่คนอื่นจุดกัน คุกเข่า แล้วขอพร')],
      offerings: [b('Lotus flowers, incense and candles, sold beside the shrine.', 'ดอกบัว ธูป และเทียน มีขายข้างศาล')],
      etiquette: [DRESS, b('Musicians play for people who are praying. Wait until they finish before you walk in front.', 'มีวงดนตรีเล่นให้คนที่มาไหว้ รอให้จบเพลงก่อนเดินผ่านหน้า')],
      dont: [b('Don’t take photos of people praying without asking.', 'อย่าถ่ายรูปคนที่กำลังไหว้โดยไม่ขอก่อน')],
      getThere: b('On foot from the centre of Siem Reap, beside the Royal Residence.', 'เดินจากกลางเมืองเสียมราฐได้ อยู่ข้างที่ประทับของกษัตริย์'),
      visitNote: b('The land crossings between Thailand and Cambodia were closed in December 2026, and the border area isn’t safe. Look up the travel advice first.', 'เมื่อธันวาคม 2569 ด่านทางบกระหว่างไทยกับกัมพูชายังปิด และแถวชายแดนยังไม่ปลอดภัย ดูประกาศเรื่องการเดินทางก่อน'),
      sources: [
        { title: 'Preah Ang Chek Preah Ang Chorm', by: 'Lonely Planet', url: 'https://www.lonelyplanet.com/points-of-interest/preah-ang-chek-preah-ang-chorm/1582401' },
        { title: 'Travel advice: Cambodia', by: 'UK Foreign Office', year: 2026, url: 'https://www.gov.uk/foreign-travel-advice/cambodia' },
        { title: 'Preah Ang Chek Preah Ang Chorm shrine', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Preah_Ang_Chek_Preah_Ang_Chorm_shrine' },
      ],
    },
    {
      id: 'tirta-empul',
      names: { en: 'Tirta Empul Temple', th: 'วัดน้ำพุศักดิ์สิทธิ์ตีร์ตาเอ็มปุล บาหลี', local: [{ lang: b('Indonesian', 'อินโดนีเซีย'), text: 'Pura Tirta Empul' }] },
      search: ['tirta empul', 'melukat', 'holy spring', 'ตีร์ตา เอ็มปุล', 'เตียร์ตาอัมปึล', 'วัดน้ำพุศักดิ์สิทธิ์', 'อาบน้ำมนต์บาหลี'],
      kind: 'hindu-shrine',
      country: 'indonesia',
      origins: ['balinese'],
      region: b('Tampaksiring, Bali', 'ตัมปักสิริง บาหลี'),
      deity: b('A spring that Balinese Hindus hold holy', 'น้ำพุที่ชาวฮินดูบาหลีถือว่าศักดิ์สิทธิ์'),
      askFor: ['protection'],
      why: b('Balinese people come to wash away bad things under the holy water. They call it melukat, and visitors may join in if they follow the rules.', 'คนบาหลีมารดน้ำศักดิ์สิทธิ์เพื่อล้างสิ่งไม่ดีออกจากตัว เรียกว่าเมอลูกัต นักท่องเที่ยวร่วมด้วยได้ถ้าทำตามกติกา'),
      howToPray: [
        b('Ask the staff which spouts are open to you. Two are only for ceremonies for the dead.', 'ถามเจ้าหน้าที่ว่ารดน้ำได้ที่ช่องไหน มี 2 ช่องที่ใช้เฉพาะพิธีของผู้ล่วงลับ'),
        b('Go in wearing the bathing sarong, pray first, then wait your turn at each spout.', 'ใส่โสร่งสำหรับลงน้ำ ไหว้ก่อน แล้วต่อแถวทีละช่อง'),
        b('Bow your head under the water and ask for the bad to leave you.', 'ก้มศีรษะรับน้ำ แล้วขอให้สิ่งไม่ดีออกไป'),
      ],
      offerings: [b('A small flower offering (canang), sold at the temple.', 'กระทงดอกไม้เล็ก (จานัง) มีขายที่วัด')],
      etiquette: [b('A sarong and a sash are required for everyone, also if you only look. The ticket includes them.', 'ทุกคนต้องนุ่งโสร่งและคาดเอว แม้แค่เดินดู ค่าตั๋วรวมให้ยืมแล้ว'), b('By Balinese custom, women don’t go into a temple during their period.', 'ตามธรรมเนียมบาหลี ผู้หญิงที่มีประจำเดือนไม่เข้าวัด')],
      dont: [b('Don’t treat the pools as a photo spot, and don’t photograph people praying without asking.', 'อย่าใช้สระเป็นที่ถ่ายรูปเล่น และอย่าถ่ายคนที่กำลังไหว้โดยไม่ขอก่อน')],
      hours: b('Every day 8:00–18:00.', 'ทุกวัน 08:00–18:00 น.'),
      fee: b('50,000 to 75,000 rupiah for an adult: two guides give different prices.', 'ผู้ใหญ่ 50,000–75,000 รูเปียห์ แหล่งข้อมูล 2 แห่งบอกราคาไม่ตรงกัน'),
      sources: [
        { title: 'Bali’s spiritual cleansing: 5 sacred sites for the melukat ritual', by: 'Indonesia Travel', url: 'https://www.indonesia.travel/us-en/travel-ideas/wellness/balis-spiritual-cleansing-5-sacred-sites-for-the-soulful-melukat-ritual' },
        { title: 'Tirta Empul Temple: rules for visitors', by: 'Pickyourtrail', url: 'https://pickyourtrail.com/attractions/bali/tirta-empul-temple' },
        { title: 'Tirta Empul Temple: visitor’s guide', by: 'Bali Holiday Secrets', url: 'https://www.baliholidaysecrets.com/tirta-empul-temple/' },
      ],
    },
  ],
} satisfies Partial<WorldPlaces>
