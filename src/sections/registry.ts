// Every section, and the header's order of the tabs. A new section is one folder
// here plus one line in SECTIONS; its tabs, its tile on the home page and its
// look then come with it, with nothing else rewritten.
import { charts } from './charts/index.tsx'
import { charms } from './charms/index.ts'
import { pray } from './pray/index.ts'
import { house } from './house/index.ts'
import { names } from './names/index.ts'
import { dreams } from './dreams/index.ts'
import { festivals } from './festivals/index.ts'
import { signs } from './signs/index.ts'
import { compass } from './compass/index.ts'
import { birth } from './birth/index.ts'
import { chants } from './chants/index.ts'
import type { SectionModule } from './types.ts'

/**
 * Po's order (16 December 2026): Destiny, Charms, Places to pray, then the
 * planned ones. Herbs and remedies were scrapped on 17 December 2026 at Po's
 * request, so every section is about fortune and faith. Dream meanings (J4),
 * Festivals and offerings (J8), Signs and everyday beliefs (J5), Lucky names
 * and numbers (J6) and Lucky home (J7) left the planned list and come after
 * Places to pray, in that order. The feng shui compass (J9) comes last.
 */
export const SECTIONS: readonly SectionModule[] = [charts, charms, pray, dreams, festivals, signs, names, house, compass, birth, chants]

/**
 * The order of the tabs (Po, 16 December 2026), which the home page's links follow:
 * home first, then today, then you (readings, year ahead, short readings, compatibility), then planning
 * (good days, calendar), then the other sections in their home-page order (charms,
 * places to pray, dream meanings, signs, Lucky home), then learning, and last the setup
 * and tools (birth details, export). It mixes the shell's own tabs (home, learn, people)
 * with the sections' tabs. A tab left out of this list goes at the end. Since J17 (21
 * December 2026) the header has no row of tabs: the bottom bar groups them into five
 * places, and the More page has its own order (src/app/places.ts).
 */
export const TAB_ORDER: readonly string[] = ['home', 'today', 'read', 'year', 'short', 'match', 'gooddays', 'calendar', 'charms', 'pray', 'dreams', 'signs', 'house', 'learn', 'people', 'export']
