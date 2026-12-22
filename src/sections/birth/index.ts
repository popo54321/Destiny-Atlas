// Your birth day and year (ROADMAP J28 and J29): the clash year (ปีชง) and the birthday page
// (พระประจำวันเกิด and พระธาตุประจำปีเกิด). Two tabs under More, each loaded when first opened.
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
      label: { en: 'Clash year (ปีชง)', th: 'ปีชง' },
      icon: '🐲',
      note: { en: 'Does your animal clash this year, and what people do about it', th: 'ปีนี้ชงไหม และแก้ชงยังไง' },
      Page: lazyPage(() => import('../../pages/birth/ChongPage.tsx')),
    },
    {
      id: 'birthday',
      label: { en: 'Your birthday', th: 'พระประจำวันเกิด' },
      icon: '🪷',
      note: { en: 'The Buddha image, prayer, colour and chedi of your birth day and year', th: 'พระพุทธรูป บทสวด สี และพระธาตุประจำปีเกิด' },
      Page: lazyPage(() => import('../../pages/birth/BirthdayPage.tsx')),
    },
  ],
}
