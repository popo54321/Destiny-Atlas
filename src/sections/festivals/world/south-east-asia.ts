// Festivals of Burma, Cambodia, Sri Lanka, Bali and Borneo (J101). Evidence: docs/world-2026/sections/festivals.md
// and gaps/festivals-places.md. The days are worked out in ../calendars.ts, or are the ones announced so far.
import type { Both } from '../../content.types.ts'
import { addDays, type YMD } from '../../../core/time/date.ts'
import { cycle, everyYear, namedDays, thadingyut, thingyan } from '../calendars.ts'
import { b } from '../sources.ts'
import type { WorldFestivals } from '../world.ts'

/** Burma's days of water, by how many there are: four or five before New Year's Day. */
const waterDays = (n: number): Both[] => [b('Thingyan eve', 'วันก่อนวันตะจาน'), ...Array.from({ length: n - 2 }, (_, i) => b(`Water day ${i + 1}`, `วันสาดน้ำ วันที่ ${i + 1}`)), b('Burmese New Year’s Day', 'วันขึ้นปีใหม่พม่า')]
const day = (year: number, month: number, d: number): YMD => ({ year, month, day: d })
const GALUNGAN = cycle(day(2026, 6, 17), 210)
const KUNINGAN = cycle(day(2026, 6, 27), 210)
/** The last day of the fifteen, the main one. 2026 and 2027 are Cambodia's holidays; the rest are the last day of the same lunar month. */
const PCHUM_BEN: Record<number, YMD> = { 2026: day(2026, 10, 11), 2027: day(2027, 9, 30), 2028: day(2028, 9, 18), 2029: day(2029, 10, 7) }
/** Bali shuts on this day, so only days the Indonesian government has set are here. */
const NYEPI: Record<number, YMD> = { 2026: day(2026, 3, 19), 2027: day(2027, 3, 8) }

export default {
  festivals: [
    {
      id: 'thingyan',
      names: { en: 'Thingyan, the Burmese New Year', th: 'ตะจาน สงกรานต์พม่า', local: [{ lang: b('Burmese', 'พม่า'), text: 'သင်္ကြန်' }] },
      origins: ['burmese'],
      when: b('About 13 to 17 April. The water comes first and New Year’s Day is the last day.', 'ราว 13 ถึง 17 เมษายน สาดน้ำกันก่อน แล้ววันสุดท้ายเป็นวันขึ้นปีใหม่'),
      about: { from: [4, 13], to: [4, 17], says: b('About the middle of April', 'ราวกลางเดือนเมษายน') },
      dates: (y) => {
        const t = thingyan(y)
        if (!t) return []
        const n = Math.round((Date.UTC(y, 3, t.newYear.day) - Date.UTC(y, 3, t.start.day)) / 86_400_000) + 1
        return [namedDays(t.start, waterDays(n), n - 1)]
      },
      whatFor: b('The old year is washed away with water and the new one comes in. It is a cousin of Songkran, kept in the same week.', 'ใช้น้ำล้างเรื่องของปีเก่าแล้วต้อนรับปีใหม่ เป็นญาติกับสงกรานต์ของไทยและจัดในสัปดาห์เดียวกัน'),
      offerings: [b('Scented water for washing Buddha images, and food given away to others.', 'น้ำอบสำหรับสรงน้ำพระพุทธรูป และอาหารที่ทำแจกคนอื่น')],
      whatToDo: [b('People pour or throw water in the street for several days.', 'รดน้ำและสาดน้ำกันตามถนนหลายวัน'), b('They look after older people and do a good deed for the new year.', 'ดูแลผู้ใหญ่ และทำบุญรับปีใหม่')],
      avoid: [b('Don’t splash monks or older people. Pouring water on a Buddha image is worship, so do it gently.', 'อย่าสาดน้ำใส่พระสงฆ์หรือผู้ใหญ่ ส่วนสรงน้ำพระพุทธรูปเป็นการไหว้ ให้รดเบาๆ')],
      firstTime: b('Give somebody older a small present and ask for their good wishes.', 'เอาของขวัญเล็กๆ ไปให้ผู้ใหญ่สักคน แล้วขอพร'),
      sources: [{ title: 'Myanmar traditional New Year Atā Thingyan festival', by: 'UNESCO', url: 'https://ich.unesco.org/en/RL/myanmar-traditional-new-year-ata-thingyan-festival-02085' }, { title: 'Algorithm, Program and Calculation of Myanmar Calendar', by: 'Yan Naing Aye', year: 2013, url: 'https://cool-emerald.blogspot.com/2013/06/algorithm-program-and-calculation-of.html' }],
    },
    {
      id: 'aluth-avurudu',
      names: { en: 'Sinhala and Tamil New Year', th: 'ปีใหม่สิงหลและทมิฬ ศรีลังกา', local: [{ lang: b('Sinhala', 'สิงหล'), text: 'අලුත් අවුරුද්ද' }, { lang: b('Tamil', 'ทมิฬ'), text: 'புத்தாண்டு' }] },
      origins: ['sri-lankan'],
      when: b('13 or 14 April, when the Sun enters Aries by Sri Lanka’s almanac.', '13 หรือ 14 เมษายน ตอนที่ดวงอาทิตย์เข้าราศีเมษตามปฏิทินโหรของศรีลังกา'),
      about: { from: [4, 13], to: [4, 14], says: b('13 or 14 April', '13 หรือ 14 เมษายน') },
      dates: (y) => (y === 2026 || y === 2027 ? [{ start: day(y, 4, 14) }] : []),
      whatFor: b('Sinhalese and Tamil families in Sri Lanka share one new year. The country prints a list of lucky times for everybody: when to stop work, light the stove, eat the first meal and start work again.', 'ชาวสิงหลและชาวทมิฬในศรีลังกาฉลองปีใหม่วันเดียวกัน ทางการพิมพ์เวลาฤกษ์ให้ทั้งประเทศใช้ร่วมกัน ว่าควรหยุดงาน จุดเตา กินมื้อแรก และเริ่มงานใหม่กี่โมง'),
      offerings: [b('Kiribath, a rice cake cooked in coconut milk.', 'คิริบัต ข้าวหุงกะทิกดเป็นแผ่น'), b('Kokis and kavum, small oil cakes, one crisp and one soft.', 'โกกิสกับกาวุม ขนมทอดชิ้นเล็ก แบบกรอบกับแบบนุ่ม')],
      whatToDo: [b('Families put work down for some hours between the years.', 'หยุดงานกันหลายชั่วโมงในช่วงรอยต่อของปี'), b('They light the stove and eat the first meal together at the printed time.', 'จุดเตาและกินมื้อแรกพร้อมกันตามเวลาฤกษ์')],
      avoid: [b('Shops close in the quiet hours, so don’t plan shopping or meetings then.', 'ช่วงหยุดงานร้านจะปิด อย่าเพิ่งนัดประชุมหรือไปซื้อของ')],
      firstTime: b('Stop work for an hour, then share something made with rice and coconut milk.', 'พักงานสัก 1 ชั่วโมง แล้วกินของที่ทำจากข้าวกับกะทิด้วยกัน'),
      sources: [{ title: 'Auspicious times for the Sinhala and Tamil New Year 2027', by: 'Newswire', url: 'https://www.newswire.lk/om71' }, { title: 'Sinhala and Tamil New Year', by: 'Ada Derana', url: 'https://adaderana.lk/news/121210' }, { title: 'Sinhala Avurudu Nakath', by: 'Lakpura', url: 'https://www.lakpura.com/pages/sinhala-avurudu-nakath' }],
    },
    {
      id: 'khmer-new-year',
      names: { en: 'Khmer New Year', th: 'ปีใหม่เขมร (โจลชนัมทเมย)', local: [{ lang: b('Khmer', 'เขมร'), text: 'បុណ្យចូលឆ្នាំថ្មី' }] },
      origins: ['khmer'],
      when: b('Three or four days from 13 or 14 April.', '3 ถึง 4 วัน เริ่ม 13 หรือ 14 เมษายน'),
      about: { from: [4, 13], to: [4, 16], says: b('From 13 or 14 April', 'เริ่ม 13 หรือ 14 เมษายน') },
      dates: (y) => (y === 2026 || y === 2027 ? [{ start: day(y, 4, 14), end: day(y, 4, 16) }] : []),
      whatFor: b('The harvest is over and a new year starts. Families in Cambodia come home, make offerings and ask their elders to forgive the year’s mistakes.', 'เกี่ยวข้าวเสร็จแล้วก็ขึ้นปีใหม่ ครอบครัวชาวกัมพูชากลับมาอยู่พร้อมหน้า ไหว้สิ่งศักดิ์สิทธิ์ที่บ้าน และขอขมาผู้ใหญ่'),
      offerings: [b('A table at home with fruit, flowers, candles and incense.', 'โต๊ะไหว้ที่บ้าน มีผลไม้ ดอกไม้ เทียน และธูป'), b('Presents for parents, and gifts for people who have little.', 'ของขวัญให้พ่อแม่ และของช่วยคนที่ขาดแคลน')],
      whatToDo: [b('People build small sand mounds at the pagoda.', 'ก่อเจดีย์ทรายที่วัด'), b('On the last day they bathe Buddha images, then pour water for their parents and elders.', 'วันสุดท้ายสรงน้ำพระพุทธรูป แล้วรดน้ำพ่อแม่และผู้ใหญ่')],
      firstTime: b('Tell a parent or grandparent you are sorry for something, and ask for their blessing.', 'ขอโทษพ่อแม่หรือปู่ย่าตายายสักเรื่อง แล้วขอพร'),
      sources: [{ title: 'Khmer New Year: things to know about Cambodia’s largest festival', by: 'Cambodianess', url: 'https://cambodianess.com/index.php/article/khmer-new-year-things-to-know-about-cambodias-largest-festival' }, { title: 'Cambodia has 22 public holidays in 2027', by: 'Cambodianess', url: 'https://cambodianess.com/article/cambodia-has-22-public-holidays-in-2027' }],
    },
    {
      id: 'pchum-ben',
      names: { en: 'Pchum Ben, for the ancestors', th: 'ภชุมบิณฑ์ วันสารทเขมร', local: [{ lang: b('Khmer', 'เขมร'), text: 'ភ្ជុំបិណ្ឌ' }] },
      origins: ['khmer'],
      when: b('Fifteen days in September or October, while the moon shrinks. The last day is the main one.', '15 วันข้างแรมในเดือนกันยายนหรือตุลาคม วันสุดท้ายเป็นวันสำคัญที่สุด'),
      about: { from: [9, 16], to: [10, 15], says: b('Mid-September to mid-October', 'กลางกันยายนถึงกลางตุลาคม') },
      dates: (y) => (PCHUM_BEN[y] ? [{ start: addDays(PCHUM_BEN[y], -14), end: PCHUM_BEN[y], main: PCHUM_BEN[y] }] : []),
      whatFor: b('Families bring food to the monks for up to seven generations of ancestors, and for people who have nobody left to remember them. It is the Khmer cousin of Sart Thai.', 'ครอบครัวนำอาหารไปถวายพระ อุทิศให้บรรพบุรุษย้อนไปถึง 7 รุ่น และให้ผู้ล่วงลับที่ไม่มีญาติ เป็นญาติกับวันสารทไทย'),
      offerings: [b('Rice and home-cooked food for the monks.', 'ข้าวและกับข้าวที่ทำเอง ถวายพระ')],
      whatToDo: [b('People visit several pagodas over the fifteen days.', 'ไปทำบุญหลายวัดในช่วง 15 วัน'), b('On the last day the whole family goes together.', 'วันสุดท้ายไปกันทั้งครอบครัว')],
      avoid: [b('Dress and speak as you would at a memorial.', 'แต่งตัวและพูดจาให้เหมาะกับงานทำบุญอุทิศ')],
      firstTime: b('Cook a dish that somebody in your family used to love, and give some away in their name.', 'ทำอาหารที่คนในครอบครัวที่ล่วงลับเคยชอบ แล้วแบ่งให้คนอื่นในนามของเขา'),
      sources: [{ title: 'Pchum Ben explained: what you need to know about the festival of ancestors', by: 'Cambodianess', url: 'https://cambodianess.com/index.php/article/pchum-ben-explained-what-you-need-to-know-about-the-festival-of-ancestors' }, { title: 'Cambodia has 22 public holidays in 2027', by: 'Cambodianess', url: 'https://cambodianess.com/article/cambodia-has-22-public-holidays-in-2027' }],
    },
    {
      id: 'thadingyut',
      names: { en: 'Thadingyut, festival of lights', th: 'ตะดิงจุต ออกพรรษาของพม่า', local: [{ lang: b('Burmese', 'พม่า'), text: 'သီတင်းကျွတ်' }] },
      origins: ['burmese'],
      when: b('Three days around the October full moon.', '3 วันรอบวันเพ็ญราวเดือนตุลาคม'),
      about: { from: [10, 1], to: [10, 31], says: b('Around the October full moon', 'ราววันเพ็ญเดือนตุลาคม') },
      dates: (y) => {
        const full = thadingyut(y)
        return full ? [{ start: addDays(full, -1), end: addDays(full, 1), main: full }] : []
      },
      whatFor: b('The monks’ rains retreat ends, as at Thai Ok Phansa. Lights stand for the Buddha’s way down from heaven after he taught his mother.', 'พระออกพรรษา ตรงกับช่วงเดียวกับไทย แสงไฟหมายถึงทางที่พระพุทธเจ้าเสด็จลงจากสวรรค์หลังทรงเทศน์โปรดพระพุทธมารดา'),
      offerings: [b('Candles and lamps at pagodas and homes.', 'เทียนและโคมไฟที่เจดีย์และที่บ้าน'), b('Fruit and small gifts for parents, teachers and elders.', 'ผลไม้และของขวัญเล็กๆ ให้พ่อแม่ ครู และผู้ใหญ่')],
      whatToDo: [b('Younger people visit their elders, thank them and ask forgiveness. Elders often answer with a blessing and pocket money.', 'คนรุ่นลูกหลานไปหาผู้ใหญ่ ขอบคุณและขอขมา ผู้ใหญ่มักให้พรและให้เงินติดกระเป๋า')],
      avoid: [b('Never leave a candle alone.', 'อย่าจุดเทียนทิ้งไว้โดยไม่มีคนเฝ้า')],
      firstTime: b('Take fruit to somebody older, and say sorry for anything you did wrong this year.', 'เอาผลไม้ไปฝากผู้ใหญ่ แล้วขอโทษเรื่องที่ทำไม่ดีในปีนี้'),
      sources: [{ title: 'The magical Thadingyut festival', by: 'San José State University', url: 'https://www.sjsu.edu/isss/news/magical-thadingyut-festival.php' }, { title: 'Full Moon Day of Thadingyut', by: 'Office Holidays', url: 'https://www.officeholidays.com/holidays/myanmar/full-moon-day-of-thadingyut' }, { title: 'Algorithm, Program and Calculation of Myanmar Calendar', by: 'Yan Naing Aye', year: 2013, url: 'https://cool-emerald.blogspot.com/2013/06/algorithm-program-and-calculation-of.html' }],
    },
    {
      id: 'nyepi',
      notice: 'plain',
      names: { en: 'Nyepi, Bali’s day of silence', th: 'เญปี วันแห่งความเงียบของบาหลี', local: [{ lang: b('Balinese', 'บาหลี'), text: 'Nyepi' }] },
      origins: ['balinese'],
      when: b('A day in March, at the dark moon that starts the Balinese year. It runs from 6 in the morning until 6 the next morning.', 'วันหนึ่งในเดือนมีนาคม ตรงคืนเดือนมืดที่ขึ้นปีใหม่ของบาหลี เริ่ม 06:00 น. ถึง 06:00 น. ของวันถัดไป'),
      about: { from: [3, 5], to: [4, 2], says: b('A day in March', 'วันหนึ่งในเดือนมีนาคม') },
      dates: (y) => (NYEPI[y] ? [{ start: NYEPI[y] }] : []),
      whatFor: b('Balinese Hindus begin the year in silence, to rest and look back on themselves. For a day and a night the whole island stays indoors.', 'ชาวฮินดูบาหลีเริ่มปีใหม่ด้วยความเงียบ ได้พักและทบทวนตัวเอง ทั้งเกาะอยู่แต่ในบ้าน 1 วัน 1 คืน'),
      offerings: [b('Nothing is offered by visitors. The temple offerings come in the days before.', 'คนมาเที่ยวไม่ต้องไหว้อะไร พิธีที่วัดทำกันในวันก่อนหน้า')],
      whatToDo: [b('No fire or bright light, no work, no travel and no entertainment.', 'งดจุดไฟหรือเปิดไฟสว่าง งดทำงาน งดเดินทาง และงดความบันเทิง'), b('Visitors stay inside their hotel, keep the lights low and stay quiet.', 'คนมาเที่ยวก็ต้องอยู่ในโรงแรม หรี่ไฟ และไม่ส่งเสียงดัง')],
      avoid: [b('Bali’s airport closes for the day, so don’t book a flight then. Check the date again before you travel.', 'สนามบินบาหลีปิดทั้งวัน อย่าจองเที่ยวบินวันนั้น และเช็กวันที่อีกครั้งก่อนเดินทาง')],
      firstTime: b('Wherever you are, spend an hour without your phone and with the lights low.', 'อยู่ที่ไหนก็ลองได้ ปิดมือถือ หรี่ไฟ แล้วอยู่เงียบๆ สัก 1 ชั่วโมง'),
      sources: [{ title: 'Libur nasional dan cuti bersama 2027', by: 'State Secretariat of Indonesia', url: 'https://setneg.go.id/baca/index/inilah_skb_3_menteri_libur_nasional_dan_cuti_bersama_2027' }, { title: 'All quiet in Bali on day of silence', by: 'Antara', year: 2010, url: 'https://bali.antaranews.com/berita/3840/all-quiet-in-bali-on-day-of-silence' }],
    },
    {
      id: 'galungan',
      names: { en: 'Galungan and Kuningan, when Bali’s ancestors visit', th: 'กาลุงันและกูนิงัน วันบรรพบุรุษกลับบ้านของบาหลี', local: [{ lang: b('Balinese', 'บาหลี'), text: 'Galungan' }] },
      origins: ['balinese'],
      when: b('Every 210 days, on a Wednesday. Kuningan is ten days later.', 'ทุก 210 วัน ตรงวันพุธ ส่วนกูนิงันอยู่หลังจากนั้น 10 วัน'),
      dates: (y) => [...GALUNGAN(y).map((start) => ({ start, name: b('Galungan', 'กาลุงัน') })), ...KUNINGAN(y).map((start) => ({ start, name: b('Kuningan', 'กูนิงัน') }))].sort((p, q) => p.start.month - q.start.month || p.start.day - q.start.day),
      whatFor: b('Balinese Hindus celebrate good winning over bad. The ancestors are said to come home at Galungan and go back at Kuningan.', 'ชาวฮินดูบาหลีฉลองที่ความดีชนะความชั่ว เชื่อกันว่าบรรพบุรุษกลับมาบ้านวันกาลุงัน และกลับไปวันกูนิงัน'),
      offerings: [b('Families set out food, fruit and flowers for the ancestors.', 'ครอบครัวจัดอาหาร ผลไม้ และดอกไม้ไหว้บรรพบุรุษ'), b('A tall curved bamboo pole, the penjor, stands in front of each house.', 'หน้าบ้านปักเปินจอร์ ไม้ไผ่ลำสูงปลายโค้งที่ตกแต่งไว้สวยงาม')],
      whatToDo: [b('People go home to their villages, pray together and share a feast.', 'กลับบ้านเกิด ไหว้ด้วยกัน แล้วกินเลี้ยง')],
      avoid: [b('In a temple wear a sarong and sash, don’t step on offerings, and ask before taking a photo.', 'เข้าวัดต้องนุ่งโสร่งและคาดผ้าที่เอว อย่าเหยียบของไหว้ และขออนุญาตก่อนถ่ายรูป')],
      firstTime: b('Put fresh flowers by a family photo and invite somebody home for a meal.', 'วางดอกไม้สดข้างรูปครอบครัว แล้วชวนคนมากินข้าวที่บ้าน'),
      sources: [{ title: 'Apa itu Hari Raya Galungan dan Kuningan di Bali?', by: 'detikEdu, citing the Ministry of Religious Affairs', url: 'https://www.detik.com/edu/detikpedia/d-8218024/apa-itu-hari-raya-galungan-dan-kuningan-di-bali-ini-penjelasan-dan-jadwalnya' }, { title: 'Galungan and Kuningan in Bali: what travellers need to know', by: 'Time Out', url: 'https://www.timeout.com/asia/news/galungan-and-kuningan-in-bali-what-travellers-need-to-know-051126' }],
    },
    {
      id: 'bali-saraswati',
      names: { en: 'Saraswati, Bali’s day of learning', th: 'วันพระสุรัสวดีของบาหลี', local: [{ lang: b('Balinese', 'บาหลี'), text: 'Saraswati' }] },
      origins: ['balinese'],
      when: b('Every 210 days, on a Saturday.', 'ทุก 210 วัน ตรงวันเสาร์'),
      dates: (y) => cycle(day(2027, 5, 29), 210)(y).map((start) => ({ start })),
      whatFor: b('Thanks to Saraswati, the goddess of learning. Books, palm-leaf writings and pens are gathered and honoured.', 'ขอบคุณพระสุรัสวดี เทวีแห่งความรู้ โดยรวบรวมหนังสือ ใบลาน และเครื่องเขียนมาไหว้'),
      offerings: [b('An offering set before the books by the family or the school.', 'เครื่องไหว้ที่บ้านหรือโรงเรียนจัดวางไว้หน้าหนังสือ')],
      whatToDo: [b('Pupils and students pray at school in the morning.', 'ตอนเช้านักเรียนนักศึกษาไหว้ด้วยกันที่โรงเรียน')],
      avoid: [b('Don’t walk into a school or temple ceremony without being invited.', 'อย่าเดินเข้าไปในพิธีของโรงเรียนหรือวัดถ้าไม่มีใครชวน')],
      firstTime: b('Tidy your books, and thank somebody who taught you.', 'จัดชั้นหนังสือ แล้วขอบคุณคนที่เคยสอน'),
      sources: [{ title: 'Umat Hindu rayakan Hari Saraswati', by: 'Antara Bali', url: 'https://bali.antaranews.com/berita/10566/umat-hindu-rayakan-hari-saraswati' }, { title: 'Hari Raya Saraswati: sejarah dan maknanya', by: 'Tirto', url: 'https://tirto.id/kapan-hari-raya-saraswati-2025-umat-hindu-sejarah-maknanya-hhaR' }],
    },
    {
      id: 'tumpek-wariga',
      names: { en: 'Tumpek Wariga, Bali’s thanks to trees', th: 'ตุมเปกวารีกา วันขอบคุณต้นไม้ของบาหลี', local: [{ lang: b('Balinese', 'บาหลี'), text: 'Tumpek Wariga' }] },
      origins: ['balinese'],
      when: b('Every 210 days, on the Saturday 25 days before Galungan.', 'ทุก 210 วัน ตรงวันเสาร์ก่อนกาลุงัน 25 วัน'),
      dates: (y) => cycle(day(2026, 5, 23), 210)(y).map((start) => ({ start })),
      whatFor: b('Balinese Hindus thank God for trees and plants, and ask for good fruit in time for Galungan.', 'ชาวฮินดูบาหลีขอบคุณพระเจ้าที่ประทานต้นไม้ และขอให้ออกผลดีทันวันกาลุงัน'),
      offerings: [b('Fruit, flowers and a soft rice porridge with coconut and palm sugar.', 'ผลไม้ ดอกไม้ และข้าวต้มเนื้อนุ่มใส่มะพร้าวกับน้ำตาลปี๊บ')],
      whatToDo: [b('Families set the offerings under the trees in their garden.', 'แต่ละบ้านเอาของไหว้ไปวางใต้ต้นไม้ในสวน'), b('The head of Bali’s Hindu council asks people to plant fruit trees at home.', 'ประธานสภาฮินดูบาหลีชวนคนปลูกไม้ผลที่บ้าน')],
      firstTime: b('Plant something, or water a tree near your home.', 'ปลูกต้นไม้สักต้น หรือรดน้ำต้นไม้แถวบ้าน'),
      sources: [{ title: 'Tumpek Wariga, kearifan Bali jaga lingkungan', by: 'Mongabay Indonesia', year: 2014, url: 'https://mongabay.co.id/2014/11/26/tumpek-wariga-kearifan-bali-jaga-lingkungan/' }, { title: 'Tumpek Wariga', by: 'Good News From Indonesia', year: 2021, url: 'https://www.goodnewsfromindonesia.id/2021/07/08/tumpek-wariga-ungkapan-syukur-masyarakat-bali-atas-kesuburan-tanaman' }],
    },
    {
      id: 'gawai-dayak',
      names: { en: 'Gawai Dayak, thanks for the rice', th: 'กาไวดายัก เทศกาลขอบคุณข้าวของชาวดายัก', local: [{ lang: b('Iban', 'อีบัน'), text: 'Gawai Dayak' }] },
      origins: ['dayak'],
      when: b('1 and 2 June.', '1 และ 2 มิถุนายน'),
      dates: everyYear(6, 1, 2),
      whatFor: b('The Iban, Bidayuh and other Dayak peoples of Sarawak give thanks for the rice harvest and wish for a good year. Families in the longhouses open their doors.', 'ชาวอีบัน บีดายูห์ และชาวดายักกลุ่มอื่นในรัฐซาราวักขอบคุณที่ได้ข้าวดี และขอให้ปีหน้าดีด้วย คนในบ้านยาวเปิดประตูต้อนรับแขก'),
      offerings: [b('Rice wine (tuak) and cakes for guests.', 'เหล้าข้าวที่เรียกว่าตวก กับขนม ไว้รับแขก'), b('The household makes its own food offering. Guests don’t take part in that.', 'เจ้าของบ้านจัดอาหารไหว้เอง แขกไม่ต้องร่วมส่วนนี้')],
      whatToDo: [b('If you are invited, bring a small gift such as fruit.', 'ถ้ามีคนชวน ให้ถือของฝากเล็กๆ เช่น ผลไม้ ไปด้วย'), b('If you don’t drink, say no politely or take a sip. Both are fine.', 'ถ้าไม่ดื่ม จะปฏิเสธอย่างสุภาพหรือจิบนิดเดียวก็ได้')],
      avoid: [b('Never enter somebody’s room in a longhouse without asking.', 'อย่าเข้าห้องใครในบ้านยาวถ้ายังไม่ได้ขอ')],
      firstTime: b('Eat rice with your family and thank the people who grew it.', 'กินข้าวกับครอบครัว แล้วนึกขอบคุณคนที่ปลูก'),
      sources: [{ title: 'Gawai Dayak', by: 'Sarawak Tribune', url: 'https://www.sarawaktribune.com/?p=467042' }, { title: 'Gawai Dayak: a longhouse celebration guide', by: 'Zafigo', url: 'https://zafigo.com/culture/gawai-dayak-sarawak-longhouse-celebration-guide/' }],
    },
  ],
} satisfies WorldFestivals
