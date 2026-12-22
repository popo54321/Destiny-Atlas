// The colour of each weekday among the Khmer and in a Persian poem (J106). A custom and a story: neither is
// "your lucky colour". The poem's table only, with no verse from it (Po, 22 December 2026).
import type { Both } from '../../content.types.ts'
import type { WorldNames } from '../world.ts'

const b = (en: string, th: string): Both => ({ en, th })
const s = (title: string, by: string, url: string) => ({ title, by, url })
const c = (hex: string, en: string, th: string) => ({ hex, name: b(en, th) })

export default {
  weekColours: [
    {
      id: 'khmer-week',
      origins: ['khmer'],
      names: b('What people wear in Cambodia', 'สีผ้าประจำวันของกัมพูชา'),
      note: b('A custom people still follow: traditional cloth in the colour of the day.', 'ธรรมเนียมที่ยังทำกันอยู่ คือใส่ผ้าพื้นเมืองตามสีของวัน'),
      days: [c('#c8312b', 'red', 'แดง'), c('#e0962b', 'dark yellow', 'เหลืองเข้ม'), c('#6b3fa0', 'purple', 'ม่วง'), c('#a9c46c', 'light green', 'เขียวอ่อน'), c('#2f8a4f', 'green', 'เขียว'), c('#2f5fa0', 'blue', 'น้ำเงิน'), c('#4e2a59', 'very dark purple', 'ม่วงเข้มเกือบดำ')],
      sources: [s('ពណ៌សំលៀកបំពាក់ខ្មែរទៅតាមថ្ងៃ', 'Phin Sreynet', 'https://phinsreynetkohkong.blogspot.com/p/blog-page.html'), s('The 7 Traditional Colors of Clothes and Uniforms in Cambodia', 'Phoenix Voyages', 'https://phoenixvoyages.com/?p=1136'), s('Intermediate Khmer, 7.2', 'Michigan State University', 'https://openbooks.lib.msu.edu/intkhmer/chapter/7-2-do-you-know/')],
    },
    {
      id: 'persian-domes',
      origins: ['iranian'],
      names: b('Seven domes in a Persian poem', 'เจ็ดโดมในบทกวีเปอร์เซีย'),
      note: b('A story, written by the poet Nizami in about 1197. A king visits a dome of another colour each day, the colour of that day’s planet. Nobody has to wear it.', 'เป็นเรื่องแต่งของกวีนิซามี ราว ค.ศ. 1197 กษัตริย์ไปเยือนโดมวันละสี ตามสีของดาวประจำวัน ไม่ใช่สีที่ต้องใส่'),
      days: [c('#e8c547', 'yellow, for the Sun', 'เหลือง ของดวงอาทิตย์'), c('#8fb59a', 'green, for the Moon', 'เขียว ของดวงจันทร์'), c('#c8312b', 'red, for Mars', 'แดง ของดาวอังคาร'), c('#35a7a5', 'turquoise, for Mercury', 'ฟ้าอมเขียว ของดาวพุธ'), c('#c9a27e', 'sandalwood brown, for Jupiter', 'น้ำตาลไม้จันทน์ ของดาวพฤหัสบดี'), c('#f4f1ea', 'white, for Venus', 'ขาว ของดาวศุกร์'), c('#1d1d22', 'black, for Saturn', 'ดำ ของดาวเสาร์')],
      sources: [s('Haft Peykar', 'Wikipedia', 'https://en.wikipedia.org/wiki/Haft_Peykar'), s('The Haft Paikar, translated by C. E. Wilson, 1924', 'Internet Archive', 'https://archive.org/details/in.ernet.dli.2015.500281')],
    },
  ],
} satisfies Partial<WorldNames>
