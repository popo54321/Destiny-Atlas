// What today is, for the cultures in the choice of what to see: a festival on now, and the
// Buddhist holy day (วันพระ). Loaded on its own after Home's card, as it brings the festivals along.
import { toThaiLunar } from 'suriyayatra'
import type { YMD } from '../../core/time/index.ts'
import type { Tr } from '../../i18n/lang.ts'
import { FESTIVALS } from '../../sections/festivals/data.ts'
import { lensCultures, type Lens } from '../../shared/lens/lens.ts'
import { daysBetween, festivalsOf, lastDay } from '../festivals/list.ts'

export function holyToday(today: YMD, lens: Lens): { festivals: { id: string; name: Tr }[]; wanPhra: boolean } {
  const cultures: readonly string[] = lensCultures(lens)
  const on = festivalsOf(FESTIVALS, today.year, null).filter(({ f, date }) => cultures.includes(f.culture) && daysBetween(date.start, today) >= 0 && daysBetween(today, lastDay(date)) >= 0)
  return { festivals: on.map(({ f }) => ({ id: f.id, name: f.names })), wanPhra: cultures.includes('thai') && toThaiLunar(today).holyDay }
}
