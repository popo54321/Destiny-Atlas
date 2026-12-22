// The sources of the two birth pages (ปีชง and Your birthday), each opened and read in December 2026.
import type { Source } from '../content.types.ts'

const s = (title: string, by: string, url: string): Source => ({ title, by, url })

/** ปีชง: the lists, what each kind means, when the year changes and what people do. */
export const CHONG_SOURCES: Source[] = [
  s('ปีชง 2570: ฉลู มะแม จอ มะโรง', 'PPTV HD 36', 'https://www.pptvhd36.com/news/ไลฟ์สไตล์/287008'),
  s('ปีชง 2570', 'Sanook', 'https://www.sanook.com/horoscope/337326/'),
  s('ปีชง 2569', 'ฐานเศรษฐกิจ', 'https://www.thansettakij.com/general-news/651345'),
  s('ปีชง 2568', 'Wongnai', 'https://www.wongnai.com/articles/unlucky-year-2025'),
  s('ปีชง 2567', 'KTC', 'https://www.ktc.co.th/article/knowledge/how-to-fix-brewing-year-2024'),
  s('2027羊年犯太歲生肖', 'TVBS', 'https://news.tvbs.com.tw/life/4066292'),
  s('2026馬年犯太歲生肖', '聯合新聞網 (udn)', 'https://udn.com/news/story/7268/9261870'),
  s('十二生肖三合六合六沖六害', '搜狐 (Sohu)', 'https://m.sohu.com/n/468325846/'),
  s('เกณฑ์การเปลี่ยนปีนักษัตร', 'บอกกล่าวเล่าขาน', 'https://khunatham.wordpress.com/2015/02/04/204/'),
  s('ปฏิทิน 100 ปี', 'hora.in.th', 'https://www.hora.in.th/roi-year'),
]

/** พระประจำวันเกิด: the images, their stories, the prayers and the number of rounds. */
export const DAY_SOURCES: Source[] = [
  s('พระประจำวันเกิด พร้อมบทสวด', 'Sanook', 'https://www.sanook.com/horoscope/73209/'),
  s('คาถาบูชาพระประจำวันเกิด', 'PPTV HD 36', 'https://www.pptvhd36.com/news/ไลฟ์สไตล์/190032'),
  s('บทสวดมนต์บูชาพระประจำวันเกิด', 'Wongnai', 'https://www.wongnai.com/trips/daily-prayers'),
  s('พระประจำวันเกิดของคนเกิดพุธกลางคืน', 'ศิลปวัฒนธรรม', 'https://www.silpa-mag.com/?p=141009'),
  s('ปางรำพึง', 'วิกิพีเดีย', 'https://th.wikipedia.org/wiki/ปางรำพึง'),
  s('ปางโปรดอสุรินทราหู', 'วิกิพีเดีย', 'https://th.wikipedia.org/wiki/ปางโปรดอสุรินทราหู'),
  s('ปางสมาธิ', 'วิกิพีเดีย', 'https://th.wikipedia.org/wiki/ปางสมาธิ'),
  s('Aṅgulimāla', 'Wikipedia', 'https://en.wikipedia.org/wiki/Aṅgulimāla'),
  s('Safeguard Recitals (the protective chants, with a translation)', 'Ānandajoti Bhikkhu', 'https://ancient-buddhist-texts.net/Texts-and-Translations/Safeguard/'),
]

/** พระธาตุประจำปีเกิด: the twelve chedis. */
export const CHEDI_SOURCES: Source[] = [
  s('พระธาตุประจำปีเกิด 12 นักษัตร', 'Wongnai', 'https://www.wongnai.com/trips/twelve-relics-years-of-birth'),
  s('พระธาตุประจำปีเกิด 12 ราศี', 'KTC', 'https://www.ktc.co.th/article/travel-stories/thailand/th/phra-that-of-12-star'),
  s('เกณฑ์การเปลี่ยนปีนักษัตร', 'บอกกล่าวเล่าขาน', 'https://khunatham.wordpress.com/2015/02/04/204/'),
  s('ปฏิทิน 100 ปี', 'hora.in.th', 'https://www.hora.in.th/roi-year'),
]
