// The words of the four further charts (moreCharts.ts), in both languages.
import type { Lang } from '../../i18n/lang.ts'
import type { MoreChart } from './moreCharts.ts'

export interface MoreChartsWords {
  open: string
  intro: string
  /** Each chart's name in everyday words, then the art's own. */
  title: Record<MoreChart, [string, string]>
  about: Record<MoreChart, string>
  /** What its rising sign says; `like` is the sign's short description (SIGN_PLAIN). */
  you: Record<MoreChart, (like: string) => string>
  noTime: string
  nearCheck: string
}

const EN: MoreChartsWords = {
  open: 'More charts: home, children, parents and study',
  intro: 'Each of these looks at one part of life more closely. Read them after the main chart, as extra detail.',
  title: {
    d4: ['Home chart', 'Chaturthamsa D4'],
    d7: ['Children chart', 'Saptamsa D7'],
    d12: ['Parents chart', 'Dwadasamsa D12'],
    d24: ['Study chart', 'Chaturvimsamsa D24'],
  },
  about: {
    d4: 'Your home, land and what you own.',
    d7: 'How you get on with the children around you, and what you pass on to them.',
    d12: 'You and your parents, and what you get from your family.',
    d24: 'How you learn and what helps you study.',
  },
  you: {
    d4: (like) => `When it comes to a home, you’re likely to be ${like}.`,
    d7: (like) => `With children, you come across as ${like}.`,
    d12: (like) => `With your parents, you’re likely to be ${like}.`,
    d24: (like) => `When you study, you’re likely to be ${like}.`,
  },
  noTime: 'With your birth time and birth place, each chart can also say what you’re like in that part of life.',
  nearCheck: 'These charts change every few minutes. If your birth time was rounded, take them lightly.',
}

const TH: MoreChartsWords = {
  open: 'ผังอื่นๆ: บ้าน เด็กๆ พ่อแม่ และการเรียน',
  intro: 'แต่ละผังดูเรื่องในชีวิตทีละเรื่องให้ละเอียดขึ้น ดูผังหลักก่อน แล้วค่อยมาดูตรงนี้เพิ่ม',
  title: {
    d4: ['ผังเรื่องบ้าน', 'จตุรถางศ์ D4'],
    d7: ['ผังเรื่องเด็กๆ', 'สัปตางศ์ D7'],
    d12: ['ผังเรื่องพ่อแม่', 'ทวาทศางศ์ D12'],
    d24: ['ผังเรื่องเรียน', 'จตุรวิงศางศ์ D24'],
  },
  about: {
    d4: 'ดูเรื่องบ้าน ที่ดิน และทรัพย์สิน',
    d7: 'ดูว่าคุณเข้ากับเด็กๆ รอบตัวแบบไหน และส่งต่ออะไรให้เขา',
    d12: 'ดูเรื่องคุณกับพ่อแม่ และสิ่งที่ได้จากครอบครัว',
    d24: 'ดูว่าคุณเรียนรู้แบบไหน และอะไรช่วยให้เรียนได้ดี',
  },
  you: {
    d4: (like) => `เรื่องบ้าน คุณมักเป็นคน${like}`,
    d7: (like) => `เวลาอยู่กับเด็กๆ คุณดูเป็นคน${like}`,
    d12: (like) => `เวลาอยู่กับพ่อแม่ คุณมักเป็นคน${like}`,
    d24: (like) => `เวลาเรียน คุณมักเป็นคน${like}`,
  },
  noTime: 'ถ้าใส่เวลาเกิดและสถานที่เกิด แต่ละผังจะบอกได้ด้วยว่าคุณเป็นคนแบบไหนในเรื่องนั้น',
  nearCheck: 'ผังพวกนี้เปลี่ยนทุกไม่กี่นาที ถ้าเวลาเกิดเป็นเวลาโดยประมาณ ให้อ่านไว้คร่าวๆ พอ',
}

export const MORE_CHARTS_WORDS: Record<Lang, MoreChartsWords> = { en: EN, th: TH }
