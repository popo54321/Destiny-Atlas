// "Update history" in App and updates: what changed in the live app, newest first.
// Add an entry at the top for every change people will notice (HANDOVER "App and updates").

export interface ChangeEntry {
  /** The day it went live, as YYYY-MM-DD. */
  date: string
  en: { title: string; notes: string[] }
  th: { title: string; notes: string[] }
}

export const CHANGELOG: ChangeEntry[] = [
  {
    date: '2026-12-25',
    en: {
      title: 'Only your traditions in the list, and a new web address',
      notes: [
        'New here? After the birth date, the app asks which traditions you want to see. Tick one, several or everything.',
        '“Which tradition do you follow most?” now lists only the traditions you chose to see. With one chosen, the question is gone.',
        'If you follow a tradition that you no longer have on show, it stops counting until you add it again.',
        'The app has moved to popo54321.github.io/holy-moo. If you put it on your home screen before today, open the new address and add it again.',
        'On iPhone, save your people to a file in the old app first, then open that file in the new one.',
        'On Android, install version 2.2.1 once, over the app you have. Your people and settings stay.',
      ],
    },
    th: {
      title: 'มีให้เลือกเฉพาะตำราที่ดูอยู่ และเว็บย้ายที่อยู่ใหม่',
      notes: [
        'คนที่เพิ่งเริ่มใช้ ใส่วันเกิดแล้วแอปจะถามว่าอยากดูตามตำราไหน เลือกตำราเดียว หลายตำรา หรือทั้งหมดก็ได้',
        'ช่อง “เชื่อตำราไหนมากที่สุด” มีเฉพาะตำราที่คุณเลือกดูอยู่ ถ้าดูตำราเดียวจะไม่มีช่องนี้',
        'ถ้าตำราที่เชื่อที่สุดไม่ได้อยู่ในตำราที่เลือกดู จะยังไม่นับจนกว่าจะเลือกกลับมา',
        'เว็บย้ายไปที่ popo54321.github.io/holy-moo ถ้าเคยเพิ่มแอปไว้ที่หน้าจอโฮม ให้เปิดที่อยู่ใหม่แล้วเพิ่มอีกครั้ง',
        'ถ้าใช้ iPhone ให้บันทึกรายชื่อเป็นไฟล์จากแอปเดิมก่อน แล้วเปิดไฟล์นั้นในแอปใหม่',
        'ถ้าใช้แอปบน Android ให้ติดตั้งเวอร์ชัน 2.2.1 ทับแอปเดิมครั้งเดียว รายชื่อและการตั้งค่ายังอยู่ครบ',
      ],
    },
  },
  {
    date: '2026-12-24',
    en: {
      title: 'A shorter front page',
      notes: [
        'Under your day there are five buttons for what you came for: a big day, a worry, a dream, the two of you, or your year ahead.',
        'Your day shows its good and poor hours as a graph, with a line for the time now.',
        'Every page is still on Home, in small tiles with a picture and a name.',
        '“App and updates” is now in Settings. A button at the foot of Home takes you there.',
      ],
    },
    th: {
      title: 'หน้าแรกสั้นลง หาเรื่องที่อยากดูง่ายขึ้น',
      notes: [
        'ใต้ดวงวันนี้มี 5 ปุ่มให้เลือกตามเรื่องที่มีในใจ: มีงานสำคัญ มีเรื่องไม่สบายใจ เมื่อคืนฝัน เราสองคน และปีข้างหน้าของฉัน',
        'ดวงวันนี้มีกราฟบอกว่าช่วงไหนดี ช่วงไหนควรระวัง พร้อมเส้นบอกเวลาตอนนี้',
        'ทุกหน้ายังอยู่ที่หน้าแรกครบ เป็นปุ่มเล็กๆ มีรูปกับชื่อ',
        '“แอปและการอัปเดต” ย้ายไปอยู่ในตั้งค่า กดปุ่มท้ายหน้าแรกไปได้เลย',
      ],
    },
  },
  {
    date: '2026-12-24',
    en: {
      title: 'Graphs, and your green and red flags',
      notes: [
        'Your reading now opens with love, money, work, health and family as bars. Tap one to read why.',
        'Year ahead shows your twelve months as a graph. Tap a month to read what it holds.',
        'Green flags and red flags: three of your best points and three things to watch, with a picture to share. Your name is on it only if you switch it on.',
      ],
    },
    th: {
      title: 'ดูดวงเป็นกราฟ พร้อมข้อดีและเรื่องที่ต้องระวัง',
      notes: [
        'หน้าดวงของฉันมีภาพรวมความรัก การเงิน การงาน สุขภาพ และครอบครัวให้ดูก่อน กดเรื่องไหนก็อ่านเหตุผลของเรื่องนั้นได้',
        'ดวง 12 เดือนข้างหน้าดูเป็นกราฟได้แล้ว กดเดือนไหนก็อ่านดวงของเดือนนั้นได้',
        'มีข้อดี 3 ข้อและเรื่องที่ต้องระวัง 3 ข้อของคุณ แชร์เป็นรูปได้ ชื่อจะอยู่ในรูปก็ต่อเมื่อคุณเลือกเปิดเอง',
      ],
    },
  },
  {
    date: '2026-12-23',
    en: {
      title: 'A welcome screen to start with',
      notes: [
        'The app now opens with a welcome screen until one person’s birth date is in. The time, name, sex and place can wait.',
        'Changed phones? Open your saved file there and your people and choices come back.',
        'Beside the birth time, the app says that you can leave it out, and that your birth date and time stay on your phone.',
        'You can now remove the last person as well. The welcome screen then comes back.',
        'On Android, your data is no longer copied to your Google account. Install version 2.2.0 yourself, once, over the app you have: your people and settings stay. From now on, save your people to a file as a backup.',
      ],
    },
    th: {
      title: 'หน้าต้อนรับสำหรับคนเริ่มใช้',
      notes: [
        'เปิดแอปครั้งแรกจะเจอหน้าต้อนรับ ใส่วันเกิดของใครสักคนก่อนแล้วเริ่มดูได้เลย เวลา ชื่อ เพศ และที่เกิดค่อยใส่ทีหลังได้',
        'ถ้าเปลี่ยนมือถือ เปิดไฟล์ที่บันทึกไว้จากหน้านี้ รายชื่อและการตั้งค่าเดิมจะกลับมา',
        'ข้างช่องเวลาเกิดมีบอกไว้ว่าไม่ใส่เวลาก็ได้ และวันเกิดกับเวลาเกิดเก็บไว้ในมือถือเท่านั้น',
        'ลบคนสุดท้ายออกได้แล้ว ลบแล้วจะกลับมาที่หน้าต้อนรับ',
        'แอปบน Android ไม่เก็บสำเนาข้อมูลไว้ในบัญชี Google แล้ว ต้องติดตั้งเวอร์ชัน 2.2.0 ทับแอปเดิมเองครั้งเดียว รายชื่อและการตั้งค่ายังอยู่ครบ หลังจากนี้ให้บันทึกรายชื่อเป็นไฟล์สำรองไว้',
      ],
    },
  },
  {
    date: '2026-12-23',
    en: {
      title: 'Easier to see and to find your way',
      notes: [
        'In the Calendar, days that need care now have a small red square, and good days keep the green dot.',
        'Go back from a dream, a charm or a festival and the list is where you left it.',
        'With large text on your phone, the dates in the month and the buttons at the top are no longer cut off.',
        'Screen readers now say which page or entry has opened.',
      ],
    },
    th: {
      title: 'ดูง่ายขึ้น หาที่เดิมเจอ',
      notes: [
        'ในปฏิทิน วันที่ต้องระวังเป็นสี่เหลี่ยมเล็กๆ สีแดง ส่วนวันดียังเป็นจุดกลมสีเขียวเหมือนเดิม',
        'อ่านความฝัน เครื่องราง หรือเทศกาลแล้วกดย้อนกลับ รายการจะอยู่ตรงที่ดูค้างไว้',
        'ตั้งตัวหนังสือใหญ่ในมือถือ วันที่ในปฏิทินกับปุ่มด้านบนก็ไม่โดนตัดแล้ว',
        'โปรแกรมอ่านหน้าจอบอกแล้วว่าเปิดหน้าไหนหรือเรื่องไหนอยู่',
      ],
    },
  },
  {
    date: '2026-12-23',
    en: {
      title: 'Saved good days match the screen',
      notes: ['The calendar file you save in English from Good days for one person now counts the tradition you follow. Before, a few days in it could have a different grade from the screen.'],
    },
    th: {
      title: 'ไฟล์วันดีภาษาอังกฤษตรงกับหน้าจอแล้ว',
      notes: ['ไฟล์ปฏิทินภาษาอังกฤษที่บันทึกจากหน้าหาฤกษ์สำหรับคนเดียว นับตำราที่คุณเชื่อที่สุดด้วยแล้ว ก่อนหน้านี้ผลของบางวันในไฟล์ไม่ตรงกับบนหน้าจอ'],
    },
  },
  {
    date: '2026-12-23',
    en: {
      title: 'Easier to use with a keyboard',
      notes: ['When a panel is open, Tab stays inside it. Close a day in the Calendar and you are back on that day.'],
    },
    th: {
      title: 'ใช้แป้นพิมพ์กับแอปได้สะดวกขึ้น',
      notes: ['เปิดหน้าต่างไหนอยู่ ปุ่มแท็บจะเลื่อนอยู่แค่ในหน้าต่างนั้น ปิดวันที่เปิดดูในปฏิทินแล้วก็กลับมาอยู่ที่วันเดิม'],
    },
  },
  {
    date: '2026-12-23',
    en: {
      title: 'The whole app works without the internet',
      notes: [
        'After one visit every page is stored on your device, so you can use all of it without the internet. “App and updates” shows when it is ready.',
        'New versions are much smaller to download, and one that is cut off half way no longer leaves an empty page.',
        'Year ahead, the Calendar and Festivals open without freezing a slower phone.',
        'If you untick the name on a picture, it goes at once.',
      ],
    },
    th: {
      title: 'ใช้ได้ทั้งแอปแม้ไม่มีเน็ต',
      notes: [
        'เปิดแอปครั้งเดียว ทุกหน้าจะเก็บลงเครื่องให้เอง ไม่มีเน็ตก็ใช้ได้ครบ ดูว่าพร้อมหรือยังได้ที่ “แอปและการอัปเดต”',
        'อัปเดตแต่ละครั้งโหลดน้อยลงมาก และถ้าเน็ตหลุดกลางทาง แอปก็ไม่ขึ้นหน้าว่างแล้ว',
        'ดวง 12 เดือนข้างหน้า ปฏิทิน และเทศกาล เปิดได้โดยเครื่องที่ช้าไม่ค้าง',
        'ถ้าเอาชื่อออกจากรูปที่จะแชร์ ชื่อจะหายไปทันที',
      ],
    },
  },
  { date: '2026-12-23', en: { title: 'Today is easy to find in every calendar', notes: ['Every art’s calendar now marks today the same way, with a ring round the day and the word “Today” under the month. The Bazi, Thai, Western, Japanese, Burmese, Tibetan and Java and Bali calendars had no mark you could see before.'] }, th: { title: 'หาวันนี้เจอง่ายในทุกปฏิทิน', notes: ['ปฏิทินของทุกศาสตร์บอกวันนี้แบบเดียวกันแล้ว มีกรอบล้อมวันที่ และมีคำว่า “วันนี้” กำกับไว้ใต้ตาราง ก่อนหน้านี้ปฏิทินดวงจีนปาจื้อ ไทย ตะวันตก ญี่ปุ่น พม่า ทิเบต และชวากับบาหลียังไม่มีเครื่องหมายให้เห็น'] } },
  {
    date: '2026-12-23',
    en: {
      title: 'Korean days off, Songkran and the new moon',
      notes: [
        'When a Korean public holiday falls on a weekend, the working day given back for it is now marked in the Korean calendar and in Good days, for example 9 February 2027. Offices are closed that day.',
        'The Songkran page explains why the new era year starts on 16 April while the holiday is 13 to 15 April.',
        'In Samoa and Tonga, the evening to look for the new moon and the moon day of a birth no longer come out a day early.',
      ],
    },
    th: {
      title: 'วันหยุดเกาหลี สงกรานต์ และจันทร์เสี้ยวแรก',
      notes: [
        'วันหยุดเกาหลีที่ตรงกับเสาร์อาทิตย์จะมีวันหยุดชดเชย ตอนนี้ปฏิทินเกาหลีและหน้าหาฤกษ์บอกแล้ว เช่น 9 กุมภาพันธ์ 2570 วันนั้นหน่วยงานปิด',
        'หน้าสงกรานต์อธิบายแล้วว่าทำไมปีจุลศักราชใหม่เริ่มวันที่ 16 เมษายน ทั้งที่วันหยุดคือ 13–15 เมษายน',
        'คนที่อยู่หรือเกิดในซามัวและตองกา วันมองจันทร์เสี้ยวแรกและวันทางจันทรคติของวันเกิดไม่คลาดไปหนึ่งวันแล้ว',
      ],
    },
  },
  { date: '2026-12-23', en: { title: 'Choose a tradition and its customs come with it', notes: ['Choose Thai under “What to see”, and Thai festivals, charms, signs and prayers are ticked for you and stay on. It works the same for every tradition with fortune telling in the app, even if you choose only one of its arts.', 'Peoples without fortune telling in the app, such as Turkish or Irish, are still yours to tick and untick. Nothing you ticked before is lost.', 'On the pages under More, your own traditions come first. Short readings does this too, with the rest of the world in one line at the end.'] }, th: { title: 'เลือกตำราไหน ความเชื่อของชาตินั้นมาด้วย', notes: ['เลือกไทยใน “ดูดวงแบบไหน” แล้ว เทศกาล เครื่องราง ลางบอกเหตุ และบทสวดของไทยจะเลือกให้เองและแสดงเสมอ ตำราอื่นที่มีในแอปก็เหมือนกัน ถึงจะเลือกแค่ศาสตร์เดียว', 'ชาติที่ยังไม่มีดวงในแอป เช่น ตุรกีหรือไอร์แลนด์ ยังเลือกและเอาออกเองได้ ที่เคยเลือกไว้ไม่หายไปไหน', 'หน้าต่างๆ ในเมนูเพิ่มเติมแสดงของตำราที่เลือกไว้ก่อน หน้าคำทำนายสั้นๆ ก็เหมือนกัน ส่วนของที่อื่นในโลกรวมอยู่บรรทัดเดียวท้ายหน้า'] } },
  {
    date: '2026-12-23',
    en: {
      title: 'Fixes in the Thai, Indian, Western and Burmese arts',
      notes: [
        'Year ahead keeps Thai astrology’s twelve months in 2027 and 2028, and people born on 29 February get their Thai dates back.',
        'Burmese: people born outside Southeast Asia are no longer told they were born before sunrise when they weren’t.',
        'Without a birth time, Western astrology no longer counts links to your birth Moon in Good days, because its place that day isn’t known. Some days change their mark.',
        'Indian hours are right on the days the clocks change. Planetary hours in the Western calendar follow the town where you live now.',
        'Thai astrology now says it starts with births from 1889, and no longer stops the page for anyone born earlier.',
      ],
    },
    th: {
      title: 'แก้หลายจุดในดวงไทย อินเดีย ตะวันตก และพม่า',
      notes: [
        'หน้าดวงปีข้างหน้ามีดวงไทยครบสิบสองเดือนทั้งปี 2570 และ 2571 คนเกิด 29 กุมภาพันธ์ก็เห็นวันสำคัญแบบไทยแล้ว',
        'ดวงพม่า: คนที่เกิดนอกเอเชียตะวันออกเฉียงใต้จะไม่ขึ้นว่าเกิดก่อนพระอาทิตย์ขึ้นผิดๆ อีก',
        'ถ้าไม่รู้เวลาเกิด ดวงตะวันตกในหน้าหาฤกษ์จะไม่นับมุมกับดาวจันทร์ตอนเกิด เพราะไม่รู้ว่าอยู่ตรงไหนแน่ บางวันผลจึงเปลี่ยนไป',
        'ยามแบบอินเดียตรงแล้วในวันที่ต่างประเทศปรับนาฬิกา ส่วนชั่วโมงดาวในปฏิทินตะวันตกใช้เมืองที่คุณอยู่ตอนนี้',
        'ดวงไทยดูได้ตั้งแต่คนเกิดปี 2432 ใครเกิดก่อนนั้นแอปจะบอกตรงๆ และหน้าไม่ค้างแล้ว',
      ],
    },
  },
  {
    date: '2026-12-23',
    en: {
      title: 'Your saved people are safer',
      notes: [
        'With the app open in two windows, both keep the people, promises and dreams you add in either.',
        'Opening an older file keeps the newer birth details you already have, and tells you what it did.',
        'If a file or something saved is damaged, the app opens and keeps everyone it can read.',
        'The file you save now also holds names, numbers, homes and your settings, so a new phone starts where the old one left off.',
        'Removing a person also removes their names, numbers and homes.',
        'The app tells you when your device has no room to save people or promises.',
      ],
    },
    th: {
      title: 'รายชื่อที่บันทึกไว้ปลอดภัยขึ้น',
      notes: [
        'เปิดแอปสองหน้าต่างพร้อมกันได้ คน เรื่องที่บนไว้ และความฝันที่เพิ่มจากหน้าต่างไหนก็อยู่ครบ',
        'เปิดไฟล์เก่าแล้ว ข้อมูลเกิดที่ใหม่กว่าในเครื่องไม่ถูกทับ และแอปบอกว่าทำอะไรไปบ้าง',
        'ถ้าไฟล์หรือข้อมูลที่บันทึกไว้เสีย แอปยังเปิดได้ และเก็บทุกคนที่ยังอ่านได้ไว้',
        'ไฟล์ที่บันทึกมีชื่อ ตัวเลข บ้าน และการตั้งค่าด้วยแล้ว เปิดในเครื่องใหม่ก็ใช้ต่อได้เลย',
        'ลบคนออกแล้ว ชื่อ ตัวเลข และบ้านของคนนั้นหายไปด้วย',
        'ที่เก็บข้อมูลในเครื่องเต็มเมื่อไร แอปจะบอก',
      ],
    },
  },
  { date: '2026-12-23', en: { title: 'Pages that say what they show', notes: ['The best days on the Calendar are now picked from the days with a green dot. Before, the list could name a day with a red dot.', 'Beside a combined answer you now see where every tradition stands, such as “3 of 5 traditions say good, 2 say neither”.', 'Home shows buttons only for the traditions you chose, and “Open my house chart” opens the chart even if feng shui was not in your choice: it is then added to “What to see”.', 'In Thai, someone with no name is now “คนที่ 1” on every page.', 'On a phone, buttons under each other are now all the same width.', 'Today’s calendar file is in the language you use.', 'Birth details explain how all thirteen arts count your birth time.'] }, th: { title: 'แต่ละหน้าพูดตรงกับที่แสดง', notes: ['วันดีที่สุดในปฏิทินเลือกจากวันที่เป็นจุดเขียว เมื่อก่อนบางทีมีวันจุดแดงติดมาด้วย', 'ข้างคำตอบรวมบอกแล้วว่าแต่ละตำราว่าอย่างไร เช่น “3 ใน 5 ตำราว่าดี อีก 2 ตำราว่ากลางๆ”', 'หน้าแรกแสดงแค่ปุ่มของตำราที่เลือกไว้ ส่วนปุ่ม “เปิดผังบ้านของฉัน” เปิดผังให้เลย ถ้ายังไม่ได้เลือกฮวงจุ้ย แอปจะเพิ่มให้ใน “ดูดวงแบบไหน”', 'คนที่ไม่ได้ใส่ชื่อ หน้าภาษาไทยเรียกว่า คนที่ 1 แล้วทุกหน้า', 'ปุ่มที่เรียงต่อกันในมือถือกว้างเท่ากันหมด', 'ไฟล์ปฏิทินจากหน้าวันนี้เป็นภาษาไทยแล้ว', 'หน้าข้อมูลวันเกิดบอกครบทั้ง 13 ศาสตร์ว่านับเวลาเกิดอย่างไร'] } },
  {
    date: '2026-12-23',
    en: {
      title: 'Three fixes in the Chinese and Korean arts',
      notes: [
        'If you were born in Samoa, Tonga, the Chatham Islands, Kiritimati, eastern Fiji or the far east of Russia, Bazi, Korean Saju and Zi Wei now read you by the right day. Before, they were a day out.',
        'In western Europe in summer, and in western China, the Korean hours just after midnight now have the right name in Good days.',
        'Bazi’s day no longer talks about a partner to anyone under 18.',
      ],
    },
    th: {
      title: 'แก้ 3 จุดในดวงจีนและดวงเกาหลี',
      notes: [
        'คนที่เกิดในซามัว ตองกา หมู่เกาะแชทัม เกาะคิริติมาส ฟิจิฝั่งตะวันออก หรือรัสเซียฝั่งตะวันออกสุด ดวงจีนปาจื้อ จื่อเวย และดวงเกาหลีใช้วันเกิดถูกวันแล้ว ก่อนหน้านี้คลาดไปหนึ่งวัน',
        'ในหน้าหาฤกษ์ ยามแบบเกาหลีช่วงหลังเที่ยงคืนของยุโรปตะวันตกในหน้าร้อนและจีนฝั่งตะวันตก ขึ้นชื่อถูกแล้ว',
        'ดวงจีนรายวันของคนอายุไม่ถึง 18 จะไม่พูดเรื่องคู่แล้ว',
      ],
    },
  },
  {
    date: '2026-12-23',
    en: {
      title: 'Birth details that catch mistakes',
      notes: [
        'Type your birth town in Thai or English. Every Thai province and big cities around the world are found without internet too.',
        'If a year is too short or a town isn’t found, the app says so beside the box. Half a date never replaces the one you saved.',
        'If you couldn’t find your town before, check your birth place once in Birth details. The app may have used Bangkok for you.',
        'Back closes what you opened before it leaves the page.',
      ],
    },
    th: {
      title: 'กรอกข้อมูลเกิดผิด แอปบอกให้',
      notes: [
        'พิมพ์ชื่อเมืองเกิดเป็นภาษาไทยหรืออังกฤษก็ได้ ถึงไม่มีเน็ตก็ค้นเจอทุกจังหวัดในไทยและเมืองใหญ่ทั่วโลก',
        'ใส่ปีไม่ครบหรือหาเมืองไม่เจอ แอปบอกตรงช่องนั้นเลย และวันเกิดเดิมจะไม่หายถ้ายังแก้ไม่เสร็จ',
        'ถ้าเคยหาเมืองเกิดไม่เจอ ลองเปิดหน้าข้อมูลวันเกิดดูอีกที ก่อนหน้านี้แอปอาจใช้กรุงเทพฯ แทนเมืองของคุณ',
        'กดย้อนกลับแล้วปิดหน้าต่างที่เปิดอยู่ก่อน ไม่ออกจากหน้านั้นทันที',
      ],
    },
  },
  {
    date: '2026-12-23',
    en: {
      title: 'Small fixes: town search, Life periods and years',
      notes: [
        'The town search no longer opens its list again after you clear the box or pick a town.',
        'Life periods puts “now” in the right stretch on the days around a change.',
        'After you switch the years between BE and AD, every day text and reminder follows.',
        'If you still have the old “Holy Moo (test)” icon, it opens the app and brings the people you saved there.',
      ],
    },
    th: {
      title: 'แก้จุดเล็กๆ: ค้นหาเมือง ช่วงชีวิต และปี พ.ศ.',
      notes: [
        'ช่องค้นหาเมืองไม่เด้งรายชื่อกลับมาอีก หลังลบคำหรือเลือกเมืองแล้ว',
        'หน้าช่วงชีวิตบอก “ตอนนี้” ถูกช่วง แม้เป็นวันใกล้เปลี่ยนช่วง',
        'เปลี่ยนปีเป็น พ.ศ. หรือ ค.ศ. แล้ว คำทำนายรายวันกับการแจ้งเตือนเปลี่ยนตามทันที',
        'ชื่อราศีเมถุนสะกดเหมือนกันทุกหน้าแล้ว',
        'ถ้ายังมีไอคอน “Holy Moo (test)” อันเก่าอยู่ กดแล้วจะเข้าแอป และรายชื่อคนที่บันทึกไว้ในนั้นจะตามมาด้วย',
      ],
    },
  },
  {
    date: '2026-12-23',
    en: {
      title: 'Two fixes: the New Year card and the calendar’s dots',
      notes: ['The main button on the New Year card on Home opens your next 12 months again.', 'The green and red dots in the calendar now show when you go to another month.'],
    },
    th: {
      title: 'แก้ 2 จุด: การ์ดปีใหม่และจุดสีในปฏิทิน',
      notes: ['ปุ่ม “ดูดวง 12 เดือนข้างหน้า” บนการ์ดปีใหม่ในหน้าแรกกดได้แล้ว', 'จุดเขียวจุดแดงในปฏิทินขึ้นครบเวลาเลื่อนไปเดือนอื่น'],
    },
  },
  {
    date: '2026-12-23',
    en: {
      title: 'My vows is now “My promises and thanks”',
      notes: ['The page where you write down what you promised in return for a wish has a clearer name. Everything you wrote there is still in it.'],
    },
    th: {
      title: 'หน้า “บนไว้ แก้บน” มีชื่อภาษาอังกฤษใหม่',
      notes: ['ชื่อภาษาอังกฤษอ่านเข้าใจง่ายขึ้น ส่วนชื่อไทยและเรื่องที่จดไว้ยังเหมือนเดิม'],
    },
  },
  {
    date: '2026-12-23',
    en: {
      title: 'A new art from two islands: Java and Bali',
      notes: [
        'Your birth day has a second name in Java and in Bali, and the pair comes round every 35 days. See your day on each island and what an old list from each says about it.',
        'A calendar with a tab for each island shows the market days, the days for opening a business and the Balinese moon.',
        'Compatibility has a Javanese sum for couples, with a question to talk about and no score.',
        'It’s switched off until you add it, from the card on Home or under “What to see”. If you combine the arts, it only joins in on opening a business.',
        'When none of the arts you chose has a rule for a matter, the app now says so, and no longer calls it an ordinary day.',
      ],
    },
    th: {
      title: 'ศาสตร์ใหม่จากสองเกาะ: ชวาและบาหลี',
      notes: [
        'วันเกิดของคุณมีชื่อที่สองแบบชวาและแบบบาหลี เวียนมาทุก 35 วัน ดูได้ว่าแต่ละเกาะเรียกวันเกิดของคุณว่าอะไร และตำราเก่าว่าไว้อย่างไร',
        'มีปฏิทินแยกแท็บของแต่ละเกาะ บอกวันตลาดนัด วันเหมาะจะเปิดร้าน และข้างขึ้นข้างแรมแบบบาหลี',
        'หน้าดวงคู่มีสูตรชวาสำหรับคู่รัก มีคำถามให้ลองคุยกัน ไม่ให้คะแนน',
        'ศาสตร์นี้ปิดไว้จนกว่าจะกดเพิ่ม จากการ์ดที่หน้าแรกหรือที่ “ดูดวงแบบไหน” ถ้ารวมทุกศาสตร์เป็นคำตอบเดียว จะมีผลเฉพาะเรื่องเปิดร้านหรือเริ่มธุรกิจ',
        'ถ้าศาสตร์ที่เลือกไว้ไม่มีหลักเรื่องที่ถาม แอปจะบอกตรงๆ แทนที่จะบอกว่าเป็นวันกลางๆ',
      ],
    },
  },
  {
    date: '2026-12-23',
    en: {
      title: 'Start again in one tap in “What to see”',
      notes: ['Ticked too many? “Customs only” now has an “Untick all” button, and you can undo it. With three or more traditions chosen, one tap keeps just one of them.'],
    },
    th: {
      title: 'เริ่มเลือกใหม่ได้ในครั้งเดียวที่ “ดูดวงแบบไหน”',
      notes: ['ถ้าเลือกไว้เยอะเกินไป หัวข้อเฉพาะความเชื่อและเทศกาลมีปุ่ม “เอาออกทั้งหมด” แล้ว กดผิดก็เอากลับมาได้ ส่วนตำราดูดวง ถ้าเลือกไว้ 3 ตำราขึ้นไป กดครั้งเดียวก็เหลือตำราเดียว'],
    },
  },
  {
    date: '2026-12-23',
    en: {
      title: 'New: Tibetan elements, and the Mongolian seats',
      notes: [
        'Tibetan elements is a new art. From your birth date it shows how your drive, rest, work, luck and peace of mind stand this Tibetan year. It also has your good weekdays, good directions for the year, a Tibetan calendar and Good days.',
        'It is off until you add it: tap “Add it” on the card on Home, or tick it in “What to see”. If you combine the arts, your combined answers will change on some days once you add it. Nothing changes if you don’t.',
        'Short readings has a new card, the eight Mongolian seats: which one is yours until the next Mongolian New Year.',
      ],
    },
    th: {
      title: 'ใหม่: ธาตุแบบทิเบต และที่นั่งทั้งแปดของมองโกเลีย',
      notes: [
        'เพิ่มศาสตร์ใหม่ ธาตุแบบทิเบต ใส่แค่วันเกิดก็รู้ว่าปีนี้เรื่องงาน โชค การพักผ่อน และความสบายใจเป็นอย่างไร มีวันดีในสัปดาห์ ทิศดีประจำปี ปฏิทินทิเบต และใช้หาฤกษ์ได้ด้วย',
        'ศาสตร์นี้ยังปิดอยู่จนกว่าจะเพิ่มเอง กดเพิ่มจากการ์ดในหน้าแรก หรือเลือกที่ “ดูดวงแบบไหน” ถ้ารวมหลายศาสตร์เป็นคำตอบเดียว คำตอบรวมของบางวันจะเปลี่ยนหลังเพิ่ม ถ้าไม่เพิ่มก็เหมือนเดิมทุกอย่าง',
        'หน้าคำทำนายสั้นๆ มีการ์ดใหม่ ที่นั่งทั้งแปดของมองโกเลีย บอกว่าคุณอยู่ที่นั่งไหนจนถึงปีใหม่มองโกเลียครั้งหน้า',
      ],
    },
  },
  {
    date: '2026-12-23',
    en: {
      title: 'A new art from Burma: Mahabote',
      notes: [
        'Find out which of seven kinds of people you are, from the day of the week and the Burmese year you were born in.',
        'See the good days for starting something and the days to go slowly, in a Burmese calendar of their own.',
        'Year ahead can show your Burmese year, and Compatibility what old Burmese rhymes say about your two birth days.',
        'It’s switched off until you add it, from the card on Home or under “What to see”. If you combine the arts, adding it changes the answer on some days.',
      ],
    },
    th: {
      title: 'ศาสตร์ใหม่จากพม่า: มหาภูติ',
      notes: [
        'ดูว่าคุณเป็นคนแบบไหนในเจ็ดแบบ จากวันในสัปดาห์และปีพม่าที่เกิด',
        'มีปฏิทินพม่า บอกวันดีสำหรับเริ่มเรื่องใหม่และวันที่ควรค่อยเป็นค่อยไป',
        'หน้าดวง 12 เดือนบอกปีแบบพม่าของคุณ และหน้าดวงคู่บอกว่ากลอนเก่าของพม่าว่าวันเกิดของทั้งสองคนไว้อย่างไร',
        'ศาสตร์นี้ปิดไว้จนกว่าจะกดเพิ่ม จากการ์ดที่หน้าแรกหรือที่ “ดูดวงแบบไหน” ถ้ารวมทุกศาสตร์เป็นคำตอบเดียว เพิ่มแล้วคำตอบบางวันจะเปลี่ยน',
      ],
    },
  },
  {
    date: '2026-12-23',
    en: {
      title: 'Every lucky colour, on Home',
      notes: ['Tap “See every lucky colour” on Home to open the colours for work, money, love, health and more, with everyone’s for the day beside your own. You can share the day’s table as a picture from there.'],
    },
    th: {
      title: 'ดูสีมงคลครบทุกเรื่องได้ที่หน้าแรก',
      notes: ['กด “ดูสีมงคลครบทุกเรื่อง” ที่หน้าแรก จะเห็นสีเรื่องงาน เงิน ความรัก สุขภาพ และเรื่องอื่นๆ มีทั้งสีของวันนี้สำหรับทุกคนและสีตามวันเกิดคุณ แชร์ตารางเป็นรูปจากตรงนั้นได้เลย'],
    },
  },
  {
    date: '2026-12-23',
    en: {
      title: 'A simpler “What to see”',
      notes: ['There is now one “Everything” to choose. If newer arts are still off, it says how many are on, and one tap turns on the rest.'],
    },
    th: {
      title: 'หน้า “ดูดวงแบบไหน” เลือกง่ายขึ้น',
      notes: ['ตอนนี้มี “ทั้งหมด” ให้เลือกแค่อันเดียว ถ้ายังมีศาสตร์ใหม่ที่ไม่ได้เปิด จะบอกว่าเปิดอยู่กี่ศาสตร์ กดครั้งเดียวก็เปิดครบ'],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Four old arts rebuilt from their books',
      notes: [
        'Short readings now has the ancient Egyptian book of days, which says whether the morning, midday and evening are good, and the Babylonian list of lucky days with the work each month suits.',
        'The Eight Stars, from the old Turkic astrologers, tell you which direction to keep behind you when you set out.',
        'The Aztec day count tells you if you were born on a lucky day, and which day families waited for if not.',
      ],
    },
    th: {
      title: 'ศาสตร์โบราณอีก 4 เรื่องจากตำราเก่า',
      notes: [
        'หน้าคำทำนายสั้นๆ มีตำราวันดีของอียิปต์โบราณที่บอกว่าช่วงเช้า กลางวัน หรือเย็นดี และรายชื่อวันดีของชาวบาบิโลน พร้อมงานที่เหมาะกับแต่ละเดือน',
        'ดาวแปดดวงของชาวเติร์กบอกว่าเวลาออกเดินทางวันนี้ควรหันหลังให้ทิศไหน',
        'การนับวันของชาวแอซเท็กบอกว่าคุณเกิดในวันดีไหม และถ้าไม่ใช่ พ่อแม่สมัยนั้นจะรอวันไหน',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Chinese astrology: which years, the people around you, and couples',
      notes: [
        'Your Chinese reading now says which of the next twelve years suit love, money, work, study and moving, why, and what to do in them.',
        'It has a few lines on your mother, father, brothers and sisters, partner and children: what each tie brings and how to get on.',
        'With Chinese astrology chosen, Home and Today give a sentence of your own for the day, its best use, and the reasons for money, work and love. Some of those three marks may differ from before; the mark for the whole day is the same.',
        'Compatibility for couples shows your next twelve years side by side, the years good for both, and the months a Chinese family picks for the bride. The score hasn’t changed.',
        'Under Readings by subject, the Chinese line on family is new, so its mark may change for some people.',
      ],
    },
    th: {
      title: 'ดวงจีน: ปีไหนเด่นเรื่องอะไร คนรอบตัว และดวงคู่',
      notes: [
        'ดวงจีนบอกแล้วว่าใน 12 ปีข้างหน้า ปีไหนเด่นเรื่องความรัก เงิน งาน การเรียน และการย้ายที่ เพราะอะไร และน่าทำอะไร',
        'มีเรื่องแม่ พ่อ พี่น้อง แฟน และลูก บอกว่าแต่ละคนช่วยคุณเรื่องไหน และอยู่ด้วยกันอย่างไรให้ดี',
        'ถ้าเลือกดวงจีน หน้าแรกและหน้าวันนี้จะมีคำทำนายของคุณเอง พร้อมสิ่งที่เหมาะจะทำ และเหตุผลเรื่องเงิน งาน และความรัก ผลของ 3 เรื่องนี้อาจต่างจากเดิม ส่วนผลของทั้งวันยังเหมือนเดิม',
        'ดวงคู่ของแฟนหรือคู่ชีวิต ดู 12 ปีข้างหน้าของทั้งสองคนเทียบกันได้ มีปีที่ดีกับทั้งคู่ และเดือนแต่งงานตามธรรมเนียมจีน คะแนนยังเท่าเดิม',
        'หน้าดูทีละเรื่อง ส่วนครอบครัวของดวงจีนเขียนใหม่ ผลของบางคนจึงอาจเปลี่ยน',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Thai readings made to share',
      notes: [
        'Thai seven numbers now has all nine rows, with what each box and total means.',
        'New: the Thai life graph. See which parts of life are strong, which need care, and what this year is about. No birth time needed.',
        'Thai colours of the day show everyone’s colours beside yours, and say when a colour is lucky today but not for you. They name more shades too, such as gold, navy and black.',
        'The Thai year’s lucky and unlucky weekdays are on one card, with their dates.',
        'All four can be shared as a picture. Your name and birthday stay off it unless you tick them.',
      ],
    },
    th: {
      title: 'ดวงไทยแบบแชร์ง่าย',
      notes: [
        'เลข 7 ตัวมีครบทั้ง 9 แถวแล้ว พร้อมความหมายของแต่ละช่องและผลรวม',
        'เพิ่มกราฟชีวิต ดูว่าเรื่องไหนเด่น เรื่องไหนต้องดูแล และปีนี้เป็นปีของเรื่องอะไร ไม่ต้องรู้เวลาเกิด',
        'สีมงคลแบบไทยประจำวันวางสีของทุกคนคู่กับสีของคุณ และบอกด้วยว่าสีไหนดีวันนี้แต่ไม่ถูกโฉลกกับคุณ มีชื่อสีเพิ่มด้วย เช่น ทอง กรมท่า ดำ',
        'วันธงชัยและวันโลกาวินาศของปีอยู่ในหน้าเดียว พร้อมช่วงวันที่ที่ใช้ได้',
        'ทั้งสี่อย่างแชร์เป็นรูปได้ ชื่อและวันเกิดจะไม่อยู่ในรูป ถ้าไม่ได้ติ๊กไว้',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Korean astrology: your day, and when',
      notes: [
        'With Korean astrology chosen, Home and Today say what the day is about for you, what it suits, and why. Tomorrow and the week have it too.',
        'Your Korean reading has a new part: the years and months in the next ten when love, money, work and study tend to come up, with something to try in each. They are times to try things, not promises.',
        'In Together, the Korean card names good years for a couple to plan something, when the two of you share any.',
        'The money, work and love lines on a Korean day now go by your own chart, so some of them have changed.',
      ],
    },
    th: {
      title: 'ดวงเกาหลีบอกดวงรายวัน และปีที่แต่ละเรื่องจะเด่น',
      notes: [
        'ถ้าเลือกดูดวงเกาหลี หน้าแรกและหน้าวันนี้จะบอกว่าวันนั้นเด่นเรื่องอะไรสำหรับคุณ เหมาะจะทำอะไร และเพราะอะไร ดูของพรุ่งนี้และทั้ง 7 วันได้ด้วย',
        'ดวงเกาหลีแบบเต็มมีส่วนใหม่ บอกปีและเดือนในสิบปีข้างหน้าที่ความรัก เงิน งาน และการเรียนมักเด่นขึ้นมา พร้อมสิ่งที่น่าลองทำ แต่ไม่ได้รับรองว่าจะเกิดขึ้น',
        'หน้าดวงคู่ การ์ดเกาหลีบอกปีที่เหมาะจะวางแผนอะไรด้วยกัน ถ้ามีปีที่ตรงกัน',
        'เรื่องเงิน งาน และความรักของแต่ละวันแบบเกาหลี ตอนนี้ดูจากดวงของคุณเอง บางวันจึงเปลี่ยนไปจากเดิม',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Chinese good days that go by your birth animal, and a full calendar page',
      notes: [
        'A day that clashes with the animal year you were born in is no longer called good on Chinese Good days, and the strongest clashes are marked “Needs care”. Some days and best times change.',
        'For weddings, the app now asks whether the old almanac’s star of the day is one for marrying, so there are fewer good days. Under the wedding customs you can check your parents’ animals and see the months some families choose by the bride’s.',
        'The Chinese calendar page now shows whose birth years a day clashes with, the hours in three grades, which way to face for money and love, the next season marker and what the Thai calendar says of the day.',
        'Not sure of your birth time? Your Bazi reading now tells you what stays the same at any hour, and lets you try one as a guess. If you were born close to a change of hour, day or month, you can compare the two charts.',
      ],
    },
    th: {
      title: 'หาฤกษ์จีนดูตามปีเกิดของคุณ และปฏิทินจีนแบบเต็มวัน',
      notes: [
        'วันที่ชงกับปีเกิดของคุณจะไม่ขึ้นว่าเป็นวันดีในฤกษ์จีนแล้ว ถ้าชงแรงจะขึ้นว่าต้องระวัง บางวันและเวลาที่ดีที่สุดจึงเปลี่ยน',
        'งานแต่งดูด้วยว่าดาวประจำวันในปฏิทินเก่าเหมาะกับงานแต่งไหม วันดีจึงน้อยลง ในส่วนธรรมเนียมแต่งงานเช็กปีเกิดของพ่อแม่ได้ และดูเดือนที่บางครอบครัวเลือกตามปีเกิดของเจ้าสาวได้',
        'หน้าปฏิทินจีนบอกว่าวันไหนไม่เหมาะกับคนเกิดปีไหน แบ่งยามเป็นดี กลางๆ และควรเลี่ยง บอกทิศที่ควรหันหน้าเรื่องเงินและความรัก วันเปลี่ยนช่วงฤดูครั้งหน้า และปฏิทินไทยว่าวันนั้นเป็นอย่างไร',
        'ถ้าไม่แน่ใจเวลาเกิด หน้าดวงจีนบอกว่าเรื่องไหนเหมือนกันไม่ว่าเกิดกี่โมง และลองเลือกช่วงเวลาที่เดาไว้ได้ ถ้าเกิดใกล้ช่วงเปลี่ยนยาม เปลี่ยนวัน หรือเปลี่ยนเดือน ก็เทียบดวงสองแบบได้',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Seven more short readings from around the world',
      notes: [
        'Short readings has your animal in the Turkic year, which begins in spring, and your nature by the day of the week you were born, as the Akan of Ghana tell it.',
        'For today there is the Zoroastrian name of the day, Bénin’s nine-day count, tonight’s moon in Hawaiʻi, the old Chechen and Ingush week, and an Iranian way to make a wish on the new moon.',
        'You can now pick one part of the world on that page, and your own cultures come first.',
      ],
    },
    th: {
      title: 'คำทำนายสั้นๆ จากทั่วโลกเพิ่มอีก 7 เรื่อง',
      notes: [
        'หน้าคำทำนายสั้นๆ มีปีนักษัตรของชาวเติร์กที่ขึ้นปีใหม่ในฤดูใบไม้ผลิ และนิสัยตามวันเกิดในสัปดาห์แบบชาวอาคันในกานา',
        'ส่วนของวันนี้มีชื่อวันในปฏิทินโซโรอัสเตอร์ การนับ 9 วันของเบนิน คืนของดวงจันทร์ในฮาวาย วันในสัปดาห์แบบเก่าของชาวเชเชนและอินกุช และวิธีขอพรกับจันทร์เสี้ยวแรกของอิหร่าน',
        'เลือกดูทีละแถบของโลกได้แล้ว และเรื่องจากตำราที่คุณเลือกจะขึ้นก่อน',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'A new Japanese art: Sukuyō moon stations',
      notes: [
        'See what kind of tie you have with a partner, friend or workmate, and one thing to do about it.',
        'See what each day is for you: travel, study, friends, big plans or rest.',
        'It’s switched off until you add it, from the card on Home or under “What to see”. Nothing else you see changes.',
      ],
    },
    th: {
      title: 'ศาสตร์ใหม่จากญี่ปุ่น ซูกูโย ดาว 27 กลุ่ม',
      notes: [
        'ดูว่าคุณกับแฟน เพื่อน หรือเพื่อนร่วมงานเป็นคู่แบบไหน และมีอะไรที่ลองทำได้',
        'ดูว่าแต่ละวันเหมาะกับอะไรสำหรับคุณ เดินทาง เรียน เจอเพื่อน ทำเรื่องใหญ่ หรือพัก',
        'ตอนนี้ยังปิดอยู่จนกว่าจะกดเพิ่ม ที่การ์ดในหน้าแรกหรือที่ “ดูดวงแบบไหน” อย่างอื่นที่เห็นเหมือนเดิม',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Festival colours for your wallpaper, and a birthday reminder',
      notes: [
        'Lucky wallpaper can use the colours of a festival, or of a day of the week in Cambodia, England or Persia. No birth date needed.',
        'Three new wallpaper patterns: dots, four-leaf clovers and swallows.',
        'Reminders can tell you a week before your birthday that a new year of your own is about to start. It is off until you turn it on.',
        'If you follow a people for its customs only, its festivals no longer come to your reminders by themselves. Tick the box under Festivals on the Reminders page to get them.',
      ],
    },
    th: {
      title: 'วอลเปเปอร์สีเทศกาล และเตือนก่อนวันเกิด',
      notes: [
        'วอลเปเปอร์สีมงคลเลือกสีของเทศกาล หรือสีประจำวันแบบกัมพูชา อังกฤษ และเปอร์เซียได้แล้ว ไม่ต้องใส่วันเกิด',
        'มีลายใหม่ 3 ลาย คือ จุด ใบโคลเวอร์สี่แฉก และนกนางแอ่น',
        'แจ้งเตือนมีข้อใหม่ เตือนก่อนวันเกิด 1 สัปดาห์ว่าดวงปีใหม่ของคุณกำลังจะเริ่ม ถ้าอยากใช้ต้องเปิดเอง',
        'ถ้าติดตามชาติไหนไว้เฉพาะความเชื่อ เทศกาลของชาตินั้นจะไม่ขึ้นในแจ้งเตือนเองแล้ว อยากให้เตือน ให้ติ๊กใต้ข้อเทศกาลในหน้าแจ้งเตือน',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Your Thai chart says more about you',
      notes: [
        'Each planet now has one clear conclusion: how strong it is and which part of your life it stands in, read together. Some results you have seen before may read differently.',
        'Your life chapter also shows the shorter stretch you are in now, whether it is an easy one for you, and how long until the chapter changes.',
        'If another site shows you a different rising sign or planet, the chart says why and puts both side by side.',
      ],
    },
    th: {
      title: 'ดวงไทยบอกเรื่องของคุณได้มากขึ้น',
      notes: [
        'ดาวแต่ละดวงมีข้อสรุปเดียว โดยดูทั้งกำลังของดาวและเรื่องในชีวิตที่ดาวอยู่ คำทำนายบางข้อที่เคยเห็นอาจเปลี่ยนไป',
        'ช่วงชีวิตบอกช่วงสั้นๆ ที่อยู่ตอนนี้ด้วย ว่าเป็นช่วงที่ง่ายสำหรับคุณไหม และอีกนานแค่ไหนช่วงชีวิตจะเปลี่ยน',
        'ถ้าเว็บอื่นบอกลัคนาหรือดาวไม่ตรงกับแอป มีคำอธิบายให้ พร้อมเทียบทั้งสองแบบ',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Prayers, vows, numbers and directions from around the world',
      notes: [
        'Chants has seven prayers from Tibet, Sri Lanka, Burma, Japan, India and Ireland. Each says what it means and whether anyone may say it. They wait in a closed line below the Thai chants, unless you chose or follow those peoples.',
        'My vows tells how people in ten places say thank you when a wish comes true.',
        'Lucky numbers can tell you what a number means elsewhere, such as 13 in Britain and 17 in Italy, and shows the weekday colours of Cambodia and of an old Persian poem. Your Thai result stays the same.',
        'After the compass reads your home, open “This direction in other traditions” to see what eight other peoples say of that side.',
      ],
    },
    th: {
      title: 'บทสวด การขอบคุณ ตัวเลข และทิศ จากหลายที่ในโลก',
      notes: [
        'หน้าบทสวดมนต์มีบทจากทิเบต ศรีลังกา พม่า ญี่ปุ่น อินเดีย และไอร์แลนด์เพิ่ม 7 บท บอกความหมายและบอกว่าใครสวดได้บ้าง อยู่ในหัวข้อพับใต้บทสวดไทย ถ้าเลือกหรือติดตามชาตินั้นไว้ บทจะขึ้นมาอยู่ก่อน',
        'หน้าบนไว้ แก้บน เล่าว่าคนอีก 10 ที่ขอบคุณอย่างไรเวลาสมหวัง',
        'หน้าเบอร์มงคลบอกได้ว่าเลขนั้นที่อื่นเชื่อกันอย่างไร เช่น 13 ที่อังกฤษ และ 17 ที่อิตาลี มีสีประจำวันของกัมพูชาและของบทกวีเปอร์เซียเก่าด้วย ผลแบบไทยยังเหมือนเดิม',
        'หลังวัดทิศบ้านด้วยเข็มทิศแล้ว เปิด “ทิศนี้ในความเชื่ออื่น” ดูได้ว่าอีก 8 ที่พูดถึงทิศนั้นไว้อย่างไร',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Thai good days for each month',
      notes: [
        'A new tab beside Good days lists the best days of each month for a new car, a wedding, a new home, opening a shop or a haircut, with the time to do it.',
        'In Thai astrology, the grade, the reason and the best time of a day now always agree. Some days have a different grade than before, and a few more are good.',
        'The best time is always between 07:00 and 21:00.',
        'If some websites call a day good and many books say to avoid it, the app tells you.',
      ],
    },
    th: {
      title: 'ฤกษ์ดีของแต่ละเดือน',
      notes: [
        'มีแท็บใหม่ข้างหน้าหาฤกษ์ รวมวันดีของแต่ละเดือนสำหรับออกรถ แต่งงาน ขึ้นบ้านใหม่ เปิดร้าน และตัดผม พร้อมเวลา',
        'ฤกษ์แบบไทย ผลของวัน เหตุผล และเวลาดีที่สุดตรงกันเสมอแล้ว บางวันผลจึงไม่เหมือนเดิม และมีวันดีเพิ่มขึ้นเล็กน้อย',
        'เวลาดีที่สุดอยู่ระหว่าง 07:00–21:00 น. เสมอ',
        'วันไหนที่บางเว็บว่าดี แต่ตำราหลายเล่มให้เลี่ยง แอปจะบอกให้รู้',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Indian special days, more charts, and how it differs from Thai astrology',
      notes: [
        'The Indian calendar lists the month’s special days, such as the days people buy gold or start saving, with their hours.',
        'Good days counts these days too, so some Indian days may now be marked better than before, or worse for loans and lawsuits.',
        'Your Indian reading has four more charts, for home, children, parents and study.',
        'A short box says how Indian astrology differs from Thai astrology, and what each is good for.',
        'Some couples who scored 0 on “Health and children” in the Indian match are now told an old rule sets it aside. The points stay the same.',
      ],
    },
    th: {
      title: 'วันพิเศษแบบอินเดีย ผังดวงเพิ่ม และดวงอินเดียต่างจากดวงไทยยังไง',
      notes: [
        'ปฏิทินอินเดียบอกวันพิเศษของเดือนพร้อมเวลา เช่น วันที่นิยมซื้อทองหรือเริ่มเก็บเงิน',
        'หน้าหาฤกษ์นับวันพิเศษพวกนี้ด้วย วันแบบอินเดียบางวันจึงอาจดีขึ้นกว่าเดิม หรือต้องระวังขึ้นถ้าเป็นเรื่องกู้เงินและฟ้องร้อง',
        'ดวงอินเดียมีผังเพิ่มอีก 4 ผัง คือบ้าน เด็กๆ พ่อแม่ และการเรียน',
        'มีกล่องสั้นๆ บอกว่าดวงอินเดียต่างจากดวงไทยยังไง และแต่ละดวงเหมาะจะใช้ดูอะไร',
        'บางคู่ที่เคยได้ 0 คะแนนเรื่องสุขภาพและลูกในดวงคู่แบบอินเดีย ตอนนี้แอปบอกว่าตำราเก่ายกเว้นให้ คะแนนยังเท่าเดิม',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Your birthday and your age around the world',
      notes: [
        'Your birthday now shows what goes with your day or month elsewhere: your animal in Burma, your birthstone, your birth flower and the flower of your month in China.',
        'The clash-year page has ages to take care in China, Korea, Vietnam, Tibet, Kazakhstan, Rome and Greece. They are in a fold, so your own answer still comes first.',
        'At the bottom of that page are ages people celebrate, such as 60 and 77, with the date of your next one.',
        'Seen the Japanese ranking of 366 birthdays? Your birthday explains where it comes from.',
      ],
    },
    th: {
      title: 'วันเกิดและอายุของคุณ ที่อื่นเชื่อว่าอย่างไร',
      notes: [
        'หน้าพระประจำวันเกิดมีความเชื่อของที่อื่นแล้ว ทั้งสัตว์ประจำวันเกิดแบบพม่า อัญมณีและดอกไม้ประจำเดือนเกิด และดอกไม้ประจำเดือนของจีน',
        'หน้าปีชงและเบญจเพสมีอายุที่ควรดูแลตัวเองของจีน เกาหลี เวียดนาม ทิเบต คาซัคสถาน โรมัน และกรีก พับเก็บไว้ คำตอบของคุณยังขึ้นก่อนเหมือนเดิม',
        'ท้ายหน้านั้นมีอายุที่ฉลองกันทั่วโลก เช่น 60 และ 77 พร้อมบอกว่าอายุต่อไปของคุณคือวันไหน',
        'เคยเห็นอันดับวันเกิดดวงดีของญี่ปุ่นทั้ง 366 วันไหม หน้าพระประจำวันเกิดบอกไว้ว่ามาจากไหน',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Festivals from around the world',
      notes: [
        'Festivals and offerings has 69 more festivals, from the Burmese New Year to Mexico’s Day of the Dead. They are folded by region at the end of the list. Each says what it is for, what people do and an easy way to join in.',
        'Want one people’s festivals on your Today page and in your reminders? Open a festival and press the button at the end to always show its customs.',
        'Some festivals have no exact day yet. They say “about” when, and stay out of reminders.',
      ],
    },
    th: {
      title: 'เทศกาลจากทั่วโลก',
      notes: [
        'หน้าเทศกาลและของไหว้มีเทศกาลเพิ่มอีก 69 งาน ตั้งแต่สงกรานต์พม่าไปจนถึงวันแห่งคนตายของเม็กซิโก พับไว้ตามภูมิภาคท้ายรายการ แต่ละงานบอกว่าเป็นวันอะไร ทำอะไรกัน และเริ่มแบบง่ายๆ ได้ยังไง',
        'อยากเห็นเทศกาลของชาติไหนในหน้าวันนี้และในการเตือน เปิดเทศกาลนั้นแล้วกดปุ่มท้ายหน้าเพื่อให้แสดงเสมอ',
        'บางเทศกาลยังไม่มีวันที่แน่นอน จะบอกว่าราวช่วงไหน และไม่อยู่ในการเตือน',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Korean lucky days, couples and careful years',
      notes: [
        'Korea has lucky days that go by your age. They now count in the Korean answer on Good days and Today, and the Korean calendar marks them, so some days get a better or a lower mark than before.',
        'Together says what each of you is to the other, and what one has that the other is short of. Korean scores move by a few points.',
        'Korean astrology has its own lucky colours, numbers and direction.',
        'A new card tells you when your three careful years are, what to do in them, and what this year and next are for your birth animal. It is under Short readings and in Year ahead.',
      ],
    },
    th: {
      title: 'วันดีแบบเกาหลี ดวงคู่ และสามปีที่ต้องระวัง',
      notes: [
        'เกาหลีมีวันดีที่ดูตามอายุ ตอนนี้ใช้ในคำตอบของดวงเกาหลีทั้งหน้าหาฤกษ์และหน้าวันนี้ และปฏิทินเกาหลีมีป้ายบอก บางวันจึงดีขึ้นหรือลดลงจากเดิม',
        'ดวงคู่บอกว่าแต่ละคนเป็นอะไรให้อีกฝ่าย และใครมีอะไรที่อีกคนขาด คะแนนฝั่งเกาหลีขยับเล็กน้อย',
        'ดวงเกาหลีมีสีมงคล เลข และทิศของตัวเองแล้ว',
        'มีการ์ดใหม่บอกว่าสามปีที่ต้องระวังของคุณคือปีไหน ควรทำอะไร และปีนี้กับปีหน้าเป็นอย่างไรสำหรับปีนักษัตรของคุณ อยู่ในหน้าคำทำนายสั้นๆ และหน้าดวง 12 เดือน',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Places to ask for something, round the world',
      notes: [
        'Places to pray has 32 new places, from a temple in Vietnam where traders “borrow” money from a goddess to a wishing mountain in Mongolia. Most wait in the closed line at the end of the list.',
        'Statues, stones and streets that people touch for luck have a heading of their own, “Lucky spots”. The Trevi Fountain and the Wall Street bull are there.',
        'A new topic, “Ask for anything”, shows the places known for granting any wish.',
      ],
    },
    th: {
      title: 'ที่ขอพรจากทั่วโลก',
      notes: [
        'หน้าที่ขอพรมีที่ใหม่ 32 แห่ง เช่น ศาลเจ้าแม่ในเวียดนามที่คนค้าขายไป “ยืมเงิน” และภูเขาขอพรในมองโกเลีย ส่วนใหญ่อยู่ในแถบที่พับไว้ท้ายรายการ',
        'รูปปั้น ก้อนหิน และถนนที่คนไปจับเอาโชค แยกไว้ใต้หัวข้อ “จุดเสริมดวง” มีทั้งน้ำพุเทรวีและกระทิงวอลล์สตรีต',
        'มีเรื่องใหม่ให้เลือกคือ “ขอได้ทุกเรื่อง” รวมที่ที่เชื่อกันว่าขออะไรก็ได้',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Charms and home customs from around the world',
      notes: [
        'At the end of Charms, open “From the rest of the world”: Tibetan wind horse flags, a Chilean pig with three legs, worry dolls from Guatemala and more. Lucky home has new customs too, such as bread and salt for a new home.',
        'Charms has a search box. Type a thing, a wish or a country, such as cat, exam or Norway.',
        'Lucky home now says that your good directions come from Chinese feng shui.',
      ],
    },
    th: {
      title: 'เครื่องรางและความเชื่อเรื่องบ้านจากทั่วโลก',
      notes: [
        'ท้ายหน้าเครื่องราง กดเปิด “ดูความเชื่อจากที่อื่นในโลก” มีธงม้าลมทิเบต หมูดินเผาสามขาจากชิลี ตุ๊กตาฝากกังวลจากกัวเตมาลา และอื่นๆ หน้าบ้านมงคลก็มีเพิ่ม เช่น ขนมปังกับเกลือสำหรับบ้านใหม่',
        'หน้าเครื่องรางมีช่องค้นหาแล้ว พิมพ์สิ่งของ เรื่องที่อยากขอ หรือชื่อประเทศได้ เช่น แมว สอบ นอร์เวย์',
        'หน้าบ้านมงคลบอกชัดแล้วว่าทิศดีของคุณมาจากฮวงจุ้ยจีน',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Dreams and signs from around the world',
      notes: [
        'Open the closed line on a dream, a sign or a mole to read what ancient Greeks, Hawaiians, Vietnamese, Russians and many other peoples say, and where it was written down.',
        'There are 30 new signs, three new dreams (bread, a kite and a window) and three more ways to undo bad luck.',
        'What you saw before is still in the same place.',
      ],
    },
    th: {
      title: 'ทำนายฝันและลางจากทั่วโลก',
      notes: [
        'กดบรรทัดที่พับไว้ในฝัน ลาง หรือไฝแต่ละข้อ จะเห็นว่าชาวกรีกโบราณ ฮาวาย เวียดนาม รัสเซีย และอีกหลายชาติเชื่อว่าอย่างไร พร้อมบอกที่มา',
        'มีลางใหม่ 30 ข้อ ฝันใหม่ 3 เรื่อง คือ ขนมปัง ว่าว และหน้าต่าง และวิธีแก้โชคร้ายเพิ่มอีก 3 วิธี',
        'เรื่องที่เคยอ่านยังอยู่ที่เดิม',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Bazi: a better helping element and fairer years',
      notes: [
        'Your Chinese lucky colours may change. The app now looks at the season you were born in and at how firmly your own element stands in the chart. For example, many people born in winter now get Fire, so red and pink. If yours changed, the app tells you why, once.',
        'Some charts can be read in two ways. For those the app now shows both, with the colours of each.',
        'Each year is now read together with the ten years around it, and far fewer years are marked “needs care”. The three years ahead end with your next good year.',
        'Good days and Year ahead follow the new answer, so some days and months change too. Korean Saju stays as it was.',
      ],
    },
    th: {
      title: 'ดวงจีนดูธาตุที่ช่วยคุณละเอียดขึ้น และบอกปีดีปีที่ต้องระวังได้พอดีขึ้น',
      notes: [
        'สีมงคลจีนของคุณอาจเปลี่ยน เพราะแอปดูฤดูเกิดและดูด้วยว่าธาตุประจำตัวแข็งแค่ไหน เช่น หลายคนที่เกิดหน้าหนาวจะได้ธาตุไฟ คือสีแดงและชมพู ถ้าของคุณเปลี่ยน แอปจะบอกเหตุผลให้หนึ่งครั้ง',
        'บางดวงดูได้สองทาง ตอนนี้แอปบอกทั้งสองทาง พร้อมสีของแต่ละทาง',
        'แต่ละปีดูคู่กับช่วงสิบปีที่อยู่แล้ว ปีที่ขึ้นว่าต้องระวังจึงน้อยลงมาก และท้ายเรื่องสามปีข้างหน้ามีบอกว่าปีที่ดีปีต่อไปคือปีไหน',
        'หาฤกษ์และดวง 12 เดือนใช้ธาตุใหม่นี้ด้วย บางวันและบางเดือนจึงเปลี่ยน ส่วนดวงเกาหลียังเหมือนเดิม',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'When Rahu, Saturn and Jupiter move',
      notes: [
        'A new page under More gives the dates these planets change sign, which part of your life each one turns to and what to do.',
        'It also says why another site may give a different date, and shows both sets side by side.',
        'Home tells you when a move is near.',
      ],
    },
    th: {
      title: 'ราหูย้าย เสาร์ย้าย พฤหัสย้าย วันไหน',
      notes: [
        'มีหน้าใหม่ในเมนูเพิ่มเติม บอกวันที่ดาวย้ายราศี มีผลกับเรื่องไหนของคุณ และควรทำอะไร',
        'บอกด้วยว่าทำไมบางเว็บบอกวันไม่ตรงกัน และเทียบให้ดูทั้งสองแบบ',
        'ใกล้วันดาวย้าย หน้าแรกจะมีการ์ดบอก',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'More of the Maya day count',
      notes: [
        'Short readings has more on your day in the Maya count: what its number adds, what other daykeepers say, and love, work, money and family where they say something.',
        'New cards show what people do on today’s Maya day, the next days they use for a journey, an apology or a proposal, and what kind of year it is.',
        'Four Maya day names are spelled differently in Thai. Nobody’s day has changed.',
      ],
    },
    th: {
      title: 'ปฏิทินของชาวมายามีให้อ่านมากขึ้น',
      notes: [
        'หน้าคำทำนายสั้นๆ มีเรื่องวันเกิดในปฏิทินของชาวมายาให้อ่านเพิ่ม ทั้งเลขของวัน คำบอกเล่าของผู้ดูแลปฏิทินคนอื่น และเรื่องความรัก การงาน การเงิน ครอบครัวในวันที่มีคนเล่าไว้',
        'มีการ์ดใหม่บอกว่าวันนี้ในปฏิทินของชาวมายาผู้คนทำอะไร วันไหนเหมาะกับเดินทาง ขอโทษ หรือสู่ขอ และปีนี้เป็นปีแบบไหน',
        'ชื่อวันของชาวมายา 4 ชื่อสะกดใหม่ คือ คาเม อัฆ อัฆมัก และอัฆปู ส่วนวันของแต่ละคนยังเหมือนเดิม',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Zi Wei: compare two charts, and more for couples',
      notes: [
        'If you were born close to a change of hour, just before midnight or in an extra Chinese month, Zi Wei shows your two possible charts side by side. Choose the one that sounds like you and the rest of Zi Wei follows it.',
        'Compatibility now counts the main Zi Wei stars you both have, so some scores go up a little.',
        'It also shows the ten years each of you is in, with something the two of you can do.',
      ],
    },
    th: {
      title: 'จื่อเวยเทียบดวงได้สองแบบ และดูดวงคู่ได้ละเอียดขึ้น',
      notes: [
        'ถ้าเวลาเกิดคาบเกี่ยวสองช่วง เกิดก่อนเที่ยงคืนไม่นาน หรือเกิดในเดือนที่ปฏิทินจีนเพิ่มเข้ามา จื่อเวยจะเทียบดวงทั้งสองแบบให้ดู เลือกแบบที่เหมือนคุณ แล้วจื่อเวยทุกหน้าจะใช้แบบนั้น',
        'ดวงคู่ดูดาวหลักของจื่อเวยที่ทั้งสองคนมีเหมือนกันด้วย คะแนนของบางคู่จึงเพิ่มขึ้นเล็กน้อย',
        'มีช่วงสิบปีของแต่ละคนให้ดูคู่กัน พร้อมคำแนะนำที่ทำได้ทั้งสองคน',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Northern Thai customs in Good days',
      notes: [
        'If your family follows northern customs, choose Northern in Settings. Good days then rules out the days the north keeps free of celebrations, and gives Chiang Mai’s wedding days a little extra. Many of your results will change. Leave it off and they stay as they are.',
        'The calendars mark those days too, once you’ve chosen the north.',
        'When you choose a day for a cremation, the app says if northern calendars leave that day free of cremations. It doesn’t change any rating.',
      ],
    },
    th: {
      title: 'หาฤกษ์ตามธรรมเนียมเหนือได้แล้ว',
      notes: [
        'ถ้าที่บ้านถือธรรมเนียมเหนือ เลือกภาคเหนือในหน้าตั้งค่า หน้าหาฤกษ์จะตัดวันที่ทางเหนือเว้นงานมงคลออก และเพิ่มคะแนนให้วันแต่งงานตามปฏิทินเชียงใหม่เล็กน้อย ผลจะเปลี่ยนหลายวัน ถ้าไม่เลือก ผลเหมือนเดิม',
        'พอเลือกภาคเหนือแล้ว ปฏิทินจะบอกวันที่เว้นงานมงคลด้วย',
        'เวลาหาวันฌาปนกิจ แอปจะบอกถ้าปฏิทินเหนือเว้นพิธีฌาปนกิจวันนั้น ไม่คิดเป็นคะแนน',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Old European moon days in Short readings',
      notes: [
        'See what the medieval moon book says about your birth day, and what people in Lithuania and Latvia said about the Moon you were born under.',
        'Three new cards for today need no birth details: the moon book with last night’s dream, good days from an old Greek poem, and the dates medieval calendars called unlucky.',
        'They stand alone. Your Today answer and good days stay the same.',
      ],
    },
    th: {
      title: 'ดูวันจากดวงจันทร์แบบยุโรปโบราณ ในคำทำนายสั้นๆ',
      notes: [
        'ดูว่าตำราดวงจันทร์ของยุโรปยุคกลางพูดถึงวันเกิดของคุณว่าอย่างไร และคนลิทัวเนียกับลัตเวียพูดถึงคนที่เกิดข้างขึ้นข้างแรมไว้แบบไหน',
        'มีของวันนี้อีก 3 เรื่อง ไม่ต้องใส่วันเกิด คือตำราดวงจันทร์พร้อมเรื่องฝันเมื่อคืน วันดีจากบทกวีกรีกโบราณ และวันที่ปฏิทินยุโรปยุคกลางถือว่าไม่ค่อยดี',
        'ดูแยกเป็นเรื่องๆ คำตอบหน้าวันนี้และการหาฤกษ์ยังเหมือนเดิม',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Indian readings that are more about you',
      notes: [
        'The first line now says what this stretch of your life is about and until when, and the reading lists the next three stretches with their months.',
        'Saturn’s seven and a half slower years now say how heavy they are by your own chart, and when you get a rest from them.',
        'Your special strengths say how rare they are and which years they show most.',
        'If being born five minutes earlier or later would change your chart, the reading tells you.',
        'Some Indian months in Year ahead may be marked better or worse than before, because your own chart now counts.',
      ],
    },
    th: {
      title: 'คำทำนายดวงอินเดียที่เป็นเรื่องของคุณมากขึ้น',
      notes: [
        'บรรทัดแรกบอกว่าช่วงนี้เป็นเรื่องอะไรและถึงเมื่อไร และมีสามช่วงถัดไปพร้อมเดือนที่เริ่ม',
        'ช่วงเจ็ดปีครึ่งของดาวเสาร์บอกว่าหนักหรือเบาในดวงคุณ และได้พักช่วงไหน',
        'จุดเด่นในดวงบอกว่ามีคนเหมือนคุณมากแค่ไหน และเห็นผลชัดที่สุดปีไหน',
        'ถ้าเวลาเกิดเร็วหรือช้าไป 5 นาทีแล้วดวงเปลี่ยน แอปจะบอกให้รู้',
        'ดวง 12 เดือนแบบอินเดียบางเดือนอาจดีขึ้นหรือต้องระวังกว่าเดิม เพราะตอนนี้ดูจากดวงของคุณเองด้วย',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Follow a people’s customs without its fortune telling',
      notes: [
        'Under “What to see”, open “Customs only” and tick a people, such as Japanese. Its festivals, charms and signs join your pages, and its festivals come to your reminders too. Your readings stay the same.',
        'What comes from other parts of the world now waits in one closed line at the end of a list. Tap it to look.',
      ],
    },
    th: {
      title: 'ดูความเชื่อของชาติอื่นได้ โดยไม่ต้องดูดวงแบบนั้น',
      notes: [
        'เปิด “เฉพาะความเชื่อและเทศกาล” ใน “ดูดวงแบบไหน” แล้วเลือกชาติที่สนใจ เช่น ญี่ปุ่น จะเห็นเทศกาล เครื่องราง และลางบอกเหตุของชาตินั้นเพิ่ม เทศกาลจะขึ้นในการเตือนด้วย ส่วนคำทำนายเหมือนเดิม',
        'ความเชื่อจากที่อื่นในโลกพับไว้ท้ายรายการ กดเปิดดูได้',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'More from Japan: lucky days, a lucky direction and couples',
      notes: [
        'The Calendar lists the next lucky days in Japan for a new wallet, a lottery ticket or opening a shop. Choose Japan’s dates to see it.',
        'On the page for Setsubun, 3 February 2027, an arrow shows which way to face while you eat the lucky sushi roll. It can turn with your phone’s compass.',
        'Your birthday now has the Buddha who looks after your birth year in Japan.',
        'For couples, family and friends, Nine Star Ki shows what the year is like for each of you and which directions suit you both. Your scores stay the same.',
      ],
    },
    th: {
      title: 'เพิ่มเรื่องญี่ปุ่น: วันดี ทิศมงคล และดวงคู่',
      notes: [
        'ปฏิทินบอกวันดีแบบญี่ปุ่นที่ใกล้จะถึง สำหรับซื้อกระเป๋าเงิน ซื้อลอตเตอรี่ หรือเปิดร้าน เลือกดูวันที่แบบญี่ปุ่นแล้วจะเห็น',
        'หน้าวันเซ็ตสึบุน 3 ก.พ. 2570 มีลูกศรบอกว่าต้องหันไปทางไหนตอนกินซูชิม้วนนำโชค ใช้เข็มทิศในโทรศัพท์ได้ด้วย',
        'หน้าวันเกิดมีพระประจำปีเกิดแบบญี่ปุ่นแล้ว',
        'ดวงคู่แบบเก้าดาวบอกว่าปีนี้ของแต่ละคนเป็นช่วงแบบไหน และทิศไหนดีกับทั้งคู่ คะแนนยังเท่าเดิม',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Korean Saju starts with your birth day',
      notes: [
        'Korea counts sixty kinds of birth day. Yours now has a portrait of its own: how people see you, what you are like at home, your gift, and one thing to try.',
        'Your marker stars now say what each one is good for and what to watch.',
        'The Saju reading is in a new order. Your chart and your easy and hard years are the same as before.',
      ],
    },
    th: {
      title: 'ซาจูเริ่มจากวันเกิดของคุณ',
      notes: [
        'เกาหลีแบ่งวันเกิดเป็นหกสิบแบบ วันของคุณมีคำบรรยายของตัวเองแล้ว บอกว่าคนมองคุณอย่างไร อยู่บ้านเป็นคนแบบไหน จุดเด่นคืออะไร และมีอะไรให้ลองทำ',
        'ดาวประจำตัวบอกด้วยว่าเหมาะจะใช้กับเรื่องไหน และต้องระวังอะไร',
        'คำทำนายซาจูเรียงลำดับใหม่ ส่วนผังดวง ปีที่ดี และปีที่ต้องระวังยังเหมือนเดิม',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'More help for your home, condos and rented rooms included',
      notes: [
        'Feng shui now gives one answer on where to sleep, on every page. For some older homes the bedroom it names has changed.',
        'Put your kitchen on the plan to see how the stove suits you. It starts with safety, and a fitted stove can stay where it is.',
        'Two people in one bed? Choose the other person on the bedroom card for one way to point the bed.',
        'Tell the house chart if you rent, live in one room or keep the balcony shut. You then only see things you can really do.',
        'Open “What is outside” to add the views, water and tall buildings around your home and read what they mean.',
        'If your home’s luck is on pause, the house chart says until which year.',
      ],
    },
    th: {
      title: 'ฮวงจุ้ยบ้านละเอียดขึ้น คอนโดกับห้องเช่าก็ใช้ได้',
      notes: [
        'ฮวงจุ้ยบอกที่นอนตรงกันทุกหน้าแล้ว บ้านเก่าบางหลังห้องนอนที่แนะนำจะเปลี่ยนไป',
        'ใส่ห้องครัวลงในผัง แล้วดูว่าเตาเข้ากับคุณไหม แอปบอกเรื่องความปลอดภัยก่อน เตาที่ติดตั้งแล้วไม่ต้องย้าย',
        'ถ้านอนเตียงเดียวกันสองคน เลือกชื่ออีกคนในการ์ดห้องนอน แอปจะบอกทิศหัวเตียงที่ใช้ได้ทั้งคู่',
        'บอกแอปได้ว่าเช่าอยู่ อยู่ห้องเดียว หรือแทบไม่เปิดระเบียง คำแนะนำจะเหลือแค่ข้อที่ทำได้จริง',
        'เปิด "นอกบ้านมีอะไร" แล้วใส่วิว น้ำ และตึกสูงรอบบ้าน เพื่อดูว่าดีเรื่องอะไร',
        'ถ้าเรื่องเงินหรือเรื่องการนอนของบ้านพักตัวอยู่ ผังบ้านจะบอกว่าถึงปีไหน',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Zi Wei reads your birth, ten years and year together',
      notes: [
        'Your year now says where the same luck, or the same snag, comes twice. The verdict on some years has changed.',
        'Love, work and money each have a line for this year and next.',
        'Above the board you can go back or forward to any year and month. Under it, the year you chose is told area by area.',
        'Tap a box to see what helps there, what can get in the way and one thing to do.',
      ],
    },
    th: {
      title: 'จื่อเวยอ่านดวงเกิด ช่วงสิบปี และปีรวมกันแล้ว',
      notes: [
        'ดวงปีบอกแล้วว่าเรื่องไหนดีสองต่อ และเรื่องไหนอาจติดขัดสองต่อ คำทำนายของบางปีจะเปลี่ยนไป',
        'ความรัก งาน และเงินมีคำทำนายของปีนี้และปีหน้าแยกกัน',
        'กดปุ่มเหนือผังเพื่อย้อนหรือเลื่อนไปปีและเดือนอื่นได้ ใต้ผังมีคำทำนายของปีที่เลือกทีละเรื่อง',
        'กดช่องในผังจะเห็นว่าอะไรช่วย อะไรอาจทำให้ติดขัด และควรทำอะไร',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'A daily reading that is your own, and tomorrow and the week',
      notes: [
        'Your day on Home and Today now has a line each for money, work and love, and the wording changes from day to day. The day’s mark is the same as before.',
        'With Thai astrology and your birth time, the day is read from where the Moon is in your own chart. The card says why, and the full reasons are one tap away.',
        'Tap Tomorrow or 7 days to look ahead. From 18:00, Home also shows tomorrow’s lucky colour.',
      ],
    },
    th: {
      title: 'ดวงรายวันของคุณเอง ดูของพรุ่งนี้และทั้งสัปดาห์ได้',
      notes: [
        'ดวงวันนี้ในหน้าแรกและหน้าวันนี้ แยกบอกเรื่องเงิน งาน และความรักแล้ว ข้อความเปลี่ยนไปตามวัน ส่วนผลว่าเป็นวันดีหรือวันที่ต้องระวังยังเหมือนเดิม',
        'ถ้าดูแบบโหราศาสตร์ไทยและใส่เวลาเกิดไว้ จะดูจากตำแหน่งดวงจันทร์ในดวงของคุณเอง พร้อมบอกว่าทำไม กดดูเหตุผลเต็มๆ ได้',
        'กด “พรุ่งนี้” หรือ “7 วัน” เพื่อดูล่วงหน้า ตั้งแต่ 18:00 น. หน้าแรกจะบอกสีมงคลของพรุ่งนี้ด้วย',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Better Indian good days, the day’s hours, and your own town',
      notes: [
        'Indian Good days now looks at the hour you would use, not only at sunrise. Some results you have seen will change, most of all for weddings, moving house and business.',
        'Weddings and house-warmings are no longer called good in the months when Indian custom says to wait.',
        'Pick a day in the Indian calendar to see when to start something important, when to wait, and what each stretch of the day is good for.',
        'Choose “Where I live now” under Times for on Today, or under Place in the Indian calendar. Today, the Indian calendar and Good days then use that town’s hours. Your birth place stays as it is.',
      ],
    },
    th: {
      title: 'ฤกษ์อินเดียดูตามเวลาที่ใช้จริง มีแถบเวลาทั้งวัน และเลือกเมืองที่อยู่ได้',
      notes: [
        'หาฤกษ์แบบอินเดียดูจากเวลาที่จะใช้จริงแล้ว เดิมดูแค่ตอนพระอาทิตย์ขึ้น ผลบางวันที่เคยเห็นจะเปลี่ยน โดยเฉพาะงานแต่ง ย้ายบ้าน และธุรกิจ',
        'เดือนที่ธรรมเนียมอินเดียให้รอ จะไม่ขึ้นว่าเป็นวันดีสำหรับงานแต่งและขึ้นบ้านใหม่แล้ว',
        'กดเลือกวันในปฏิทินอินเดีย จะเห็นว่าเริ่มเรื่องสำคัญได้ตอนไหน ช่วงไหนควรพักไว้ก่อน และแต่ละช่วงเหมาะกับอะไร',
        'เลือก "ที่อยู่ตอนนี้" ได้ในหน้าวันนี้และปฏิทินอินเดีย แล้วหน้าวันนี้ ปฏิทินอินเดีย และหาฤกษ์จะใช้เวลาของเมืองนั้น ส่วนสถานที่เกิดยังเหมือนเดิม',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Clearer answers in Bazi, Zi Wei and feng shui',
      notes: [
        'Some of your readings will change. These three could tell you two opposite things on one page, and now they don’t.',
        'Bazi looks at money and job titles separately, and no longer suggests work that your chart says to go easy on. It also names your best signs instead of counting some of them twice.',
        'Zi Wei used to name the wrong area of life as the one needing most care for many people. It now matches your main life lesson.',
        'Feng shui gives a home one bedroom and one place to work, on every page.',
        'In the Chinese calendar, the hour from 23:00 now shows the luck of the day that starts then.',
      ],
    },
    th: {
      title: 'ดวงจีน จื่อเวย และฮวงจุ้ย ตอบชัดขึ้น',
      notes: [
        'คำทำนายบางส่วนของคุณจะเปลี่ยนไป เมื่อก่อนสามศาสตร์นี้บางทีบอกสองอย่างที่ขัดกันในหน้าเดียว ตอนนี้แก้แล้ว',
        'ดวงจีนดูเรื่องเงินกับเรื่องตำแหน่งแยกกัน และไม่แนะนำงานที่ดวงบอกว่าทำแล้วเหนื่อยง่าย ส่วนสิ่งดีที่ติดตัวก็บอกชื่อให้เลย จากเดิมที่นับบางอย่างซ้ำ',
        'จื่อเวยเคยบอกเรื่องที่ต้องใส่ใจมากที่สุดผิดไปสำหรับหลายคน ตอนนี้ตรงกับเรื่องที่คุณต้องเรียนรู้มากที่สุดแล้ว',
        'ฮวงจุ้ยแนะนำห้องนอนห้องเดียวและที่ทำงานที่เดียวต่อบ้าน ตรงกันทุกหน้า',
        'ปฏิทินจีนช่วง 23:00 น. บอกดีหรือไม่ดีตามวันใหม่ที่เริ่มตอนนั้นแล้ว',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'What to see, by region of the world',
      notes: [
        '“What to see” is shorter now. Traditions are folded by region, each with a line on what it tells you, and Done is always in view.',
        'What you chose before stays as it was, and so do your readings.',
        'Chants, Your birthday, Lucky numbers and Lucky home now say so when they have nothing from the tradition you follow.',
        'The blue eye bead is now listed as Turkish, Greek and Iranian. If you follow Western, you still see it.',
      ],
    },
    th: {
      title: 'เลือกดูดวงแบบไหน แยกตามภูมิภาคแล้ว',
      notes: [
        'หน้า “ดูดวงแบบไหน” สั้นลง แต่ละตำราพับไว้ตามภูมิภาค มีบอกสั้นๆ ว่าดูเรื่องอะไร และเห็นปุ่มเสร็จตลอด',
        'ที่เคยเลือกไว้ยังอยู่เหมือนเดิม คำทำนายก็ไม่เปลี่ยน',
        'หน้าบทสวดมนต์ พระประจำวันเกิด เบอร์มงคล และบ้านมงคล จะบอกให้รู้ถ้ายังไม่มีเรื่องของตำราที่เลือก',
        'ลูกปัดตาสีฟ้าระบุแล้วว่าเป็นของตุรกี กรีก และอิหร่าน คนที่เลือกตะวันตกยังเห็นเหมือนเดิม',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Short readings, all on one page',
      notes: [
        'Short readings is a new page, first in the More list. It holds the Thai seven numbers, your Maya day and Korea’s New Year fortune book.',
        'You see all three there whatever you chose in What to see. They are still on Readings and Year ahead as well.',
        'They stand on their own and don’t change any of your other results.',
      ],
    },
    th: {
      title: 'รวมคำทำนายสั้นๆ ไว้หน้าเดียว',
      notes: [
        'มีหน้าใหม่ชื่อคำทำนายสั้นๆ อยู่บนสุดของหน้าเพิ่มเติม มีเลข 7 ตัว วันเกิดแบบมายา และหนังสือดวงปีใหม่ของเกาหลี',
        'ดูได้ครบทั้ง 3 เรื่อง ไม่ว่าจะเลือกดูดวงแบบไหนไว้ ส่วนในหน้าดูดวงกับดวง 12 เดือนก็ยังดูได้เหมือนเดิม',
        'แต่ละเรื่องแยกดูต่างหาก ผลดวงอื่นๆ ของคุณไม่เปลี่ยน',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Lucky trips and moving house, the Japanese way',
      notes: [
        'Open your full Nine Star Ki reading and tap “Plan a lucky trip or a move”. Choose where you live, how long you’ll be away and where to, and it shows the good months and the days to set off. It works offline and doesn’t save where you live.',
        'Moving house has its own answer: the months when the year and the month are both good in that direction.',
        'Nine Star Ki also tells you when a year or month is a touchy one for your own star, what to watch and the date it ends. Some months in Year ahead are marked a step lower because of this.',
      ],
    },
    th: {
      title: 'เที่ยวเสริมดวงและย้ายบ้านแบบญี่ปุ่น',
      notes: [
        'เปิดดวงเก้าดาวแบบเต็ม แล้วกด "วางแผนเที่ยวเสริมดวงหรือย้ายบ้าน" เลือกว่าอยู่ที่ไหน จะไปกี่คืน และไปที่ไหน แล้วดูเดือนที่ดีกับวันที่ควรออกเดินทางได้เลย ใช้ได้ตอนไม่มีเน็ต และแอปไม่บันทึกว่าคุณอยู่ที่ไหน',
        'ถ้าจะย้ายบ้าน มีบอกแยกไว้ว่าเดือนไหนที่ทิศนั้นดีทั้งปีและเดือน',
        'เก้าดาวบอกเพิ่มว่าปีไหนเดือนไหนดาวของคุณต้องระวัง ระวังเรื่องอะไร และพ้นช่วงนั้นวันไหน บางเดือนในหน้าดวง 12 เดือนจึงได้ผลลดลงหนึ่งขั้น',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Korean readings put right',
      notes: [
        'Near the end of a Korean year, your Korean reading says which day it ends and points your plans to the next one.',
        'If you were born in winter or summer and don’t know your birth time, the element that helps you may change, and your lucky colours and good years with it.',
        'Born between early February and Korean New Year? The reading tells you which animal Korean apps may give you.',
      ],
    },
    th: {
      title: 'แก้ดวงเกาหลีให้ถูกขึ้น',
      notes: [
        'ช่วงใกล้หมดปีแบบเกาหลี ดวงเกาหลีจะบอกว่าปีนั้นหมดวันไหน และให้ดูดวงปีถัดไปถ้าจะวางแผนใหม่',
        'ถ้าเกิดหน้าหนาวหรือหน้าร้อนและไม่รู้เวลาเกิด ธาตุที่ช่วยคุณอาจเปลี่ยน สีมงคลกับปีที่ดีก็เปลี่ยนตาม',
        'ถ้าเกิดช่วงต้นกุมภาพันธ์ใกล้ๆ ตรุษเกาหลี ดวงเกาหลีจะบอกว่าแอปเกาหลีอาจนับคุณเป็นปีนักษัตรไหน',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Thai: one birth animal, and a time for every usable day',
      notes: [
        'Your birthday now shows the same birth-year animal as your Thai chart. If you were born between mid-March and 12 April, it may be a different one from before. Both pages tell you when your birth certificate may say another animal, and why.',
        'Good days by Thai astrology now gives the luckiest lunar days more weight, so some days change their rating. January and February 2027 now have days for collecting a new car.',
        'Every Thai day that isn’t one to avoid now gives a time. When no hour stands out, it says so.',
        'When Home has no good hour left to show, it says whether today’s have passed or there were none, and when the next ones are.',
      ],
    },
    th: {
      title: 'ดวงไทย: ปีนักษัตรตรงกันทุกหน้า และบอกเวลาได้ทุกวันที่ใช้ได้',
      notes: [
        'หน้าพระประจำวันเกิดใช้ปีนักษัตรเดียวกับดวงไทยแล้ว คนที่เกิดช่วงกลางเดือน มี.ค. ถึง 12 เม.ย. อาจเห็นปีเปลี่ยนไปจากเดิม ถ้าในสูติบัตรอาจเขียนเป็นปีอื่น ทั้งสองหน้าจะบอกพร้อมเหตุผล',
        'หาฤกษ์แบบไทยให้น้ำหนักกับข้างขึ้นข้างแรมที่ดีมากกว่าเดิม บางวันจึงได้ผลไม่เหมือนเดิม เดือน ม.ค. และ ก.พ. 2570 มีวันออกรถแล้ว',
        'วันแบบไทยที่ไม่ใช่วันต้องระวัง มีเวลาบอกทุกวันแล้ว วันไหนไม่มีช่วงเด่นก็จะบอกตรงๆ',
        'ถ้าหน้าแรกไม่มีช่วงดีเหลือให้ดูแล้ว จะบอกว่าช่วงดีของวันนี้ผ่านไปแล้วหรือไม่มีตั้งแต่แรก และช่วงดีถัดไปคือเมื่อไร',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Tidier buttons',
      notes: [
        'Where a page had two “Ask AI” buttons that looked the same, the one that takes everything now says so.',
        'On a phone, buttons that stand under each other are the same width, and lucky numbers line up with their colours.',
      ],
    },
    th: {
      title: 'จัดปุ่มให้ดูง่ายขึ้น',
      notes: [
        'หน้าที่มีปุ่ม “ถาม AI” หน้าตาเหมือนกันสองปุ่ม ตอนนี้ปุ่มที่เอาไปทั้งหน้าจะเขียนบอกไว้',
        'บนมือถือ ปุ่มที่เรียงต่อกันกว้างเท่ากันแล้ว และเลขมงคลอยู่แนวเดียวกับชื่อสี',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'When to leave the house, and more old Thai customs',
      notes: [
        'Home and Today now say when to set out, from an old Thai table that goes by the weekday and the clock. Good days says it too for trips, a new car and meeting someone. It doesn’t change any rating.',
        'Compatibility tells a couple what the old Thai books say about their two birth years. It isn’t scored. With nobody saved, you can pick two birth years by hand.',
        'Meet the Songkran lady of each year on the Songkran page, and the one from the year you were born on Your birthday.',
        'Today has the old elephant rhyme for the day of the moon.',
        'If your family follows Isan customs, choose Isan in Settings. Good days then counts the days the Isan books keep free of celebrations, so some of your results will change. Leave it off and they stay as they are.',
      ],
    },
    th: {
      title: 'ออกจากบ้านตอนไหนดี และธรรมเนียมไทยเก่าๆ อีกหลายเรื่อง',
      notes: [
        'หน้าแรกกับหน้าวันนี้บอกแล้วว่าออกจากบ้านตอนไหนดี ดูจากตารางเก่าของไทยที่ใช้แค่วันในสัปดาห์กับเวลา หน้าหาฤกษ์ก็บอกด้วยถ้าดูเรื่องเดินทาง ออกรถ หรือไปพบใคร เรื่องนี้ไม่คิดเป็นคะแนน',
        'หน้าดวงคู่บอกว่าตำราไทยเก่าพูดถึงปีเกิดของทั้งคู่ว่ายังไง ไม่คิดเป็นคะแนน ถ้ายังไม่ได้บันทึกใครไว้ เลือกปีเกิดของสองคนเองก็ได้',
        'ดูนางสงกรานต์ของแต่ละปีได้ในหน้าสงกรานต์ และดูนางสงกรานต์ปีที่คุณเกิดได้ในหน้าพระประจำวันเกิด',
        'หน้าวันนี้มีคำกลอนช้างแก้วประจำค่ำ',
        'ถ้าที่บ้านถือธรรมเนียมอีสาน เลือกอีสานในหน้าตั้งค่า หน้าหาฤกษ์จะนับวันที่ตำราอีสานให้เว้นงานมงคลด้วย ผลบางวันจะเปลี่ยน ถ้าไม่เลือก ผลเหมือนเดิม',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Western astrology says what this birthday year is about',
      notes: [
        'Year ahead has a new card: the main theme from this birthday to the next, and the planet that goes with it. It is in Print my year too.',
        'Your Western reading also says what helps you most easily, where to take your time, and where your own choices count most.',
        'It needs your birth time and place. It doesn’t change which months or days are marked good or hard.',
      ],
    },
    th: {
      title: 'ดวงตะวันตกบอกได้แล้วว่าปีนี้เรื่องไหนเด่น',
      notes: [
        'หน้าดวง 12 เดือนมีส่วนใหม่ บอกเรื่องเด่นตั้งแต่วันเกิดปีนี้ถึงวันเกิดปีหน้า และดาวที่คู่กับปีนั้น ตอนพิมพ์ทั้งปีก็มีด้วย',
        'คำทำนายแบบตะวันตกบอกเพิ่มว่าอะไรช่วยคุณได้ง่าย เรื่องไหนควรค่อยๆ ไป และเรื่องไหนขึ้นอยู่กับการตัดสินใจของคุณที่สุด',
        'ต้องใส่เวลาและสถานที่เกิดก่อนถึงจะเห็น ส่วนผลของเดือนและวันว่าดีหรือต้องระวังยังเหมือนเดิม',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Birth times: the Korean way, and old Thai certificates',
      notes: [
        'Korean Saju now counts the birth hour as Korean readers do: half an hour comes off the clock for a birth in Korea. Elsewhere it goes by how far east or west you were born. If you were born near the end of a two-hour slot or around midnight, your Korean reading may change.',
        'Thai astrology: if you were born before 06:00, your lunar day now belongs to the day before, like your birth weekday. For a few people the year animal changes too.',
        'Born between January and March before 1941, with a Thai year from an old birth certificate? Birth details now asks about it, because the Thai year used to begin in April. Your saved dates stay as they are until you answer.',
        'If you typed a time zone by hand without a map position, summer time is now taken off for the Chinese and Korean arts.',
      ],
    },
    th: {
      title: 'เวลาเกิดแบบเกาหลี และปีเกิดจากสูติบัตรเก่า',
      notes: [
        'ดวงซาจูเกาหลีนับยามเกิดแบบหมอดูเกาหลีแล้ว ถ้าเกิดในเกาหลีจะหักออกครึ่งชั่วโมง ถ้าเกิดที่อื่นจะปรับตามว่าที่เกิดอยู่ไปทางตะวันออกหรือตะวันตกแค่ไหน คนที่เกิดใกล้เวลาเปลี่ยนยามหรือช่วงเที่ยงคืน ดวงเกาหลีอาจเปลี่ยน',
        'ดวงไทย ถ้าเกิดก่อน 06:00 น. ข้างขึ้นข้างแรมจะนับเป็นของวันก่อนหน้า เหมือนวันเกิด บางคนปีนักษัตรจะเปลี่ยนด้วย',
        'ใครเกิดเดือนมกราคมถึงมีนาคมก่อน พ.ศ. 2484 หน้าข้อมูลวันเกิดจะถามว่าปีเกิดมาจากสูติบัตรใบเดิมหรือเปล่า เพราะเมื่อก่อนไทยขึ้นปีใหม่เดือนเมษายน วันเกิดที่บันทึกไว้จะไม่เปลี่ยนจนกว่าจะตอบ',
        'ถ้าใส่เขตเวลาเองโดยไม่ได้ใส่ตำแหน่งที่เกิด ดวงจีนและดวงเกาหลีจะหักเวลาที่ปรับนาฬิกาช่วงหน้าร้อนออกให้แล้ว',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Nine Star Ki: birth-day star and good directions corrected',
      notes: [
        'Your good directions may have changed. Some that the app used to call good are now marked “not so good”, because some Japanese teachers avoid them.',
        'The birth-day star is corrected for about 1 person in 35, born in certain months such as late December 2008 to mid-January 2009.',
        'On Good days, the days for a trip or a move may change too. Feng shui stays the same.',
      ],
    },
    th: {
      title: 'แก้ดาววันเกิดและทิศที่ดีในเก้าดาว',
      notes: [
        'ทิศที่ดีของคุณอาจเปลี่ยน บางทิศที่แอปเคยบอกว่าดี ตอนนี้ขึ้นว่า “ไม่ค่อยดี” เพราะครูญี่ปุ่นบางคนเลี่ยงทิศนั้น',
        'แก้ดาววันเกิดให้ถูกแล้ว มีผลกับคนราว 1 ใน 35 ที่เกิดในบางช่วง เช่น ปลายเดือนธันวาคม พ.ศ. 2551 ถึงกลางเดือนมกราคม พ.ศ. 2552',
        'วันเดินทางและวันย้ายบ้านในหน้าหาฤกษ์อาจเปลี่ยนด้วย ส่วนฮวงจุ้ยเหมือนเดิม',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Indian calendar: better times for the day',
      notes: [
        'On Wednesdays and Fridays, the best time to start something no longer overlaps the time to avoid. Wednesdays have no lucky midday stretch, and on Fridays it is shorter.',
        'The line for you now says when the day changes, for example good until 10:52, then a time to keep things calm. Some days are marked differently from before.',
        'In a leap month, the month name under Details is now right for the North Indian count too.',
      ],
    },
    th: {
      title: 'ปฏิทินอินเดียบอกช่วงเวลาได้ตรงขึ้น',
      notes: [
        'วันพุธและวันศุกร์ ช่วงที่เริ่มเรื่องใหม่ได้ดีไม่ซ้อนกับช่วงที่ควรเลี่ยงแล้ว วันพุธไม่มีฤกษ์ดีช่วงเที่ยง ส่วนวันศุกร์ช่วงนี้จะสั้นลง',
        'คำทำนายของคุณบอกแล้วว่าดวงเปลี่ยนตอนกี่โมง เช่น ดีถึง 10:52 น. หลังจากนั้นให้ใจเย็นๆ สีของบางวันจึงไม่เหมือนเดิม',
        'เดือนอธิกมาสแบบอินเดีย (เดือนที่เพิ่มมา) แสดงชื่อเดือนแบบอินเดียเหนือในรายละเอียดถูกต้องแล้ว',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Older festivals, and a clearer line on what the app covers',
      notes: [
        'Western festivals now tell the older days: Samhain at the time of Halloween, Yule in midwinter, Beltane on 1 May, Imbolc on 1 February, and two from ancient Rome.',
        'The app no longer covers Christian, Jewish or Muslim customs, so a few festivals, charms, dream readings and signs, and one place to pray, are gone.',
        'Nothing you saved has changed.',
      ],
    },
    th: {
      title: 'เทศกาลตะวันตกเล่าถึงวันเก่าแก่กว่าเดิม',
      notes: [
        'เพิ่มซาวินซึ่งอยู่คืนเดียวกับฮาโลวีน ยูลช่วงกลางหน้าหนาว เบลเทนวันที่ 1 พฤษภาคม อิมบอล์กวันที่ 1 กุมภาพันธ์ และอีกสองเทศกาลของโรมันโบราณ',
        'แอปไม่ได้รวมธรรมเนียมของศาสนาคริสต์ ยิว และอิสลามแล้ว เทศกาล เครื่องราง คำทำนายฝัน และลางบางข้อ กับที่ขอพรหนึ่งแห่ง จึงหายไป',
        'ข้อมูลที่บันทึกไว้ยังอยู่ครบ',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: '“Today” is now the same day on every page',
      notes: [
        'Every page now goes by the date on your phone. If you live outside Thailand, some pages used to show tomorrow or yesterday. In Thailand you will see no change, unless you set Today to use the hours of a birth place abroad.',
        'Reminders about good days no longer mix the arts when you haven’t turned on “Combine the arts into one answer”. They go by the one art you picked on “Find a good day for…” and say which one it is, so you may be reminded of different days than before.',
        'The Maya day card tells you when today is your own day. A few lines on it were rewritten.',
      ],
    },
    th: {
      title: 'ทุกหน้านับ “วันนี้” ตรงกันแล้ว',
      notes: [
        'ทุกหน้าใช้วันที่ตามมือถือของคุณ เมื่อก่อนคนที่อยู่ต่างประเทศอาจเห็นบางหน้าเป็นวันพรุ่งนี้หรือเมื่อวาน ถ้าอยู่ในไทยทุกอย่างเหมือนเดิม ยกเว้นคนที่ตั้งหน้าวันนี้ให้ใช้เวลาของที่เกิดในต่างประเทศ',
        'ถ้าไม่ได้เปิด “รวมทุกศาสตร์เป็นคำตอบเดียว” การเตือนวันดีจะไม่เอาหลายศาสตร์มารวมกันแล้ว แต่ดูจากศาสตร์เดียวที่เลือกไว้ในหน้าหาฤกษ์ และบอกด้วยว่าเป็นศาสตร์ไหน วันที่เตือนจึงอาจไม่เหมือนเดิม',
        'การ์ดวันเกิดตามปฏิทินชาวมายาบอกแล้วว่าวันนี้ตรงกับวันของคุณไหม และแก้คำอธิบายบางบรรทัด',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Your luck today from just your birth date',
      notes: [
        'New here? Put your birth date on the home page and today’s reading appears. The time and place can wait, and the app says when an answer rests on the date alone.',
        'If you only want today’s Thai colours, pick the weekday you were born on.',
        'The home page now shows the season when it comes round: New Year, the clash year with Chinese New Year, and Songkran.',
        'On Birth details, the buttons for saving files and locking are now at the bottom. People you have saved stay as they are.',
      ],
    },
    th: {
      title: 'ใส่แค่วันเกิดก็ดูดวงวันนี้ได้แล้ว',
      notes: [
        'เพิ่งเริ่มใช้ ใส่วันเดือนปีเกิดที่หน้าแรกแล้วดูดวงวันนี้ได้เลย เวลาและที่เกิดค่อยใส่ทีหลัง ถ้าดูจากวันเกิดอย่างเดียว แอปจะบอกไว้ให้',
        'อยากดูแค่สีมงคลวันนี้ กดเลือกวันที่เกิด เช่น วันศุกร์ ได้เลย',
        'หน้าแรกมีการ์ดตามเทศกาล ทั้งปีใหม่ ปีชงกับตรุษจีน และสงกรานต์',
        'หน้าข้อมูลวันเกิดย้ายปุ่มบันทึกไฟล์และปุ่มล็อกไปไว้ด้านล่าง ส่วนรายชื่อที่บันทึกไว้ยังอยู่เหมือนเดิม',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Ask AI one question',
      notes: [
        'On the Export page, pick a subject (love, work, money, health or family) and a time (today, this month or the next 12 months). You get a short text to paste into Claude, ChatGPT or Gemini.',
        'You see the whole text before you copy it. Your name is left out unless you tick it, and you can leave out the birth details too.',
      ],
    },
    th: {
      title: 'ถาม AI ทีละเรื่องได้แล้ว',
      notes: [
        'ในหน้าเอาดวงไปถาม AI เลือกเรื่องที่อยากรู้ (ความรัก การงาน การเงิน สุขภาพ หรือครอบครัว) กับช่วงเวลา (วันนี้ เดือนนี้ หรือ 12 เดือนข้างหน้า) แอปจะเขียนข้อความสั้นๆ ให้เอาไปวางใน Claude, ChatGPT หรือ Gemini',
        'เห็นข้อความทั้งหมดก่อนคัดลอก ชื่อจะไม่อยู่ในข้อความถ้าไม่ได้ติ๊กไว้ และเลือกไม่ใส่วันเกิดก็ได้',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Your birth time now adjusts itself to each art',
      notes: [
        'There is nothing to set any more. From your birth place and time, the app works out the time each art needs: Chinese and Korean astrology go by the sun where you were born, for example.',
        'If you were born near the end of a two-hour slot (close to an odd hour, such as 09:00 or 11:00) or around 23:00, some of your readings may change.',
        'To see what it makes of your birth, open “How does each art count it?” on Birth details.',
      ],
    },
    th: {
      title: 'เวลาเกิดปรับให้เข้ากับแต่ละศาสตร์เองแล้ว',
      notes: [
        'ไม่ต้องตั้งค่าอะไรอีก แอปดูจากสถานที่เกิดและเวลาเกิด แล้วใช้เวลาที่เหมาะกับศาสตร์นั้นให้เอง เช่น ดวงจีนและดวงเกาหลีนับตามดวงอาทิตย์ที่สถานที่เกิด',
        'ถ้าเกิดใกล้เวลาเปลี่ยนยาม (ใกล้ชั่วโมงคี่ เช่น 09:00 หรือ 11:00) หรือช่วง 23:00 น. คำทำนายบางส่วนอาจเปลี่ยน',
        'อยากรู้ว่าของตัวเองเป็นยังไง เปิด “แต่ละศาสตร์นับยังไง” ในหน้าข้อมูลวันเกิด',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Ask AI about any part of a reading',
      notes: [
        'Look for “Ask AI” under each part of a reading. It copies only that part, ready to paste into Claude, ChatGPT or Gemini.',
        'You can type your own question first, and leave out the name and birth details. Nothing leaves your device until you paste or send it yourself.',
        'Want everything in one file? The Export page still makes it.',
      ],
    },
    th: {
      title: 'ถาม AI ได้ทีละเรื่อง',
      notes: [
        'ใต้คำทำนายแต่ละส่วนมีปุ่ม “ถาม AI” กดแล้วคัดลอกเฉพาะส่วนนั้น เอาไปวางใน Claude, ChatGPT หรือ Gemini ได้เลย',
        'พิมพ์คำถามของตัวเองก่อนได้ และเลือกไม่ใส่ชื่อกับวันเกิดก็ได้ ข้อมูลอยู่ในเครื่องจนกว่าจะเอาไปวางหรือส่งเอง',
        'ถ้าอยากได้ทั้งหมดในไฟล์เดียว ใช้หน้า “เอาดวงไปถาม AI” ได้เหมือนเดิม',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Small faults fixed on many pages',
      notes: [
        'On Birth details, tapping the words beside a tick box now ticks it.',
        'In the calendar, readings for another day no longer say “today”.',
        'Small lines are easier to tap, and if copying does not work the app says so.',
      ],
    },
    th: {
      title: 'แก้จุดเล็กๆ ในหลายหน้า',
      notes: [
        'หน้าข้อมูลวันเกิด แตะที่ข้อความข้างช่องติ๊กได้แล้ว ไม่ต้องกดให้ตรงช่อง',
        'ดูวันอื่นในปฏิทินแล้วไม่ขึ้นคำว่า “วันนี้” อีก',
        'ข้อความเล็กๆ กดง่ายขึ้น และถ้าคัดลอกไม่ได้ แอปจะบอก',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Pages that get to the point sooner',
      notes: [
        'Full readings start with the reading itself. The chart comes after it.',
        'Places to pray: pick what you want to ask for at the top, and see one line about each place. A “First time at a temple?” box shows what to do from the gate on.',
        'Good days, Year ahead and Birth details fold away what most people can skip.',
        'Good and bad are called the same on every page: Very good, Good, Mixed and Needs care.',
        'Dates in the Chinese calendar are now easy to read: 11.23 is day 23 of month 11.',
      ],
    },
    th: {
      title: 'เปิดแต่ละหน้าแล้วเจอเรื่องที่อยากรู้เร็วขึ้น',
      notes: [
        'หน้าดูดวงแบบเต็มขึ้นคำทำนายก่อน แล้วค่อยตามด้วยผังดวง',
        'ที่ขอพรเลือกเรื่องที่อยากขอได้จากด้านบนเลย แต่ละที่มีคำแนะนำสั้นๆ หนึ่งบรรทัด และมีกล่องบอกคนที่เพิ่งไปครั้งแรกว่าเข้าไปแล้วต้องทำอะไรบ้าง',
        'หาฤกษ์ ดวง 12 เดือน และข้อมูลวันเกิด พับส่วนที่คนส่วนใหญ่ข้ามได้ไว้ให้',
        'ทุกหน้าใช้คำบอกดีไม่ดีชุดเดียวกัน คือ ดีมาก ดี กลางๆ และต้องระวัง',
        'วันที่ในปฏิทินจีนอ่านง่ายขึ้น 11.23 คือวันที่ 23 เดือน 11',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: { title: 'The list of people opens on top again', notes: ['On a computer, parts of some pages, such as Today and Export, covered the list of people and the “What to see” choices when you opened them from the menu. Both now open on top of the page.'] },
    th: { title: 'รายชื่อคนไม่โดนบังแล้ว', notes: ['ในคอมพิวเตอร์ พอกดเลือกคนหรือเลือกว่าจะดูดวงแบบไหนจากเมนู บางส่วนของหน้าวันนี้และหน้าอื่นเคยขึ้นมาบังอยู่ ตอนนี้เปิดแล้วอยู่ด้านบนสุดเสมอ'] },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Easier to read, even if you are new to all this',
      notes: [
        'Every page now says things in everyday words first. The arts’ own words come after, for people who know them.',
        'On Birth details, “Download all” is now “Save people to a file”, and “Load from file” is “Open people from a file”.',
      ],
    },
    th: {
      title: 'อ่านง่ายขึ้น ไม่ต้องรู้เรื่องดวงมาก่อน',
      notes: [
        'ทุกหน้าอธิบายด้วยคำธรรมดาก่อน แล้วค่อยตามด้วยคำเฉพาะของแต่ละศาสตร์',
        'ในหน้าข้อมูลวันเกิด ปุ่ม “ดาวน์โหลดทั้งหมด” เปลี่ยนเป็น “บันทึกรายชื่อเป็นไฟล์” และ “โหลดจากไฟล์” เปลี่ยนเป็น “เปิดรายชื่อจากไฟล์”',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'A cow for every topic',
      notes: ['Every topic on the home page now has the Holy Moo cow, each one holding something different: a lantern for festivals, a prayer book for chants, a number plate for lucky numbers. Charms and Year ahead also have new icons in the menu.'],
    },
    th: {
      title: 'ทุกหัวข้อมีน้องวัวแล้ว',
      notes: ['ทุกหัวข้อในหน้าแรกมีน้องวัว แต่ละตัวถือของไม่เหมือนกัน เช่น โคมแดงของเทศกาล หนังสือสวดมนต์ของบทสวด และป้ายเลขของเบอร์มงคล ส่วนเครื่องรางกับดวง 12 เดือนก็ได้ไอคอนใหม่ในเมนู'],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Choose how years are counted',
      notes: [
        'New in Settings: show years as AD or as Thai Buddhist years (BE), whichever language you use. Every page follows your choice.',
        'Birth dates are now typed as day, month and year. You can type 1994 or 2537: the app understands both, and shows the other one underneath.',
        'On a phone, the words in the Chinese chart no longer run into each other.',
      ],
    },
    th: {
      title: 'เลือกได้ว่าจะดูปีเป็น พ.ศ. หรือ ค.ศ.',
      notes: [
        'เพิ่มในหน้าตั้งค่า เลือก พ.ศ. หรือ ค.ศ. ได้ไม่ว่าจะใช้ภาษาไหน แล้วปีจะเปลี่ยนตามทุกหน้า',
        'วันเกิดกรอกแยกเป็นวัน เดือน ปี พิมพ์ 2537 หรือ 1994 ก็ได้ แอปรู้ว่าเป็นปีเดียวกัน และบอกอีกแบบไว้ข้างล่าง',
        'ตัวหนังสือในผังดวงจีนไม่ทับกันแล้วบนมือถือ',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'All the Thai rewritten',
      notes: [
        'Every page in Thai now reads the way people speak, with no stiff or translated lines, and the same word for the same thing on every page.',
        'Years in Thai are Buddhist-era years on every page, in calendars and readings alike.',
        'In both languages, the note on alcohol on holy days now says where it can still be sold.',
      ],
    },
    th: {
      title: 'เขียนภาษาไทยใหม่ทั้งแอป',
      notes: [
        'ทุกหน้าอ่านง่ายขึ้น เขียนแบบที่คนพูดกันจริง เรื่องเดียวกันเรียกคำเดียวกันทุกหน้า',
        'ปีในภาษาไทยเป็น พ.ศ. ทุกหน้า ทั้งปฏิทินและคำทำนาย',
        'เรื่องห้ามขายเหล้าในวันพระใหญ่ บอกเพิ่มแล้วว่าที่ไหนยังขายได้',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Lucky numbers on their own',
      notes: ['Checking and finding lucky names has been taken out. The page is now Lucky numbers, for phone numbers, car plates, house numbers and bank accounts. A Thai name you saved is still in the numerology reading.'],
    },
    th: {
      title: 'เหลือแค่เบอร์มงคล',
      notes: ['เอาส่วนเช็กชื่อและหาชื่อมงคลออกแล้ว หน้านี้เหลือเบอร์โทร ทะเบียนรถ บ้านเลขที่ และเลขบัญชี ส่วนชื่อไทยที่เคยบันทึกไว้ยังอยู่ในหน้าดูดวงเลขศาสตร์'],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Reminders, pictures to share and a lucky wallpaper',
      notes: [
        'New: Reminders for Buddhist holy days, festivals, a vow, a good day coming up or the day’s colour, at the time you pick. All of them are off until you turn them on. The Android app reminds you by itself once you install its newest version; anywhere else, save a calendar file with alerts.',
        'Share as a picture: today, your best days, a match or a dream. Names and birthdays stay off the picture unless you turn them on.',
        'New: Lucky wallpaper draws a phone background in your own lucky colours.',
      ],
    },
    th: {
      title: 'แจ้งเตือน แชร์เป็นรูป และวอลเปเปอร์สีมงคล',
      notes: [
        'ใหม่: แจ้งเตือนวันพระ เทศกาล วันแก้บน วันดีที่ใกล้ถึง หรือสีประจำวัน ตามเวลาที่เลือก ทุกข้อปิดไว้ก่อนจนกว่าจะเปิดเอง แอปบน Android เตือนได้เลยเมื่อติดตั้งเวอร์ชันล่าสุด ส่วนเครื่องอื่นให้บันทึกไฟล์ปฏิทินที่ตั้งเตือนไว้แล้ว',
        'แชร์เป็นรูปได้ ทั้งดวงวันนี้ วันดี ดวงคู่ และความฝัน ในรูปจะไม่มีชื่อและวันเกิด ถ้าไม่ได้เปิดไว้',
        'ใหม่: วอลเปเปอร์สีมงคล วาดภาพพื้นหลังมือถือตามสีมงคลของแต่ละคน',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Fixes on every page, on phones and computers',
      notes: [
        'Tap a day in the Calendar, or look for a good day, and the notes now speak of that day. They used to say “today” whatever the date.',
        'On a phone: the button back to the top leaves the screen once you stop scrolling, so it no longer covers the words. The two month buttons sit side by side, and the Zi Wei board says it can slide.',
        'On a computer: a reading you open takes the whole width, and Lucky home, Birth details and More have no empty halves.',
      ],
    },
    th: {
      title: 'แก้จุดที่มีปัญหาทุกหน้า ทั้งในมือถือและคอมพิวเตอร์',
      notes: [
        'แตะวันในปฏิทินหรือหาวันดี คำอธิบายจะพูดถึงวันที่เลือกแล้ว จากเดิมที่เขียนว่า “วันนี้” ทุกวัน',
        'ในมือถือ ปุ่มกลับขึ้นบนจะหายไปเองเมื่อหยุดเลื่อน ไม่บังตัวหนังสือแล้ว ปุ่มเดือนก่อนกับเดือนถัดไปอยู่คู่กัน และผังจื่อเวยบอกไว้ว่าปัดดูด้านข้างได้',
        'ในคอมพิวเตอร์ ดวงที่เปิดอ่านกว้างเต็มหน้า ส่วนหน้าบ้านมงคล ข้อมูลเกิด และเพิ่มเติม ไม่มีที่ว่างครึ่งหน้าแล้ว',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'All your ten-year periods, and a tidier home page',
      notes: [
        'Chinese and Korean readings: every ten-year period now shows, from childhood on, with the one you are in marked “now”. Tap any of them to see its ten years.',
        'Home: on a computer the cards fill the page with no gaps, and each topic is one card to tap. On a phone, nothing sticks out of the screen or covers the Holy Moo name any more.',
      ],
    },
    th: {
      title: 'เห็นชีวิตทีละสิบปีครบทุกช่วง และหน้าแรกเป็นระเบียบขึ้น',
      notes: [
        'ดวงจีนและซาจูเกาหลีแสดงครบทุกช่วงสิบปีตั้งแต่เด็ก ช่วงที่อยู่ตอนนี้มีป้ายบอก แตะช่วงไหนก็เห็นทีละปีในสิบปีนั้น',
        'หน้าแรกบนคอมพิวเตอร์จัดการ์ดใหม่ ไม่มีช่องว่างแล้ว เรื่องละหนึ่งการ์ด แตะเข้าไปได้เลย ส่วนในมือถือไม่มีอะไรล้นจอหรือบังชื่อ Holy Moo อีก',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'More festivals and holy days, and places to pray across South Asia',
      notes: [
        'Festivals: Korean and Western ones are new, with more Hindu, Chinese and Thai days. Each has one easy thing to do if it is new to you. Today shows what is on today and tomorrow, and you can save the days to your calendar.',
        'Places to pray: type what you want in your own words, or choose a god. India, Nepal, Sri Lanka and Bhutan are new. Popular places show opening hours, cost, how to get there and what not to do, and every place says what to do when your wish comes true.',
      ],
    },
    th: {
      title: 'เทศกาลและวันพระเพิ่มขึ้น และที่ขอพรถึงอินเดีย เนปาล ศรีลังกา',
      notes: [
        'เทศกาล: เพิ่มของเกาหลีและตะวันตก รวมทั้งวันสำคัญของฮินดู จีน และไทย ทุกวันบอกสิ่งที่ทำได้ง่ายๆ สำหรับคนที่ไม่เคยทำ หน้าวันนี้บอกว่าวันนี้กับพรุ่งนี้มีวันอะไร และบันทึกลงปฏิทินได้',
        'ที่ขอพร: พิมพ์เรื่องที่อยากขอเป็นคำพูดของตัวเองได้เลย หรือเลือกตามองค์เทพ เพิ่มอินเดีย เนปาล ศรีลังกา และภูฏาน ที่ที่คนไปกันมากมีเวลาเปิด ค่าเข้า การเดินทาง และสิ่งที่ไม่ควรทำ ทุกที่บอกว่าสมหวังแล้วควรทำอะไร',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Your day on Home, love and work readings, a wedding day for two, and a name finder',
      notes: [
        'Home opens with your day on one card: how today is, the best hours, one thing to do and one to leave. When a day says avoid, you see what is still fine and when the next good day is.',
        'Year ahead has twelve months for every art.',
        'Readings can be read by subject: love, work, money, health or family.',
        'Good days can check a day for two people at once, for a wedding, a move or a trip. Compatibility says more about what goes well and what to do when you clash.',
        'New: find a Thai name that suits the birth day, for a baby or for yourself, with its meaning.',
        'New: what moles mean, the unlucky ages in Thailand and Japan, เลข 7 ตัว, your Maya birth day and Korea’s New Year fortune book.',
      ],
    },
    th: {
      title: 'ดวงวันนี้ที่หน้าแรก ดูดวงความรักการงาน วันแต่งงานของสองคน และหาชื่อมงคล',
      notes: [
        'หน้าแรกมีการ์ดดวงวันนี้ บอกว่าวันนี้เป็นยังไง เวลาไหนดี ควรทำอะไร และเรื่องไหนเก็บไว้วันอื่น ถ้าวันไหนควรเลี่ยง จะบอกว่ายังทำอะไรได้บ้าง และวันดีวันต่อไปคือวันไหน',
        'ดวงปีข้างหน้ามีครบ 12 เดือนทุกศาสตร์แล้ว',
        'คำทำนายเลือกอ่านตามเรื่องได้: ความรัก การงาน การเงิน สุขภาพ และครอบครัว',
        'หาวันดีสำหรับสองคนพร้อมกันได้ ทั้งวันแต่งงาน ย้ายบ้าน หรือไปเที่ยว ส่วนหน้าดูดวงคู่บอกละเอียดขึ้นว่าเข้ากันเรื่องไหน และเวลาไม่ลงรอยกันควรทำยังไง',
        'ใหม่: หาชื่อที่เข้ากับวันเกิด สำหรับตั้งชื่อลูกหรือเปลี่ยนชื่อตัวเอง มีความหมายทุกชื่อ',
        'ใหม่: ความหมายของไฝ เบญจเพสและปีเคราะห์แบบญี่ปุ่น เลข 7 ตัว วันเกิดแบบมายา และหนังสือดวงปีใหม่ของเกาหลี',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Mix any traditions you like',
      notes: ['What to see now lets you tick as many traditions and single arts as you want, such as Thai with Western, or Korean with Bazi. Tap one again to take it off.'],
    },
    th: {
      title: 'ผสมศาสตร์ชาติไหนก็ได้',
      notes: ['ปุ่มดูศาสตร์ไหน เลือกได้หลายอย่างพร้อมกันแล้ว จะดูไทยกับตะวันตก หรือเกาหลีกับดวงจีนก็ได้ แตะซ้ำเพื่อเอาออก'],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Charms, chants, vows, a dream diary and your rooms',
      notes: [
        'New: 40 charms from Thailand, China, Japan, Korea, India and the West. Find one by wish or tradition, with how to use it, care for it and buy it safely.',
        'The bracelet maker starts with your birth-weekday stone, uses affordable stones and lets you swap any of them.',
        'New: Chants, 19 Thai prayers in large letters with their meaning. My vows is a private list of what you asked for and what you promised.',
        'Dreams: say what happened in the dream, see what to do after a bad one, and keep a private diary.',
        'My house chart: put your rooms on a simple plan and see what to do in each. Condos are read from the balcony.',
      ],
    },
    th: {
      title: 'เครื่องราง บทสวด เรื่องที่บนไว้ ไดอารี่ความฝัน และผังห้องในบ้าน',
      notes: [
        'ใหม่: เครื่องราง 40 แบบจากไทย จีน ญี่ปุ่น เกาหลี อินเดีย และตะวันตก เลือกตามเรื่องที่ขอหรือตามตำรา มีวิธีใช้ วิธีดูแล และวิธีเลือกไม่ให้ถูกหลอก',
        'ร้อยกำไล: เริ่มจากหินประจำวันเกิด ใช้หินที่ราคาจับต้องได้ และเปลี่ยนเม็ดไหนก็ได้',
        'ใหม่: บทสวดมนต์ 19 บท ตัวหนังสือใหญ่ มีความหมายทุกบท และหน้าบนไว้ แก้บน ไว้จดเรื่องที่ขอและสัญญาไว้ เห็นคนเดียวในเครื่องของคุณ',
        'ทำนายฝัน: เลือกได้ว่าในฝันเกิดอะไรขึ้น มีวิธีทำใจหลังฝันร้าย และไดอารี่ความฝันส่วนตัว',
        'ผังบ้านของฉัน: ใส่ห้องลงในผังง่ายๆ แล้วดูว่าแต่ละห้องควรทำอะไร คอนโดอ่านจากระเบียง',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'One answer everywhere, and good days you can rely on',
      notes: [
        'Home, Today, Year ahead and Compatibility now give the same answer when you choose one tradition. What to see has a new choice: Thai and Chinese together.',
        'Good days: the best time, the table of hours and the advice beside each hour always agree. Some days that looked good but break an old rule are now marked to avoid.',
        'Feng shui reads an older home by the 20 years we are in now, and starts with where to sleep, where to work and which part to leave alone this year.',
        'Many smaller fixes: the Thai rising sign for people born abroad, Korean and Chinese lucky elements, Hindu colours, and more.',
      ],
    },
    th: {
      title: 'ดูหน้าไหนก็ได้คำตอบเดียวกัน และหาฤกษ์แล้วข้อมูลไม่ขัดกัน',
      notes: [
        'เลือกดูศาสตร์เดียว แล้วหน้าแรก วันนี้ ปีข้างหน้า และสมพงษ์จะให้คำตอบตรงกัน และเลือกดูแบบไทยรวมกับจีนได้แล้ว',
        'หาฤกษ์: เวลาที่ดีที่สุด ตารางเวลา และคำแนะนำของแต่ละช่วงตรงกันเสมอ บางวันที่เคยขึ้นว่าดีแต่ผิดหลักของตำรา ตอนนี้ขึ้นว่าควรเลี่ยง',
        'ฮวงจุ้ย: บ้านเก่าอ่านตามยุค 20 ปีที่เราอยู่ตอนนี้ และบอกก่อนเลยว่าควรนอนตรงไหน ทำงานตรงไหน และปีนี้ไม่ควรยุ่งกับมุมไหน',
        'แก้จุดเล็กๆ อีกหลายจุด เช่น ลัคนาของคนที่เกิดต่างประเทศ ธาตุที่ถูกกับดวงแบบเกาหลีและจีน และสีมงคลแบบอินเดีย',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'Clash year, your birthday, and 72 more dreams',
      notes: [
        'New: Clash year (ปีชง) tells you if your animal clashes with 2027 or any other year, on the Thai and the Chinese list, and what people do about it.',
        'New: Your birthday shows the Buddha image, prayer, colour and birth-year pagoda for the day you were born.',
        'Dreams: type it the way you would tell a friend. There are 125 dreams now, and Signs has the same search.',
        'Lucky names and numbers gives the right answer for +66 numbers, plates and names with a title. It also checks house numbers and bank accounts, says what to change, and compares up to ten.',
        'Japanese lucky days now match the calendars printed in Japan.',
      ],
    },
    th: {
      title: 'ปีชง วันเกิดของคุณ และความฝันเพิ่มอีก 72 เรื่อง',
      notes: [
        'ใหม่: หน้าปีชง ดูได้ว่าปีนักษัตรของคุณชงกับปี 2570 หรือปีไหนๆ ไหม ทั้งแบบไทยและแบบจีน พร้อมวิธีแก้ชงที่คนนิยมทำ',
        'ใหม่: หน้าวันเกิดของคุณ มีพระประจำวันเกิด บทสวด สีประจำวัน และพระธาตุประจำปีเกิด',
        'ทำนายฝัน: พิมพ์เล่าเหมือนเล่าให้เพื่อนฟังได้เลย ตอนนี้มี 125 เรื่อง และหน้าลางก็ค้นแบบเดียวกันได้',
        'ชื่อและเลขมงคล: เบอร์ที่ขึ้นต้นด้วย +66 ทะเบียนรถ และชื่อที่มีคำนำหน้า ได้ผลถูกต้องแล้ว เช็กบ้านเลขที่กับเลขบัญชีได้ บอกว่าควรเปลี่ยนตรงไหน และเทียบกันได้ถึง 10 รายการ',
        'วันมงคลแบบญี่ปุ่นตรงกับปฏิทินที่พิมพ์ในญี่ปุ่นแล้ว',
      ],
    },
  },
  {
    date: '2026-12-22',
    en: {
      title: 'More respectful Thai in Places to pray',
      notes: [
        'In the Thai version, the texts about kings, Buddha images, monks and gods now use the proper respectful words.',
        'This is the first part. The rest of the Thai is being checked too.',
      ],
    },
    th: {
      title: 'แก้คำในหน้าที่ไหว้ให้สุภาพขึ้น',
      notes: [
        'ข้อความเรื่องพระมหากษัตริย์ พระพุทธรูป พระสงฆ์ และเทพเจ้า ใช้คำที่ถูกต้องและให้เกียรติแล้ว',
        'รอบนี้เป็นส่วนแรก ภาษาไทยส่วนอื่นกำลังตรวจอยู่',
      ],
    },
  },
  {
    date: '2026-12-21',
    en: {
      title: 'A bar at the bottom of the screen',
      notes: [
        'Five buttons at the bottom take you round the app: Today, Me (your readings and the year ahead), Calendar (with Find a good day for…), Together and More.',
        'The top of the screen is one slim line: the cow, the round button with the first letter of your name (tap it to switch person) and What to see.',
        'To change the language, open More, then Settings.',
        'In the Android app the back button goes back one screen at a time instead of closing the app.',
      ],
    },
    th: {
      title: 'แถบปุ่มด้านล่างจอ',
      notes: [
        'ปุ่มห้าปุ่มด้านล่างพาไปทุกส่วนของแอป: วันนี้ ดวงฉัน (อ่านดวงและปีข้างหน้า) ปฏิทิน (มีหาวันดีสำหรับ…) สมพงษ์ และเพิ่มเติม',
        'ด้านบนจอเหลือแถบบางๆ แถบเดียว มีวัว ปุ่มกลมที่มีตัวอักษรแรกของชื่อ (แตะเพื่อเปลี่ยนคน) และปุ่มดูศาสตร์ไหน',
        'จะเปลี่ยนภาษา ให้กดเพิ่มเติม แล้วเลือกตั้งค่า',
        'ในแอป Android ปุ่มย้อนกลับจะถอยทีละหน้า ไม่ปิดแอปทันที',
      ],
    },
  },
  {
    date: '2026-12-17',
    en: {
      title: 'A real Android app',
      notes: [
        'The Android app is now a real app: no browser bar at the top, and it works with no connection from the first time you open it.',
        'It downloads new versions in the background and switches over by itself, so most updates need no new install.',
        'Printing (Print my year) and saving files now work in the Android app too.',
        'Had the old Android app? Move your saved people once: Download all in the old app, then Load from file in the new one.',
      ],
    },
    th: {
      title: 'แอป Android ตัวจริง',
      notes: [
        'แอป Android เป็นแอปจริงแล้ว ไม่มีแถบเบราว์เซอร์ด้านบน และใช้ได้แม้ไม่มีเน็ตตั้งแต่เปิดครั้งแรก',
        'แอปดาวน์โหลดอัปเดตไว้เบื้องหลังแล้วเปลี่ยนให้เอง อัปเดตส่วนใหญ่จึงไม่ต้องติดตั้งใหม่',
        'สั่งพิมพ์ (พิมพ์ทั้งปี) และบันทึกไฟล์ในแอป Android ได้แล้ว',
        'เคยลงแอป Android ตัวเก่า? ย้ายรายชื่อคนที่บันทึกไว้ครั้งเดียว: กดดาวน์โหลดทั้งหมดในแอปตัวเก่า แล้วกดโหลดจากไฟล์ในแอปตัวใหม่',
      ],
    },
  },
  {
    date: '2026-12-17',
    en: {
      title: 'Getting the app is easier to find',
      notes: [
        'A new “App and updates” card at the bottom of the home page, on every phone and computer.',
        'It has the Android download, the Android download page and the iPhone web app, with the steps for each.',
        'It also shows which version you have, checks for a new one and lists what changed.',
      ],
    },
    th: {
      title: 'หาที่ดาวน์โหลดแอปง่ายขึ้น',
      notes: [
        'มีการ์ด “แอปและการอัปเดต” ใหม่ ท้ายหน้าแรก เห็นได้ทั้งในมือถือและคอมพิวเตอร์',
        'ในการ์ดมีปุ่มดาวน์โหลดแอป Android หน้าดาวน์โหลด Android และลิงก์เว็บแอปสำหรับ iPhone พร้อมวิธีติดตั้งแต่ละแบบ',
        'บอกด้วยว่าตอนนี้ใช้เวอร์ชันไหน กดเช็กอัปเดตได้ และดูได้ว่าแต่ละเวอร์ชันเปลี่ยนอะไร',
      ],
    },
  },
  {
    date: '2026-12-17',
    en: {
      title: 'Calendar weeks start on Sunday',
      notes: ['Every calendar now starts the week on Sunday.', 'Each art’s calendar has Previous and Next month buttons.'],
    },
    th: {
      title: 'ปฏิทินเริ่มสัปดาห์วันอาทิตย์',
      notes: ['ปฏิทินทุกหน้าเริ่มสัปดาห์ที่วันอาทิตย์แล้ว', 'ปฏิทินของแต่ละศาสตร์มีปุ่มเดือนก่อนและเดือนถัดไป'],
    },
  },
  {
    date: '2026-12-17',
    en: {
      title: 'Holy Moo is the live app',
      notes: [
        'The new name, the cow and the cream, pink and gold look replace Destiny Atlas.',
        'Places to pray has 133 places, with what people ask for at each one.',
        'Buttons inside every art now look the same as the rest of the app.',
      ],
    },
    th: {
      title: 'Holy Moo เปิดใช้จริงแล้ว',
      notes: [
        'ชื่อใหม่ น้องวัว และหน้าตาโทนครีม ชมพู ทอง มาแทน Destiny Atlas',
        'ที่ขอพรมีครบ 133 แห่ง บอกว่าแต่ละที่คนนิยมไปขอเรื่องอะไร',
        'ปุ่มในหน้าของทุกศาสตร์หน้าตาเหมือนส่วนอื่นของแอปแล้ว',
      ],
    },
  },
  {
    date: '2026-12-17',
    en: {
      title: 'Your year in plain words',
      notes: [
        'The Calendar has a month grid with a word, a tip and a warning mark for each day.',
        'Readings has a guide to the colours, directions and places that help you.',
        'Year ahead has “Print my year”, to print the year or save it as a PDF.',
      ],
    },
    th: {
      title: 'ดวงทั้งปีแบบอ่านง่าย',
      notes: [
        'หน้าปฏิทินมีตารางรายเดือน บอกคำสั้น ๆ คำแนะนำ และเครื่องหมายเตือนของแต่ละวัน',
        'หน้าอ่านดวงมีคู่มือสี ทิศ และสถานที่ที่ช่วยเสริมดวง',
        'หน้าปีข้างหน้ามีปุ่ม “พิมพ์ทั้งปี” สั่งพิมพ์หรือบันทึกเป็น PDF ได้',
      ],
    },
  },
]
