// Sukuyō's section of the calendar export.
import { type ExportPerson } from '../../export/calendar/context.ts'
import type { ArtExport } from '../../export/calendar/arts/types.ts'
import { dashList as list } from '../../core/text/index.ts'
import { WEEKDAY } from '../../export/calendar/range.ts'
import { stationUses } from './goodDays.ts'
import { stationLabel, sukuyoReading, sukuyoText } from './reading.ts'
import { STATIONS, placeOf, spellOn, stationOf, stationOn } from './sukuyo.ts'
import { SUKUYO_WORDS } from './words.ts'

const me = (p: ExportPerson) => stationOf(p.chart)
const uses = (xs: string[]) => list(xs.map((x) => SUKUYO_WORDS.en.purpose[x]))

export const sukuyoExport: ArtExport = {
  id: 'sukuyo',
  title: 'Sukuyō moon stations 宿曜',
  school: () => 'The 宿曜経 (T1299): one of 27 stations (no 牛) for each date from the old Japanese calendar, by the month table of the National Astronomical Observatory of Japan; a leap month uses the row of the month it repeats. It is counted from the calendar and seldom equals the Moon’s sidereal nakshatra. Its 鬼宿 is not the 鬼宿日 of the 28-station count in the Japanese almanac.',
  timing: () => 'Day lines follow the calendar date in Japan (UTC+9), midnight to midnight.',
  profile: (p) => sukuyoText(me(p), p.name),
  reading: (p, today) => sukuyoReading(me(p), today),
  periods: () => [],
  dayFields: 'date weekday | station of the day | what it is to your birth station (三九の秘法) | good for, by the day’s station | leave for another day | spell 凌犯期間',
  days: (ctx) =>
    ctx.days.map((d) => {
      const s = stationOn(d)
      const u = stationUses(s.i)
      return [`${d.iso} ${WEEKDAY[d.weekday]}`, stationLabel(s.i, 'en'), placeOf(me(ctx.person).i, s.i), uses(u.good), uses(u.bad), spellOn(d) ? 'yes' : '–'].join(' | ')
    }),
  notes: () => [
    `The nine places: ${(['命', '業', '胎', '栄', '衰', '安', '危', '成', '壊', '友', '親'] as const).map((p) => `${p}: ${SUKUYO_WORDS.en.day[p].text.replace(/^Today is /, '')}`).join(' ')}`,
    `The stations in order: ${STATIONS}.`,
    '凌犯期間: some teachers say good and bad days change places in these weeks. The app notes them and does not count them.',
  ],
}
