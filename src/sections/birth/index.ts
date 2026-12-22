// Your birth day and year (ROADMAP J28 and J29): the clash year (ปีชง) and the birthday page
// (พระประจำวันเกิด and พระธาตุประจำปีเกิด). The clash-year tab also holds
// the unlucky ages, เบญจเพส and 厄年 (J44). Two tabs under More, each loaded when first opened.
import { lazyPage } from '../../core/ui/lazyPage.ts'
import { ATLAS_LOOK } from '../../systems/pageTheme.ts'
import type { SectionModule } from '../types.ts'

export const birth: SectionModule = {
  id: 'birth',
  name: { en: 'Your birth day and year', th: 'วันเกิดและปีเกิด' },
  note: { en: 'Whether your animal clashes with the year, and the Buddha image and prayer of your birth day', th: 'ปีนี้ชงกับปีเกิดไหม วันเกิดไหว้พระปางไหน และสวดบทไหน' },
  arts: [],
  look: ATLAS_LOOK,
  tabs: [
    {
      id: 'chong',
      label: { en: 'Clash year (ปีชง)', th: 'ปีชงและเบญจเพส' },
      icon: '🐲',
      note: { en: 'Does your animal clash this year, and the unlucky ages of Thailand and Japan', th: 'ปีนี้ชงไหม แก้ชงยังไง และเข้าเบญจเพสหรือยัง' },
      Page: lazyPage(() => import('../../pages/birth/ChongPage.tsx')),
    },
    {
      id: 'birthday',
      label: { en: 'Your birthday', th: 'พระประจำวันเกิด' },
      icon: '🪷',
      note: { en: 'The Buddha image, prayer, colour and temple of your birth day and year', th: 'พระพุทธรูป บทสวด สี และพระธาตุประจำปีเกิด' },
      Page: lazyPage(() => import('../../pages/birth/BirthdayPage.tsx')),
    },
  ],
}
