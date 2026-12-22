// The birth-year chedi (พระธาตุประจำปีเกิด) of each animal, by its id in Places to pray, with a
// place in Thailand for the two that are abroad. The animal here is the Thai chart's
// (thaiYearOf in chong.ts); the page names the other chedi when another way of counting gives one.
import type { Branch } from '../../core/ganzhi/index.ts'
import type { Both } from '../content.types.ts'

export interface BirthChedi {
  /** Its id in src/sections/pray/data.ts. */
  place: string
  /** What people do when it is too far to go. */
  nearer?: Both
}

export const BIRTH_CHEDIS: Record<Branch, BirthChedi> = {
  子: { place: 'wat-phra-that-si-chom-thong' },
  丑: { place: 'wat-phra-that-lampang-luang' },
  寅: { place: 'wat-phra-that-cho-hae' },
  卯: { place: 'wat-phra-that-chae-haeng' },
  辰: { place: 'wat-phra-singh' },
  巳: {
    place: 'wat-chet-yot',
    nearer: {
      en: 'The chedi itself is the Mahabodhi at Bodh Gaya in India, where the Buddha became enlightened. Wat Chet Yot was built after its shape, so people in Thailand go there.',
      th: 'องค์จริงคือเจดีย์พุทธคยาในอินเดีย สถานที่ที่พระพุทธเจ้าตรัสรู้ วัดเจ็ดยอดสร้างตามแบบเจดีย์นั้น จึงไปไหว้ที่นี่แทนได้',
    },
  },
  午: {
    place: 'shwedagon-pagoda',
    nearer: {
      en: 'It is in Yangon, Myanmar. In Thailand people go to Wat Phra Borommathat in Ban Tak, Tak province.',
      th: 'อยู่ที่ย่างกุ้ง เมียนมา ถ้าไม่สะดวกไปไกล ไปไหว้ที่วัดพระบรมธาตุ อ.บ้านตาก จ.ตาก แทนได้',
    },
  },
  未: { place: 'wat-phra-that-doi-suthep' },
  申: { place: 'phra-that-phanom' },
  酉: { place: 'wat-phra-that-hariphunchai' },
  // The chedi itself is said to be in heaven; the place's own text tells that.
  戌: { place: 'wat-ket-karam' },
  亥: { place: 'wat-phra-that-doi-tung' },
}
