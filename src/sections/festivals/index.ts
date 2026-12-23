// Festivals and offerings (ROADMAP J8, J39): the festivals and holy days of many
// traditions, with their dates worked out for each year. One tab, loaded
// when first opened; it opens from More in the bottom bar (ROADMAP J17) and from its
// home tile.
import { lazyPage } from '../../core/ui/lazyPage.ts'
import type { SectionModule } from '../types.ts'

export const festivals: SectionModule = {
  id: 'festivals',
  name: { en: 'Festivals and offerings', th: 'เทศกาลและของไหว้' },
  note: { en: 'When festivals and holy days fall, in Thailand and around the world, and what to offer', th: 'เทศกาลและวันสำคัญของไทยและทั่วโลก ปีนี้ตรงกับวันไหน และไหว้อะไร' },
  arts: [],
  tabs: [
    {
      id: 'festivals',
      label: { en: 'Festivals and offerings', th: 'เทศกาลและของไหว้' },
      icon: '🏮',
      note: { en: 'Dates for any year, offerings, customs and calendar files', th: 'วันเทศกาลทุกปี ของไหว้ ธรรมเนียม และไฟล์ปฏิทิน' },
      Page: lazyPage(() => import('../../pages/festivals/FestivalsPage.tsx')),
    },
  ],
}
