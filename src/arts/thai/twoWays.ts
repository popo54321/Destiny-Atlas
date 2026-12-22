// The two ways of working out where the planets are, said once for every page that has to explain
// why another site differs: the moves of the planets (ROADMAP J77) and the birth chart (J78).
import type { Lang } from '../../i18n/lang.ts'

export interface TwoWays {
  /** There are two ways, and which one the app uses. */
  ours: string
  /** The other one, and what it goes by. */
  indian: string
  stay: string
}

export const TWO_WAYS: Record<Lang, TwoWays> = {
  en: {
    ours: 'There are two ways to work out where the planets are, and both are used in Thailand. This page uses the traditional Thai one (สุริยยาตร์), as the Thai news and almanac pages we checked it against do.',
    indian: 'Some sites use the Indian one (ลาหิรี, Lahiri), which goes by the planets’ measured places in the sky.',
    stay: 'Choose one and stay with it. Neither site is broken.',
  },
  th: {
    ours: 'วิธีคำนวณว่าดาวอยู่ตรงไหนมีสองแบบ และในไทยใช้กันทั้งคู่ หน้านี้ใช้แบบไทยดั้งเดิม (สุริยยาตร์) แบบเดียวกับข่าวและปฏิทินดาวไทยที่เอามาเทียบ',
    indian: 'บางเว็บใช้แบบอินเดีย (ลาหิรี) ซึ่งดูจากตำแหน่งดาวที่วัดได้จริงบนฟ้า',
    stay: 'เลือกดูแบบเดียวไปเลย ไม่มีเว็บไหนคำนวณผิด',
  },
}
