// Your birth day and year (ROADMAP J28 and J29): the clash year (ปีชง) and the birthday page
// (พระประจำวันเกิด and พระธาตุประจำปีเกิด). The clash-year tab also holds
// the unlucky ages, เบญจเพส and 厄年 (J44). The third tab is the moves of Rahu, Saturn and Jupiter (J77). Tabs under More, each loaded when first opened.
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
      note: { en: 'Does your animal clash this year, the unlucky ages, and the ages people celebrate', th: 'ปีนี้ชงไหม แก้ชงยังไง เข้าเบญจเพสหรือยัง และอายุไหนที่ฉลองกัน' },
      Page: lazyPage(() => import('../../pages/birth/ChongPage.tsx')),
    },
    {
      id: 'birthday',
      label: { en: 'Your birthday', th: 'พระประจำวันเกิด' },
      icon: '🪷',
      note: { en: 'The Buddha image, prayer, colour and temple of your birth day, and what other countries say of it', th: 'พระพุทธรูป บทสวด สี พระธาตุประจำปีเกิด และความเชื่อของที่อื่น' },
      Page: lazyPage(() => import('../../pages/birth/BirthdayPage.tsx')),
    },
    {
      id: 'moves',
      label: { en: 'Rahu, Saturn and Jupiter moves', th: 'ราหูย้าย เสาร์ย้าย พฤหัสย้าย' },
      icon: '🪐',
      note: { en: 'The dates these planets change sign, and which part of your life each one turns to', th: 'ย้ายวันไหน มีผลกับเรื่องอะไรของคุณ และควรทำอะไร' },
      Page: lazyPage(() => import('../../pages/moves/MovesPage.tsx')),
    },
  ],
}
