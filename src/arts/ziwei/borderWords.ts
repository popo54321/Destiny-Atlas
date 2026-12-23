// The words for two charts of one birth (Borders.tsx).
import type { Border } from './borders.ts'
import { pad2 } from '../../core/time/index.ts'

export interface BorderWords {
  /** The closed fold: what is special about this birth, and what is inside. */
  title: Record<Border['kind'], string>
  compare: string
  chose: (label: string) => string
  change: string
  /** A two-hour slot, a day or a month, as a name for a chart. */
  slot: (from: number, to: number) => string
  night: { same: string; next: string }
  month: (m: number) => string
  why: {
    near: (o: { minutes: number; bySun: boolean; earlier: boolean }) => string
    sun: string
    night: string
    leap: string
  }
  /** What to ask the family: the clock time where one chart changes to the other. */
  ask: (clock: string) => string
  rows: { like: string; later: string; now: string }
  same: string
  laterSame: string
  shown: string
  question: string
  use: (label: string) => string
  keep: (label: string) => string
  follows: string
  undo: string
}

const EN: BorderWords = {
  title: {
    hour: 'Your birth is close to a change of hour',
    night: 'You were born just before midnight',
    leap: 'You were born in an extra month of the Chinese calendar',
  },
  compare: 'Compare your two charts',
  chose: (label) => `You chose: ${label}`,
  change: 'See both charts again',
  slot: (from, to) => `${pad2(from)}:00 to ${pad2(to)}:00`,
  night: { same: 'The day that was ending', next: 'The day that was starting' },
  month: (m) => `Chinese month ${m}`,
  why: {
    near: ({ minutes, bySun, earlier }) =>
      `Zi Wei has a different chart for every two hours. ${bySun ? 'By the sun at your birth place' : 'By the clock'}, you were born ${minutes === 0 ? 'right at a change' : `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ${earlier ? 'after' : 'before'} a change`}, so a clock a few minutes out would give you the other chart.`,
    sun: 'Zi Wei has a different chart for every two hours. Your birth is in one slot by the sun at your birth place and in another by the clock. The app follows the sun, but some teachers follow the clock.',
    night: 'For a birth from 23:00 to midnight, some teachers count the day that was ending and others the day that was starting. The app counts the day that was starting.',
    leap: 'The Chinese calendar adds an extra month every few years. Some teachers count it as the month it repeats, and others as the month after. The app goes by the day: up to day 15 it is the first, and from day 16 the second.',
  },
  ask: (clock) => `If someone in your family remembers your birth, ask whether it was before or after ${clock} by the clock. Before means the first chart, and after means the second.`,
  rows: { like: 'What you are like', later: 'As you get older', now: 'The ten years you are in' },
  same: 'The same in both charts.',
  laterSame: 'You stay much the same all through life.',
  shown: 'shown now',
  question: 'Which one sounds more like you? Go by what you know from your own life, even if the other one sounds luckier. If you can’t tell, leave it as it is.',
  use: (label) => `Use ${label.replace(/^The /, 'the ')}`,
  keep: (label) => `Keep ${label.replace(/^The /, 'the ')}`,
  follows: 'Everything the app reads from Zi Wei follows your choice. The other arts count your birth as before.',
  undo: 'Go back to the app’s own count',
}

const TH: BorderWords = {
  title: {
    hour: 'เวลาเกิดของคุณคาบเกี่ยวสองช่วงเวลา',
    night: 'คุณเกิดก่อนเที่ยงคืนไม่นาน',
    leap: 'คุณเกิดในเดือนที่ปฏิทินจีนเพิ่มเข้ามา',
  },
  compare: 'เทียบดวงสองแบบ',
  chose: (label) => `คุณเลือก: ${label}`,
  change: 'ดูทั้งสองแบบอีกครั้ง',
  slot: (from, to) => `${pad2(from)}:00–${pad2(to)}:00 น.`,
  night: { same: 'วันที่กำลังจะหมด', next: 'วันที่กำลังจะเริ่ม' },
  month: (m) => `เดือนจีนที่ ${m}`,
  why: {
    near: ({ minutes, bySun, earlier }) =>
      `จื่อเวยเปลี่ยนผังดวงทุกสองชั่วโมง ${bySun ? 'ถ้านับตามดวงอาทิตย์ที่เมืองเกิด' : 'ถ้าดูตามนาฬิกา'} คุณเกิด${minutes === 0 ? 'ตอนเปลี่ยนช่วงพอดี' : `${earlier ? 'หลัง' : 'ก่อน'}เปลี่ยนช่วงแค่ ${minutes} นาที`} ถ้านาฬิกาตอนนั้นเดินไม่ตรง ดวงก็อาจเป็นอีกแบบได้`,
    sun: 'จื่อเวยเปลี่ยนผังดวงทุกสองชั่วโมง เวลาเกิดของคุณนับตามดวงอาทิตย์ที่เมืองเกิดได้ช่วงหนึ่ง นับตามนาฬิกาได้อีกช่วงหนึ่ง แอปนับตามดวงอาทิตย์ แต่อาจารย์บางคนนับตามนาฬิกา',
    night: 'คนที่เกิดช่วง 23:00 น. ถึงเที่ยงคืน อาจารย์บางคนนับเป็นวันที่กำลังจะหมด บางคนนับเป็นวันที่กำลังจะเริ่ม แอปนับเป็นวันที่กำลังจะเริ่ม',
    leap: 'ทุกสองสามปีปฏิทินจีนจะมีเดือนเพิ่มมาหนึ่งเดือน อาจารย์บางคนนับเป็นเดือนเดิมที่ซ้ำ บางคนนับเป็นเดือนถัดไป แอปดูจากวันที่ ถ้าไม่เกินวันที่ 15 นับแบบแรก ตั้งแต่วันที่ 16 นับแบบที่สอง',
  },
  ask: (clock) => `ถ้าในบ้านมีคนจำได้ ลองถามว่าคุณเกิดก่อนหรือหลัง ${clock} น. ตามนาฬิกา ถ้าก่อนคือแบบแรก ถ้าหลังคือแบบที่สอง`,
  rows: { like: 'นิสัยของคุณ', later: 'เมื่ออายุมากขึ้น', now: 'ช่วงสิบปีนี้' },
  same: 'เหมือนกันทั้งสองแบบ',
  laterSame: 'คุณจะเป็นแบบเดิมไปตลอดชีวิต',
  shown: 'ใช้อยู่ตอนนี้',
  question: 'แบบไหนเหมือนคุณมากกว่า ให้ดูจากชีวิตจริงที่ผ่านมา ถึงอีกแบบจะฟังดูโชคดีกว่าก็ตาม ถ้าบอกไม่ได้ก็ปล่อยไว้อย่างเดิม',
  use: (label) => `ใช้ ${label}`,
  keep: (label) => `ใช้ ${label} ต่อ`,
  follows: 'ทุกอย่างที่แอปดูจากจื่อเวยจะใช้แบบที่คุณเลือก ส่วนศาสตร์อื่นนับเวลาเกิดเหมือนเดิม',
  undo: 'กลับไปใช้แบบที่แอปนับให้',
}

export const BORDER_WORDS = { en: EN, th: TH }
