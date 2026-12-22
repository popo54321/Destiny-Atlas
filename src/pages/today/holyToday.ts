// What today is, for the cultures in the choice of what to see: the festivals and holy days on now,
// by the same rules as the Festivals page and Today (sections/festivals/upcoming.ts), and the
// Buddhist holy day (วันพระ) on its own. Loaded after Home's card, as it brings the festivals along.
import { toThaiLunar } from 'suriyayatra'
import type { YMD } from '../../core/time/index.ts'
import type { Tr } from '../../i18n/lang.ts'
import { holyDaysOn, nameOn } from '../../sections/festivals/upcoming.ts'
import { loadToldFestivals } from '../../sections/world.ts'
import { shownOrigins, type Lens } from '../../shared/lens/lens.ts'

/** วันพระ has a line of its own on the card. */
const WAN_PHRA = 'wan-phra'

/** The same once the festivals of the followed peoples are here (J100). */
export async function holyTodayWhenReady(today: YMD, lens: Lens): Promise<ReturnType<typeof holyToday>> {
  await loadToldFestivals(shownOrigins(lens))
  return holyToday(today, lens)
}

export function holyToday(today: YMD, lens: Lens): { festivals: { id: string; name: Tr }[]; wanPhra: boolean } {
  const cultures = shownOrigins(lens)
  const on = holyDaysOn(today, cultures).filter(({ f }) => f.id !== WAN_PHRA)
  return { festivals: on.map(({ f, date }) => ({ id: f.id, name: nameOn(f, date, today) })), wanPhra: cultures.includes('thai') && toThaiLunar(today).holyDay }
}
