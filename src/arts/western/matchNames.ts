// Western astrology on the Compatibility page: the page's name for it, and what it compares.
import type { MatchNames } from '../../match/names.ts'

export const westernMatchNames: MatchNames = {
  name: { en: 'Western', th: 'โหราศาสตร์ตะวันตก' },
  method: {
    en: 'synastry: Sun, Moon, Venus, Mars and the rising sign across the two charts',
    th: 'ดาวอาทิตย์ ดาวจันทร์ ดาวศุกร์ ดาวอังคาร และลัคนาของสองดวงเทียบกัน',
  },
  looksAt: {
    en: 'how the planets in your two charts meet: core self, feelings, love, drive and outward manner',
    th: 'ดาวในดวงของทั้งคู่เจอกันอย่างไร ทั้งตัวตน ใจ ความรัก สิ่งที่อยากทำ และบุคลิกที่คนอื่นเห็น',
  },
  work: {
    method: {
      en: 'synastry: Sun, Mercury, Jupiter, Saturn and the career point across the two charts',
      th: 'ดาวอาทิตย์ ดาวพุธ ดาวพฤหัสบดี ดาวเสาร์ และจุดการงานของสองดวงเทียบกัน',
    },
    looksAt: {
      en: 'how the planets in your two charts meet: core self, thinking, luck, duty and career aims',
      th: 'ดาวในดวงของทั้งคู่เจอกันอย่างไร ทั้งตัวตน วิธีคิด โชค ความรับผิดชอบ และเป้าหมายการงาน',
    },
  },
  kin: {
    method: {
      en: 'synastry: Sun, Moon, Mercury, Jupiter and Saturn across the two charts',
      th: 'ดาวอาทิตย์ ดาวจันทร์ ดาวพุธ ดาวพฤหัสบดี และดาวเสาร์ของสองดวงเทียบกัน',
    },
    looksAt: {
      en: 'how the planets in your two charts meet: core self, feelings, thinking, luck and duty',
      th: 'ดาวในดวงของทั้งคู่เจอกันอย่างไร ทั้งตัวตน ใจ วิธีคิด โชค และความรับผิดชอบ',
    },
  },
}
