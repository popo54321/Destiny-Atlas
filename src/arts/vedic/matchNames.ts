// Indian astrology on the Compatibility page: the page's name for it, and what it compares.
import type { MatchNames } from '../../match/names.ts'

export const vedicMatchNames: MatchNames = {
  name: { en: 'Indian', th: 'ดวงอินเดีย' },
  method: {
    en: 'Ashtakoota, the 36-point match of the two Moons, and Mangal dosha',
    th: 'คุณมิลาน (อัษฏกูฏ) การเทียบดาวจันทร์ของทั้งคู่แบบ 36 คะแนน และกุชโทษ (มังคลิกโทษ)',
  },
  looksAt: {
    en: 'eight checks on where your Moons were at birth, out of 36 points, and the Mars mark checked before marriage',
    th: 'ดาวจันทร์ตอนเกิดของทั้งคู่ เทียบกันแปดข้อ เต็ม 36 คะแนน และโทษดาวอังคารที่ดูก่อนแต่งงาน',
  },
  work: {
    method: {
      en: 'the working kootas of the two Moons',
      th: 'กูฏที่ใช้ดูเรื่องงานจากดาวจันทร์ของทั้งคู่',
    },
    looksAt: {
      en: 'the four checks on where your Moons were at birth that matter for work',
      th: 'ดาวจันทร์ตอนเกิดของทั้งคู่ เฉพาะสี่ข้อที่ใช้ดูเรื่องงาน',
    },
  },
  kin: {
    method: {
      en: 'the kootas that describe temperament and goodwill between the two Moons',
      th: 'กูฏที่ใช้ดูอุปนิสัยและไมตรีจากดาวจันทร์ของทั้งคู่',
    },
    looksAt: {
      en: 'the four checks on where your Moons were at birth that matter for temperament and goodwill',
      th: 'ดาวจันทร์ตอนเกิดของทั้งคู่ เฉพาะสี่ข้อที่ใช้ดูอุปนิสัยและไมตรี',
    },
  },
}
