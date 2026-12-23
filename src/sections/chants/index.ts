// Chants and vows (ROADMAP J35): the prayers Thai people say most, in letters large enough to read
// aloud, and a private list of vows. Two tabs under More, each loaded when first opened.
import { lazyPage } from '../../core/ui/lazyPage.ts'
import { ATLAS_LOOK } from '../../systems/pageTheme.ts'
import type { SectionModule } from '../types.ts'

export const chants: SectionModule = {
  id: 'chants',
  name: { en: 'Chants and promises', th: 'บทสวดมนต์และการบน' },
  note: { en: 'Prayers to read aloud, with what they mean, and a private list of the promises you have made', th: 'บทสวดตัวใหญ่ อ่านตามได้ มีความหมายทุกบท และที่จดว่าบนอะไรไว้' },
  arts: [],
  look: ATLAS_LOOK,
  tabs: [
    {
      id: 'chants',
      label: { en: 'Chants', th: 'บทสวดมนต์' },
      icon: '📿',
      note: { en: 'Thai prayers in large letters, with how they sound and what they mean', th: 'อิติปิโส ชินบัญชร พาหุง แผ่เมตตา และบทบูชาเทพ' },
      Page: lazyPage(() => import('../../pages/chants/ChantsPage.tsx')),
    },
    {
      id: 'vows',
      label: { en: 'My promises and thanks', th: 'บนไว้ แก้บน' },
      icon: '📝',
      note: { en: 'What you asked for, what you promised, and when to give thanks', th: 'จดไว้ว่าบนอะไร ที่ไหน และจะแก้บนเมื่อไร' },
      Page: lazyPage(() => import('../../pages/chants/VowsPage.tsx')),
    },
  ],
}
