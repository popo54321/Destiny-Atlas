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
  help: 'If your family follows Isan customs, choose it here. The app then counts them when it reads days for a wedding, a new home and other celebrations. Otherwise it leaves them out.',
  off: 'Don’t count',
  regions: { isan: 'Isan' },
  ask: 'Does your family follow Isan customs?',
  counted: { isan: 'Isan customs: counted' },
  about: {
    isan: [
      'For each lunar month the Isan books name one weekday to keep free of celebrations (วันจม, wan chom), such as every Friday of the first month, and another that suits them (วันฟู, wan fu). Everyday life goes on as usual on both.',
      'Other calendars may use wan fu and wan chom for different days, because they follow other books. Some days are the exact opposite. We use the Isan books here.',
      'If you’ve already booked a day, go ahead. Families differ.',
    ],
  },
}

const TH: RegionWords = {
  title: 'ธรรมเนียมของแต่ละภาค',
  help: 'ถ้าที่บ้านถือธรรมเนียมอีสาน เลือกตรงนี้ แอปจะนับด้วยตอนดูวันแต่งงาน วันขึ้นบ้านใหม่ และงานมงคลอื่นๆ ถ้าไม่เลือก แอปจะไม่เอามาคิด',
  off: 'ไม่นับ',
  regions: { isan: 'อีสาน' },
  ask: 'ที่บ้านถือธรรมเนียมอีสานไหม',
  counted: { isan: 'นับธรรมเนียมอีสานอยู่' },
  about: {
    isan: [
      'ตำราอีสานดูเดือนไทยคู่กับวันในสัปดาห์ เช่น เดือนอ้ายให้เว้นงานมงคลทุกวันศุกร์ (วันจม) ส่วนวันจันทร์เหมาะกับงานมงคล (วันฟู) พอเปลี่ยนเดือนก็เปลี่ยนวัน ทั้งสองวันใช้ชีวิตตามปกติได้',
      'ปฏิทินอื่นอาจใช้คำว่าวันฟูกับวันจมกับคนละวัน เพราะมาจากคนละตำรา บางวันกลับกันเลยก็มี ที่นี่ใช้ตำราอีสาน',
      'ถ้าจองวันไว้แล้วก็จัดได้เลย แต่ละบ้านถือไม่เหมือนกัน',
    ],
  },
}

export const REGION_WORDS: { en: RegionWords; th: RegionWords } = { en: EN, th: TH }
