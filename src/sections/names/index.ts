// Lucky numbers (เบอร์มงคล ทะเบียนรถ, ROADMAP J6, J27): score a phone number, a car plate, a house
// number or a bank account the common Thai ways. One tab, loaded when first opened. It keeps the tab id 'names' it had
// as a placeholder. It opens from More in the bottom bar (ROADMAP J17) and from its home tile.
import { lazyPage } from '../../core/ui/lazyPage.ts'
import { ATLAS_LOOK } from '../../systems/pageTheme.ts'
import type { SectionModule } from '../types.ts'

export const names: SectionModule = {
  id: 'names',
  name: { en: 'Lucky numbers', th: 'เบอร์มงคล ทะเบียนรถ บ้านเลขที่' },
  note: { en: 'Check a phone number, a car plate, a house number or a bank account, the Thai way', th: 'เช็กเบอร์โทร ทะเบียนรถ บ้านเลขที่ และเลขบัญชี' },
  arts: [],
  look: ATLAS_LOOK,
  tabs: [
    {
      id: 'names',
      label: { en: 'Lucky numbers', th: 'เบอร์มงคล' },
      icon: '🔢',
      note: { en: 'Your phone number, car plate, house and bank account, the Thai way', th: 'เบอร์โทร ทะเบียนรถ บ้านเลขที่ และเลขบัญชี' },
      Page: lazyPage(() => import('../../pages/names/NamesPage.tsx')),
    },
  ],
}
