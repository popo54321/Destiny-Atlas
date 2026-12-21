// Festivals and offerings (ROADMAP J8): the main Thai, Chinese, Indian and
// Japanese festivals, with their dates worked out for each year. One tab, loaded
// when first opened; it opens from More in the bottom bar (ROADMAP J17) and from its
// home tile. Its tab id is the same as when it was a planned section.
import { lazyPage } from '../../core/ui/lazyPage.ts'
import { ATLAS_LOOK } from '../../systems/pageTheme.ts'
import type { SectionModule } from '../types.ts'

export const festivals: SectionModule = {
  id: 'festivals',
  name: { en: 'Festivals and offerings', th: 'เทศกาลและของไหว้' },
  note: { en: 'When each Thai, Chinese, Indian and Japanese festival falls this year, and what to offer', th: 'เทศกาลไทย จีน อินเดีย และญี่ปุ่น ปีนี้ตรงกับวันไหน และไหว้อะไร' },
  arts: [],
  look: ATLAS_LOOK,
  tabs: [
    {
      id: 'festivals',
      label: { en: 'Festivals and offerings', th: 'เทศกาลและของไหว้' },
      icon: '🏮',
      note: { en: 'Dates for any year, offerings and customs', th: 'วันเทศกาลทุกปี ของไหว้ และธรรมเนียม' },
      Page: lazyPage(() => import('../../pages/festivals/FestivalsPage.tsx')),
    },
  ],
}
