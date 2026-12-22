// Lucky names and numbers (ชื่อมงคล เบอร์มงคล ทะเบียนรถ, ROADMAP J6, J27, J41): check a Thai
// name against the ทักษา of the birth weekday, find names that suit it, and score a phone number or a car plate the
// common Thai ways. One tab, loaded when first opened. It keeps the tab id 'names' it had
// as a placeholder. It opens from More in the bottom bar (ROADMAP J17) and from its home tile.
import { lazyPage } from '../../core/ui/lazyPage.ts'
import { ATLAS_LOOK } from '../../systems/pageTheme.ts'
import type { SectionModule } from '../types.ts'

export const names: SectionModule = {
  id: 'names',
  name: { en: 'Lucky names and numbers', th: 'ชื่อมงคล เบอร์มงคล ทะเบียนรถ' },
  note: { en: 'Find or check a name, a phone number, a plate or a house number', th: 'หาชื่อ หรือเช็กชื่อ เบอร์โทร ทะเบียนรถ และบ้านเลขที่' },
  arts: [],
  look: ATLAS_LOOK,
  tabs: [
    {
      id: 'names',
      label: { en: 'Lucky names and numbers', th: 'ชื่อและเบอร์มงคล' },
      icon: '🔢',
      note: { en: 'Your name, phone number, car plate, house and bank account', th: 'ชื่อ เบอร์โทร ทะเบียนรถ บ้านเลขที่ และเลขบัญชี' },
      Page: lazyPage(() => import('../../pages/names/NamesPage.tsx')),
    },
  ],
}
