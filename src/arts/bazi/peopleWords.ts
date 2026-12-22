// The words for the people in the chart (people.ts; ROADMAP J83), English and Thai side by side: one
// sentence on what the tie brings and one on how to get on. They must hold for someone whose parent has
// died, who has no partner or no children: nothing says that anyone is there, will come, or will go.
import { andList } from '../../core/text/index.ts'
import { thaiList } from '../../i18n/thai.ts'
import type { Element, TenGod } from '../../core/ganzhi/index.ts'
import type { Lang } from '../../i18n/lang.ts'
import type { ChartPerson, PersonKey } from './people.ts'
import type { PillarKey } from './pillars.ts'

type Two = { helps: string; costs: string }

export interface PeopleWords {
  head: Record<PersonKey, string>
  /** What the tie brings. Null for someone the chart says little about. */
  brings: (p: ChartPerson) => string | null
  /** How to get on. */
  tip: (p: ChartPerson) => string
  quietHead: string
  quiet: (keys: PersonKey[]) => string
  note: string
  how: string
  /** The three facts in the art's own words, for the details. */
  line: (p: ChartPerson, w: { god: (g: TenGod) => string; element: Record<Element, string>; pillar: Record<PillarKey, string> }) => string
}

const BRINGS_EN: Record<PersonKey, Two> = {
  mother: { helps: 'What your mother gives you is a real support.', costs: 'A mother’s care counts for a lot in your chart, sometimes more than you want.' },
  father: { helps: 'Your father’s side brings you openings and practical help.', costs: 'Your father’s wishes can weigh on you.' },
  siblings: { helps: 'Brothers, sisters and close friends stand by you.', costs: 'With brothers and sisters, money and who does what can cause friction.' },
  partner: { helps: 'A partner lifts you and adds to what you have.', costs: 'Love takes a lot of your energy.' },
  children: { helps: 'Children, your own or other people’s, bring out your best.', costs: 'Children, your own or other people’s, take a lot of your energy.' },
}
const EVEN_EN = 'There is give and take here, about the same each way.'
const CLOSE_EN = { helps: 'It is easy to feel close.', costs: 'All the same, it is easy to feel close.' }
const TIP_EN: Record<PersonKey, { calm: Two; clash: Two }> = {
  mother: {
    calm: { helps: 'Before a big decision, think of what your mother would say.', costs: 'Say kindly what you will decide for yourself.' },
    clash: { helps: 'You may argue all the same, so talk in person and early in the day.', costs: 'A little distance helps you both. Visit often and keep it short.' },
  },
  father: {
    calm: { helps: 'Learn from what your father does well.', costs: 'Listen first, then choose the way that suits you.' },
    clash: { helps: 'You may see things differently, so take one subject at a time.', costs: 'Keep to easy subjects, and leave talk of money for a calm day.' },
  },
  siblings: {
    calm: { helps: 'Share a plan or a job with one of them.', costs: 'Agree on the shares before you start, and write them down.' },
    clash: { helps: 'Quarrels pass quickly when someone speaks first. Let it be you.', costs: 'Keep your money apart, and meet over a meal.' },
  },
  partner: {
    calm: { helps: 'Say what helps you, and ask the same in return.', costs: 'Keep some time for yourself, and say so early.' },
    clash: { helps: 'Home life changes often, so make plans that can move.', costs: 'Settle one problem at a time, when you are both rested.' },
  },
  children: {
    calm: { helps: 'Make time for something you all enjoy.', costs: 'Share the looking after, and rest when you can.' },
    clash: { helps: 'They like to go their own way, so let them choose the small things.', costs: 'Keep the rules few and clear, and praise often.' },
  },
}
const WHO_EN: Record<PersonKey, string> = { mother: 'your mother', father: 'your father', siblings: 'brothers and sisters', partner: 'a partner', children: 'children' }

const pickTip = (t: Record<PersonKey, { calm: Two; clash: Two }>, p: ChartPerson) => t[p.key][p.peace === 'clash' ? 'clash' : 'calm'][p.tone === 'costs' ? 'costs' : 'helps']

const EN: PeopleWords = {
  head: { mother: 'Mother', father: 'Father', siblings: 'Brothers and sisters', partner: 'Partner', children: 'Children' },
  brings: (p) => (p.tone === 'none' ? null : [p.tone === 'even' ? EVEN_EN : BRINGS_EN[p.key][p.tone], p.peace === 'close' ? CLOSE_EN[p.tone === 'costs' ? 'costs' : 'helps'] : ''].filter(Boolean).join(' ')),
  tip: (p) => pickTip(TIP_EN, p),
  quietHead: 'Little said',
  quiet: (ks) => `Your chart says little about ${andList(ks.map((k) => WHO_EN[k]))}. That is common. It says nothing about them, or about what your life will hold.`,
  note: 'Families come in all shapes. Read each line for whoever filled that place in your life, and skip any that doesn’t fit.',
  how: 'Each person has a place, one of the pillars, and a star. The app looks at where the star is, whether its element helps your chart, and whether the place clashes with another pillar or joins it. The places and stars are those of 子平真詮, and for children 淵海子平.',
  line: (p, w) => {
    const place = p.branch ? `${w.pillar[p.place].toLowerCase()} branch ${p.branch}, ${{ clash: 'clashes with another pillar', close: 'joins another pillar', calm: 'no open clash or link' }[p.peace]}` : 'the hour pillar, not known without a birth time'
    const star = p.star ? `${w.god(p.star.god)} ${p.star.stem} (${w.element[p.star.element]}), ${p.star.hidden ? 'hidden in' : 'on'} the ${w.pillar[p.star.pillar].toLowerCase()} pillar, ${{ helps: 'helps the chart', costs: 'one to go easy on', even: 'neither helps nor harms', none: '' }[p.tone]}` : 'star not in the chart'
    return `${EN.head[p.key]}: ${star}; place: ${place}.`
  },
}

const BRINGS_TH: Record<PersonKey, Two> = {
  mother: { helps: 'สิ่งที่แม่ให้มาช่วยคุณได้มากจริงๆ', costs: 'ดวงคุณมีความห่วงใยของแม่อยู่มาก บางทีก็มากกว่าที่ต้องการ' },
  father: { helps: 'ทางพ่อช่วยเปิดทางและช่วยเรื่องที่ลงมือทำได้จริง', costs: 'บางทีคุณแบกความคาดหวังของพ่อไว้มาก' },
  siblings: { helps: 'พี่น้องและเพื่อนสนิทคอยอยู่ข้างคุณ', costs: 'กับพี่น้อง เรื่องเงินและเรื่องใครทำอะไรอาจทำให้ขัดใจกัน' },
  partner: { helps: 'คู่ช่วยส่งเสริมคุณ และทำให้สิ่งที่มีอยู่ดีขึ้น', costs: 'ความรักใช้แรงใจคุณมาก' },
  children: { helps: 'เด็กๆ ไม่ว่าลูกตัวเองหรือลูกหลานคนอื่น ช่วยดึงด้านดีของคุณออกมา', costs: 'ดูแลเด็กๆ ไม่ว่าลูกตัวเองหรือลูกหลานคนอื่น คุณเหนื่อยได้มาก' },
}
const EVEN_TH = 'ต่างคนต่างให้กันพอๆ กัน'
const CLOSE_TH = { helps: 'และสนิทกันได้ง่าย', costs: 'แต่ก็สนิทกันได้ง่าย' }
const TIP_TH: Record<PersonKey, { calm: Two; clash: Two }> = {
  mother: {
    calm: { helps: 'ก่อนตัดสินใจเรื่องใหญ่ ลองนึกดูว่าแม่จะว่าอย่างไร', costs: 'เรื่องไหนจะตัดสินใจเอง บอกกันดีๆ' },
    clash: { helps: 'แต่อาจเถียงกันบ้าง คุยกันต่อหน้าตั้งแต่ช่วงเช้าจะดีกว่า', costs: 'ห่างกันนิดหน่อยจะสบายใจทั้งคู่ ไปหาบ่อยๆ แต่ไม่ต้องอยู่นาน' },
  },
  father: {
    calm: { helps: 'เรื่องที่พ่อทำได้ดี เรียนรู้ไว้เป็นแบบอย่าง', costs: 'ฟังก่อน แล้วเลือกทางที่เหมาะกับตัวเอง' },
    clash: { helps: 'แต่อาจมองไม่ตรงกัน คุยทีละเรื่องจะง่ายกว่า', costs: 'คุยเรื่องสบายๆ ส่วนเรื่องเงินรอวันที่ใจเย็นกัน' },
  },
  siblings: {
    calm: { helps: 'ชวนกันวางแผนหรือทำอะไรด้วยกันสักเรื่อง', costs: 'ตกลงส่วนแบ่งกันก่อนเริ่ม แล้วเขียนไว้' },
    clash: { helps: 'เถียงกันแล้วหายเร็วถ้ามีคนเริ่มพูดก่อน ลองเป็นคนนั้นดู', costs: 'แยกเรื่องเงินกันไว้ แล้วนัดกินข้าวกันแทน' },
  },
  partner: {
    calm: { helps: 'บอกว่าอยากให้ช่วยเรื่องไหน แล้วถามเขากลับด้วย', costs: 'เก็บเวลาไว้ให้ตัวเองบ้าง และบอกกันแต่แรก' },
    clash: { helps: 'เรื่องที่บ้านเปลี่ยนบ่อย วางแผนเผื่อเปลี่ยนไว้', costs: 'มีปัญหาก็คุยทีละเรื่อง ตอนที่พักผ่อนพอกันทั้งคู่' },
  },
  children: {
    calm: { helps: 'หาเวลาทำเรื่องที่ชอบด้วยกัน', costs: 'แบ่งกันดูแล และพักเมื่อพักได้' },
    clash: { helps: 'เด็กๆ อยากทำตามใจตัวเอง เรื่องเล็กๆ ให้เลือกเอง', costs: 'ตั้งกฎน้อยข้อแต่ชัดเจน และชมให้บ่อย' },
  },
}
const WHO_TH: Record<PersonKey, string> = { mother: 'แม่', father: 'พ่อ', siblings: 'พี่น้อง', partner: 'คู่', children: 'ลูก' }

const TH: PeopleWords = {
  head: { mother: 'แม่', father: 'พ่อ', siblings: 'พี่น้อง', partner: 'แฟนหรือคู่ชีวิต', children: 'ลูกและเด็กๆ' },
  brings: (p) => (p.tone === 'none' ? null : [p.tone === 'even' ? EVEN_TH : BRINGS_TH[p.key][p.tone], p.peace === 'close' ? CLOSE_TH[p.tone === 'costs' ? 'costs' : 'helps'] : ''].filter(Boolean).join(' ')),
  tip: (p) => pickTip(TIP_TH, p),
  quietHead: 'เรื่องที่ดวงพูดถึงน้อย',
  quiet: (ks) => `ดวงคุณพูดถึง${thaiList(ks.map((k) => WHO_TH[k]))}ไว้น้อย เป็นเรื่องปกติ ไม่ได้บอกอะไรเกี่ยวกับตัวเขา หรือเรื่องที่จะเกิดในชีวิตคุณ`,
  note: 'ครอบครัวมีได้หลายแบบ ให้อ่านแต่ละข้อถึงคนที่ทำหน้าที่นั้นในชีวิตคุณ ข้อไหนไม่ตรงก็ข้ามไปได้',
  how: 'แต่ละคนมีตำแหน่งเป็นเสาหนึ่งในดวง และมีดาวประจำตัว แอปดูว่าดาวอยู่ตรงไหน ธาตุของดาวช่วยดวงไหม และตำแหน่งนั้นชงหรือจับคู่กับเสาอื่นไหม ตำแหน่งและดาวใช้ตาม 子平真詮 ส่วนเรื่องลูกใช้ตาม 淵海子平',
  line: (p, w) => {
    const place = p.branch ? `กิ่งของเสา${w.pillar[p.place]} ${p.branch} ${{ clash: 'ชงกับเสาอื่น', close: 'จับคู่กับเสาอื่น', calm: 'ไม่ชงและไม่จับคู่ชัดเจน' }[p.peace]}` : 'เสายาม ซึ่งยังไม่รู้เพราะไม่มีเวลาเกิด'
    const star = p.star ? `${w.god(p.star.god)} ${p.star.stem} (${w.element[p.star.element]}) ${p.star.hidden ? 'แฝงใน' : 'อยู่บน'}เสา${w.pillar[p.star.pillar]} ${{ helps: 'ช่วยดวง', costs: 'เป็นธาตุที่ควรใช้แต่น้อย', even: 'ไม่ช่วยและไม่ถ่วง', none: '' }[p.tone]}` : 'ไม่มีดาวนี้ในดวง'
    return `${TH.head[p.key]}: ${star} / ตำแหน่ง: ${place}`
  },
}

export const PEOPLE_WORDS: Record<Lang, PeopleWords> = { en: EN, th: TH }
