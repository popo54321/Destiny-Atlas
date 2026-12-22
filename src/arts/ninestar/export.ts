// Nine Star Ki's section of the calendar export, with the Japanese almanac.
import { byMonths, cached, type ExportPerson } from '../../export/calendar/context.ts'
import { WEEKDAY, type DayRef } from '../../export/calendar/range.ts'
import type { ArtExport } from '../../export/calendar/arts/types.ts'
import { dashList as list } from '../../core/text/index.ts'
import { isoOf } from '../../core/time/index.ts'
import { boardsOn, dayDirections, monthPeriod, nineStarChart, nineStarMonth, PALACE_EN, relation, yearPeriod, type DayInfo, type DirectionInfo, type NineStarChart, type Period } from './ninestar.ts'
import { nineStarReading, nineStarText, starName } from './reading.ts'
import { CHOKU_TEXT, MARK_TEXT, PALACE_THEME, ROKUYO_TEXT, SPELL_TEXT } from './texts.ts'

const wd = (d: DayRef) => `${d.iso} ${WEEKDAY[d.weekday]}`

const ns = (p: ExportPerson): NineStarChart => cached(p.chart, 'ninestar', () => nineStarChart(p.chart))
const dirLine = (dirs: DirectionInfo[]) => {
  const pick = (s: DirectionInfo['status']) => dirs.filter((d) => d.status === s).map((d) => PALACE_EN[d.palace])
  return `best ${list(pick('best'))}; good ${list(pick('good'))}; not so good ${list(pick('mild'))}; avoid ${list(pick('bad'))}`
}
const periodLine = (p: Period) => `centre ${starName(p.center)}; your star in ${PALACE_THEME[p.mine].name}; directions: ${dirLine(p.dirs)}`

export const nineStarExport: ArtExport = {
  id: 'ninestar',
  title: 'Nine Star Ki 九星気学 with the Japanese almanac 暦',
  school: () => 'Modern Nine Star Ki (九星気学, as set by Sonoda Shinjirō): years from 立春 and months from the 節 solar terms; day stars switch at the 甲子 day nearest each solstice, with the leap (閏) of Japanese almanacs: when two switches are 240 days apart, the count turns 30 days early, on a 甲午 day; 六曜 and 不成就日 from the Japanese lunar date; 天赦日, 一粒万倍日, 三隣亡 and 十二直 by the solar month, counting the whole day a solar term falls on as the new month; 甲子の日, 鬼宿日, 寅の日 and 巳の日 by their own cycles; 天一天上, 大犯土, 小犯土 and 土用 as spells (土用 without its 間日).',
  timing: () => 'Day lines follow the calendar date in Japan (UTC+9), midnight to midnight; the lunar date is Japan’s, not China’s. Year and month boards change at the 節 solar terms; here a term’s whole day has the new board.',
  profile: (p, today) => nineStarText(ns(p), p.name, today),
  reading: (p) => nineStarReading(ns(p)),
  periods: (ctx) => {
    const c = ns(ctx.person)
    const out: string[] = []
    const seenY = new Set<number>()
    const seenM = new Set<string>()
    for (const d of ctx.days) {
      const s = boardsOn(d)
      if (!seenY.has(s.year)) {
        seenY.add(s.year)
        out.push(`Year from 立春 ${s.year} (${yearPeriod(c, s.year).branch}): ${periodLine(yearPeriod(c, s.year))}`)
      }
      const k = `${s.year}-${s.month}`
      if (seenM.has(k)) continue
      seenM.add(k)
      out.push(`Month ${s.branch} (in force on ${d.iso}): ${periodLine(monthPeriod(c, s.year, s.month))}`)
    }
    return out
  },
  dayFields: 'date weekday | day stem-branch | lunar month/day | 六曜 | day star | special days | spells | day officer 十二直 | day star against your main star | your day directions (for short trips and errands)',
  days: (ctx) => {
    const c = ns(ctx.person)
    const all: Map<string, DayInfo> = byMonths(ctx, nineStarMonth, (x) => isoOf(x.date))
    return ctx.days.map((d) => {
      const x = all.get(d.iso)!
      return [
        wd(d),
        x.ganzhi,
        `${x.lunar.leap ? 'leap ' : ''}${x.lunar.month}/${x.lunar.day}`,
        `${x.rokuyo} ${ROKUYO_TEXT[x.rokuyo].en}`,
        starName(x.star),
        list(x.marks.map((m) => `${m} ${MARK_TEXT[m].en} (${MARK_TEXT[m].good ? 'good' : 'bad'})`)),
        list(x.spells.map((s) => `${s} ${SPELL_TEXT[s].en}`)),
        `${x.choku} ${CHOKU_TEXT[x.choku].en}`,
        relation(c.honmei, x.star),
        dirLine(dayDirections(c, x)),
      ].join(' | ')
    })
  },
  notes: () => [`六曜: ${Object.entries(ROKUYO_TEXT).map(([k, v]) => `${k} ${v.en}: ${v.text}`).join('; ')}.`, 'Relations: same, supports-you and you-support are easy; you-control is workable; controls-you is the hard one.', 'Directions: "not so good" ones carry only a mark that some teachers leave out: your month star’s square (月命殺), the one opposite it (月命的殺), or a star opposite its own home (定位対冲). They are never good, and lighter than "avoid".'],
}
