// The words of the regional Thai customs setting (RegionChoice.tsx), in both languages.
import type { ThaiRegion } from './thaiRegion.ts'

export interface RegionWords {
  title: string
  help: string
  off: string
  regions: Record<ThaiRegion, string>
  /** The fold on Good days: asking, and saying that a region is counted. */
  ask: string
  counted: Record<ThaiRegion, string>
  /** What each region's days are. */
  about: Record<ThaiRegion, string[]>
}

const EN: RegionWords = {
  title: 'Regional Thai customs',
  help: 'If your family follows northern or Isan customs, choose one here. The app then counts them when it reads days for a wedding, a new home and other celebrations. Otherwise it leaves them out.',
  off: 'Don’t count',
  regions: { chiangmai: 'Northern', isan: 'Isan' },
  ask: 'Does your family follow northern or Isan customs?',
  counted: { chiangmai: 'Northern customs: counted', isan: 'Isan customs: counted' },
  about: {
    chiangmai: [
      'Each northern month has weekdays kept free of celebrations (วันเสีย, wan sia), such as weddings, house-warmings, shop openings and the first drive in a new car. They are about one day in four, so many results change. Work, travel and doctor’s visits go on as usual.',
      'Northern month numbers run two ahead of the central ones: Songkran falls in central month 5 and northern month 7. We count months as Chiang Mai University’s Lanna calendar does. Tai Lue and Tai Khuen families count them another way, so these days won’t match theirs.',
      'If one of you has older relatives from the north, ask them before you choose a date. If it’s already booked, keep it.',
    ],
    isan: [
      'For each lunar month the Isan books name one weekday to keep free of celebrations (วันจม, wan chom), such as every Friday of the first month, and another that suits them (วันฟู, wan fu). Everyday life goes on as usual on both.',
      'Other calendars may use wan fu and wan chom for different days, because they follow other books. Some days are the exact opposite. We use the Isan books here.',
      'If you’ve already booked a day, go ahead. Families differ.',
    ],
  },
}

const TH: RegionWords = {
  title: 'ธรรมเนียมของแต่ละภาค',
  help: 'ถ้าที่บ้านถือธรรมเนียมเหนือหรืออีสาน เลือกตรงนี้ แอปจะนับด้วยตอนดูวันแต่งงาน วันขึ้นบ้านใหม่ และงานมงคลอื่นๆ ถ้าไม่เลือก แอปจะไม่เอามาคิด',
  off: 'ไม่นับ',
  regions: { chiangmai: 'ภาคเหนือ', isan: 'อีสาน' },
  ask: 'ที่บ้านถือธรรมเนียมเหนือหรืออีสานไหม',
  counted: { chiangmai: 'นับธรรมเนียมเหนืออยู่', isan: 'นับธรรมเนียมอีสานอยู่' },
  about: {
    chiangmai: [
      'ทางเหนือแต่ละเดือนมีวันที่เว้นงานมงคล เช่น งานแต่ง ขึ้นบ้านใหม่ เปิดร้าน หรือออกรถใหม่ คนเหนือเรียกว่าวันเสีย รวมแล้วประมาณ 1 ใน 4 ของปี ผลจึงเปลี่ยนหลายวัน ส่วนทำงาน เดินทาง หรือไปหาหมอก็ทำได้ตามปกติ',
      'ทางเหนือนับเดือนเร็วกว่าภาคกลาง 2 เดือน เช่น สงกรานต์อยู่ในเดือน 5 ของภาคกลาง แต่เป็นเดือน 7 ของทางเหนือ แอปนับเดือนตามปฏิทินล้านนาของมหาวิทยาลัยเชียงใหม่ ส่วนบ้านที่เป็นไทลื้อหรือไทขืนนับเดือนอีกแบบ วันจึงไม่ตรงกัน',
      'ถ้าคุณหรือแฟนมีญาติผู้ใหญ่ทางเหนือ ลองถามก่อนเลือกวันงาน ถ้าจองวันไว้แล้วก็จัดได้เลย',
    ],
    isan: [
      'ตำราอีสานดูเดือนไทยคู่กับวันในสัปดาห์ เช่น เดือนอ้ายให้เว้นงานมงคลทุกวันศุกร์ (วันจม) ส่วนวันจันทร์เหมาะกับงานมงคล (วันฟู) พอเปลี่ยนเดือนก็เปลี่ยนวัน ทั้งสองวันใช้ชีวิตตามปกติได้',
      'ปฏิทินอื่นอาจใช้คำว่าวันฟูกับวันจมกับคนละวัน เพราะมาจากคนละตำรา บางวันกลับกันเลยก็มี ที่นี่ใช้ตำราอีสาน',
      'ถ้าจองวันไว้แล้วก็จัดได้เลย แต่ละบ้านถือไม่เหมือนกัน',
    ],
  },
}

export const REGION_WORDS: { en: RegionWords; th: RegionWords } = { en: EN, th: TH }
