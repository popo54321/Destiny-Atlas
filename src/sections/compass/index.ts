// Feng shui compass (羅盤, J9): reads which way a house faces from the phone's compass, or from a
// direction typed in, and gives the house reading from the Flying Stars art. One tab, #compass,
// listed under More after Lucky home, loaded when first opened.
import { lazyPage } from '../../core/ui/lazyPage.ts'
import { ATLAS_LOOK } from '../../systems/pageTheme.ts'
import type { SectionModule } from '../types.ts'

export const compass: SectionModule = {
  id: 'compass',
  name: { en: 'Feng shui compass', th: 'เข็มทิศฮวงจุ้ย' },
  note: { en: 'Find which way your house faces, and what that means for each room', th: 'ดูว่าบ้านหันไปทางไหน และแต่ละมุมของบ้านเหมาะกับอะไร' },
  arts: [],
  look: ATLAS_LOOK,
  tabs: [
    {
      id: 'compass',
      label: { en: 'Feng shui compass', th: 'เข็มทิศฮวงจุ้ย' },
      icon: '🧭',
      note: { en: 'Point your phone out of the front door for a house reading', th: 'ถือโทรศัพท์ชี้ออกประตูหน้าบ้าน แล้วดูฮวงจุ้ยบ้าน' },
      Page: lazyPage(() => import('../../pages/compass/CompassPage.tsx')),
    },
  ],
}
