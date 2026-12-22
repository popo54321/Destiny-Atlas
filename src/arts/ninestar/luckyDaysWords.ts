// The words of the next strong days of the Japanese almanac (LuckyDays.tsx), in both languages.
import type { Against, LuckySign } from './luckyDays.ts'

export interface LuckyDaysWords {
  title: string
  note: string
  intro: string
  sign: Record<LuckySign, string>
  against: Record<Against, string>
  good: (shop: boolean) => string
  wedding: string
  foot: string
  sources: string
}

const EN: LuckyDaysWords = {
  title: 'Next lucky days in Japan',
  note: 'for a wallet, a lottery ticket or a new shop',
  intro: 'The days people in Japan look out for: the rare best days, and dates where two lucky days meet.',
  sign: {
    天赦日: 'The luckiest day of the calendar, only a few times a year.',
    己巳の日: 'The strongest day for money, once in 60 days.',
    一粒万倍日: 'What you start grows many times over. So does a debt, so don’t borrow.',
    甲子の日: 'A new round of 60 days starts, on the day of the god of wealth.',
    寅の日: 'Money you spend is said to come back.',
    巳の日: 'A day of Benzaiten, the goddess of money and the arts.',
    鬼宿日: 'The 28-day lucky day, good for almost everything.',
    大安: 'Any hour of the day is good.',
  },
  against: {
    不成就日: 'Not everyone would use this date: it is also a day when plans are said to come to nothing.',
    仏滅: 'It is also the unluckiest of the six days, so choose another date for a wedding.',
    赤口: 'Keep to around noon, 11:00 to 13:00. The rest of the day is weaker.',
    三隣亡: 'Don’t start building work on it.',
  },
  good: (shop) => (shop ? 'For: a wallet, a lottery ticket, opening a shop' : 'For: a wallet, a lottery ticket'),
  wedding: 'For a wedding or a move, use Good days, which checks the rest of the calendar too.',
  foot: 'This is an old calendar custom and nobody can promise a win. Spend only what you would spend for fun.',
  sources: 'Worked out on Japan’s calendar. What suits which day follows JR East’s JRE Media, Mynavi News and HugKum.',
}

const TH: LuckyDaysWords = {
  title: 'วันดีแบบญี่ปุ่นที่ใกล้จะถึง',
  note: 'ซื้อกระเป๋าเงิน ซื้อลอตเตอรี่ หรือเปิดร้าน',
  intro: 'วันที่คนญี่ปุ่นรอกัน คือวันที่ดีที่สุดซึ่งมีไม่กี่วันต่อปี และวันที่วันดีสองแบบมาตรงกัน',
  sign: {
    天赦日: 'วันที่ดีที่สุดในปฏิทิน มีไม่กี่วันต่อปี',
    己巳の日: 'วันโชคเรื่องเงินที่แรงที่สุด 60 วันมีครั้งเดียว',
    一粒万倍日: 'เริ่มอะไรไว้จะงอกเงยหลายเท่า หนี้ก็งอกด้วย วันนี้จึงไม่ควรยืมเงิน',
    甲子の日: 'วันแรกของรอบ 60 วัน และเป็นวันของเทพเจ้าแห่งโชคลาภ',
    寅の日: 'เชื่อกันว่าเงินที่จ่ายไปจะกลับมา',
    巳の日: 'วันของเทพีเบ็นไซเท็น เทพแห่งเงินและศิลปะ',
    鬼宿日: 'วันดีรอบ 28 วัน ดีเกือบทุกเรื่อง',
    大安: 'เวลาไหนของวันก็ดี',
  },
  against: {
    不成就日: 'บางคนเลี่ยงวันนี้ เพราะตรงกับวันที่เชื่อว่าเริ่มอะไรก็มักไม่สำเร็จ',
    仏滅: 'ตรงกับวันที่โชคน้อยที่สุดในรอบหกวัน งานแต่งให้เลือกวันอื่น',
    赤口: 'เลือกช่วงเที่ยง 11:00–13:00 น. ช่วงอื่นของวันไม่ค่อยดี',
    三隣亡: 'อย่าเริ่มงานก่อสร้างในวันนี้',
  },
  good: (shop) => (shop ? 'เหมาะกับซื้อกระเป๋าเงิน ซื้อลอตเตอรี่ เปิดร้าน' : 'เหมาะกับซื้อกระเป๋าเงิน ซื้อลอตเตอรี่'),
  wedding: 'ถ้าจะแต่งงานหรือย้ายบ้าน ให้ใช้หน้าหาฤกษ์ ซึ่งดูข้ออื่นในปฏิทินให้ด้วย',
  foot: 'เป็นความเชื่อตามปฏิทินเก่า ไม่มีใครรับรองได้ว่าจะถูกรางวัล ซื้อเท่าที่จ่ายไหว',
  sources: 'คิดตามปฏิทินญี่ปุ่น ส่วนวันไหนเหมาะกับอะไร อ้างอิงจาก JRE Media ของ JR East กับ Mynavi News และ HugKum',
}

export const LUCKY_DAYS_WORDS = { en: EN, th: TH }
