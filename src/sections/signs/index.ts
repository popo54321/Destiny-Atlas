// Signs and everyday beliefs (ลางบอกเหตุ, ROADMAP J5): everyday omens such as a
// twitching eye or a house lizard calling, what each tradition says they mean,
// the everyday dos and don'ts, and what people do to undo a bad sign. One tab,
// loaded when first opened. It was a placeholder until J5; the tab id is the same.
import { lazyPage } from '../../core/ui/lazyPage.ts'
import { ATLAS_LOOK } from '../../systems/pageTheme.ts'
import type { SectionModule } from '../types.ts'

export const signs: SectionModule = {
  id: 'signs',
  name: { en: 'Signs and everyday beliefs', th: 'ลางบอกเหตุ' },
  note: { en: 'A twitching eye, a house lizard calling, moles, things not to do, and how to undo a bad sign', th: 'ตากระตุก จิ้งจกทัก ไฝ ข้อห้ามที่คนเชื่อกัน และวิธีแก้ลางร้าย' },
  arts: [],
  look: ATLAS_LOOK,
  tabs: [
    {
      id: 'signs',
      label: { en: 'Signs', th: 'ลางบอกเหตุ' },
      icon: '🦎',
      note: { en: 'What everyday signs and moles mean in each tradition', th: 'ลางและไฝในแต่ละตำราหมายถึงอะไร' },
      Page: lazyPage(() => import('../../pages/signs/SignsPage.tsx')),
    },
  ],
}
