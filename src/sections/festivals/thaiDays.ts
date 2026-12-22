// More Thai days (ROADMAP J39): respect for teachers, the day of the Buddha's
// cremation, the southern tenth-month merit and the four holy days of each month.
import type { Festival } from './types.ts'
import { b, SRC } from './sources.ts'

const ALMS = b('Food for the monks, water, and flowers, incense and candles for the Buddha.', 'อาหารใส่บาตร น้ำดื่ม และดอกไม้ ธูป เทียน สำหรับบูชาพระ')

export const THAI_DAYS: Festival[] = [
  {
    id: 'wai-khru',
    names: { en: 'Wai Khru, the day to thank teachers', th: 'วันไหว้ครู' },
    origins: ['thai'],
    when: b('A Thursday, the day of teachers. Most schools use the second Thursday of June, but each school sets its own day. Dance, music, boxing and other crafts hold theirs on a Thursday too.', 'วันพฤหัสบดี ซึ่งถือเป็นวันครู โรงเรียนส่วนใหญ่จัดพฤหัสบดีที่ 2 ของเดือนมิถุนายน แต่ละโรงเรียนกำหนดวันเอง ครูนาฏศิลป์ ดนตรีไทย และวิชาอื่นๆ ก็ไหว้วันพฤหัสบดีเหมือนกัน'),
    whatFor: b('Students thank the people who taught them and ask for a good year of study. People who dance, play music or practise a craft also honour the teachers who came before theirs.', 'นักเรียนไหว้ขอบคุณครูและขอพรให้เรียนได้ดี คนที่เรียนรำ ดนตรี หรือวิชาชีพต่างๆ ก็ไหว้ครูบาอาจารย์ที่สอนต่อกันมา'),
    offerings: [
      b('A tray of flowers, incense and candles, with four plants that stand for a good student.', 'พานดอกไม้ ธูป เทียน พร้อมของ 4 อย่างที่หมายถึงนักเรียนที่ดี'),
      b('Bermuda grass: learn as fast as it grows. Ixora: a sharp mind. Eggplant flower, which bows down: be humble. Popped rice: discipline.', 'หญ้าแพรก เรียนรู้เร็วเหมือนหญ้าโต ดอกเข็ม สมองแหลมคม ดอกมะเขือที่ค้อมลง อ่อนน้อมถ่อมตน ข้าวตอก มีระเบียบวินัย'),
    ],
    whatToDo: [b('Give your teacher the tray, or a small garland, with a wai: palms pressed together and a small bow.', 'มอบพานหรือพวงมาลัยให้ครู แล้วไหว้'), b('Long out of school? Call or message a teacher who helped you.', 'ถ้าเรียนจบแล้ว ลองโทรหรือส่งข้อความหาครูที่เคยช่วยเรา')],
    sources: [SRC.waiKhru, SRC.waiKhruEn],
  },
  {
    id: 'atthami-bucha',
    names: { en: 'Atthami Bucha, the Buddha’s cremation', th: 'วันอัฏฐมีบูชา', local: [{ lang: b('Pali', 'บาลี'), text: 'Aṭṭhamī Pūjā' }] },
    origins: ['thai'],
    when: b('Eight days after Visakha Bucha, on the eighth day of the waning Moon. It is not a public holiday.', 'หลังวันวิสาขบูชา 8 วัน ตรงกับแรม 8 ค่ำ เดือน 6 (ปีที่มีเดือน 8 สองหน เลื่อนเป็นเดือน 7) ไม่ใช่วันหยุดราชการ'),
    whatFor: b('It remembers the day the Buddha’s body was cremated, eight days after he passed away. A temple in Uttaradit, Wat Phra Boromathat Thung Yang, acts out the ceremony every year.', 'วันถวายพระเพลิงพระพุทธสรีระ หลังพระพุทธเจ้าเสด็จดับขันธปรินิพพาน 8 วัน วัดพระบรมธาตุทุ่งยั้ง จังหวัดอุตรดิตถ์ จัดพิธีจำลองทุกปี'),
    offerings: [ALMS],
    whatToDo: [b('Bring food or flowers to a temple, as on any holy day.', 'ไปทำบุญที่วัดเหมือนวันพระ'), b('Sit quietly for a few minutes and think about how nothing lasts.', 'นั่งนิ่งๆ สักพัก นึกถึงความไม่เที่ยงของชีวิต')],
    sources: [SRC.atthami],
  },
  {
    id: 'sart-tenth-month',
    names: { en: 'Tenth-month merit of the South', th: 'สารทเดือนสิบ (ภาคใต้)' },
    origins: ['thai'],
    when: b('The 15 days of the waning Moon in the tenth Thai lunar month, in September or October. The last day counts most. Nakhon Si Thammarat is known for it.', 'แรม 1 ค่ำ ถึงแรม 15 ค่ำ เดือน 10 (เดือนขาดคือแรม 14 ค่ำ) ตรงกับกันยายนหรือตุลาคม วันสุดท้ายสำคัญที่สุด งานใหญ่อยู่ที่นครศรีธรรมราช'),
    whatFor: b('People in the South believe relatives who have died come home for these two weeks. Families give to the monks on their behalf (making merit), and those who live far away travel home.', 'ทางใต้เชื่อกันว่าญาติที่ล่วงลับได้กลับมาหาลูกหลานช่วง 15 วันนี้ ครอบครัวจึงทำบุญอุทิศส่วนกุศลให้ คนที่อยู่ไกลก็กลับบ้านมารวมญาติ'),
    offerings: [
      b('A big tray (หมฺรับ) filled with rice, dry food, fruit, sweets and everyday things.', 'หมฺรับ คือสำรับใหญ่ใส่ข้าวสาร ของแห้ง ผลไม้ ขนม และของใช้'),
      b('The tenth-month sweets of the South, and food the relative used to like.', 'ขนมเดือนสิบของภาคใต้ และอาหารที่ผู้ล่วงลับเคยชอบ'),
    ],
    whatToDo: [
      b('Carry the tray to the temple on the last day, offer food to the monks and pass the good deed on to the dead.', 'วันสุดท้ายยกหมฺรับไปวัด ถวายภัตตาหาร แล้วกรวดน้ำอุทิศส่วนกุศล'),
      b('Food is also set out for spirits with no family. Afterwards everyone rushes to share it (ชิงเปรต), which is said to bring luck.', 'ตั้งอาหารให้ผู้ล่วงลับที่ไม่มีญาติด้วย เสร็จพิธีแล้วคนมาแย่งกันหยิบ เรียกว่าชิงเปรต เชื่อกันว่าได้กินแล้วเป็นมงคล'),
    ],
    sources: [SRC.sartTenth],
  },
  {
    id: 'wan-phra',
    names: { en: 'Buddhist holy day (Wan Phra)', th: 'วันพระ' },
    origins: ['thai'],
    kind: 'monthly',
    when: b('Four days in each lunar month: the full moon, the new moon and the two half moons between.', 'เดือนละ 4 วันตามจันทรคติ คือขึ้น 8 ค่ำ ขึ้น 15 ค่ำ แรม 8 ค่ำ และแรม 15 ค่ำ (เดือนขาดเป็นแรม 14 ค่ำ)'),
    whatFor: b('The regular day for going to the temple, giving food to the monks and hearing a sermon. The day before is called wan kon (วันโกน), “shaving day”, because monks shave their heads before the full moon.', 'วันประจำสำหรับไปวัด ถวายภัตตาหาร และฟังเทศน์ วันก่อนวันพระเรียกว่าวันโกน ซึ่งพระปลงผมก่อนวันเพ็ญ'),
    offerings: [ALMS],
    whatToDo: [b('Give food to the monks in the morning, or go to the temple later in the day.', 'ใส่บาตรตอนเช้า หรือแวะไปวัดตอนที่สะดวก'), b('Keep the five Buddhist rules for one day: no killing, stealing, cheating on a partner, lying or alcohol. Some people keep the stricter eight.', 'ถือศีล 5 หนึ่งวัน บางคนถือศีล 8')],
    sources: [SRC.wanPhra, SRC.kapook],
  },
]
