// What today is, for the cultures in the choice of what to see: the festivals and holy days on now,
// by the same rules as the Festivals page and Today (sections/festivals/upcoming.ts), and the
// Buddhist holy day (วันพระ) on its own. Loaded after Home's card, as it brings the festivals along.
import { toThaiLunar } from 'suriyayatra'
import type { YMD } from '../../core/time/index.ts'
import type { Tr } from '../../i18n/lang.ts'
import { CULTURES, type Culture } from '../../sections/festivals/types.ts'
import { holyDaysOn, nameOn } from '../../sections/festivals/upcoming.ts'
import { lensCultures, type Lens } from '../../shared/lens/lens.ts'

/** วันพระ has a line of its own on the card. */
const WAN_PHRA = 'wan-phra'

export function holyToday(today: YMD, lens: Lens): { festivals: { id: string; name: Tr }[]; wanPhra: boolean } {
  const cultures = lensCultures(lens).filter((c): c is Culture => (CULTURES as readonly string[]).includes(c))
  const on = holyDaysOn(today, cultures).filter(({ f }) => f.id !== WAN_PHRA)
  return { festivals: on.map(({ f, date }) => ({ id: f.id, name: nameOn(f, date, today) })), wanPhra: cultures.includes('thai') && toThaiLunar(today).holyDay }
}
