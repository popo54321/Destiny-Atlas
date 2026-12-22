// Thai astrology's section of the calendar export, with the Thai calendar.
import { byMonths, cached, type ExportPerson } from '../../export/calendar/context.ts'
import { WEEKDAY, type DayRef } from '../../export/calendar/range.ts'
import type { ArtExport } from '../../export/calendar/arts/types.ts'
import { dashList as list } from '../../core/text/index.ts'
import { isoOf, todayIso } from '../../core/time/index.ts'
import { DAY_PLANET_EN, DAY_PLANET_TH, S, lunarEn, thaiChart, type ThaiChart } from './thai.ts'
import { thaiReading, thaiText } from './reading.ts'
import { KALA_TEXT, TAKSA_TEXT } from './texts.ts'
import { northernDay } from './northernDays.ts'
import { getThaiRegion } from '../../shared/thaiRegion/thaiRegion.ts'
import { isanDay } from './isanDays.ts'
import { boxOf, type Mark } from './ubakong.ts'
import { taksaFeel, thaiMonth, thaiTime, yamAttakan, type ThaiDay } from './thaiDays.ts'

const northField = (date: ThaiDay['date']) => {
  const n = northernDay(date)
  return `month ${n.month}${n.free ? ', วันเสีย' : n.newYear ? ', วันพญาวัน (northern New Year, a good day)' : ''}`
}
const ISAN_EXPORT = { chom: 'วันจม, no celebrations', fu: 'วันฟู, good for celebrations', none: '-' }
/** The day lines' fields. */
const FIELDS = 'date weekday | day planet | Thai lunar date | วันพระ | กาลโยค | lucky ดิถี | bans on auspicious ceremonies | bad ดิถี names | ดิถีอัคนิโรธ | Moon ฤกษ์ from (Thai time) | the weekday in your ทักษา | ยามอัฐกาล watches good for you'
/** The five marks of ยามอุบากอง in words. */
const MARK_EN: Record<Mark, string> = { best: 'best', good: 'good', ordinary: 'ordinary', wait: 'wait if you can', skip: 'skip if you can' }
const wd = (d: DayRef) => `${d.iso} ${WEEKDAY[d.weekday]}`

const DITHI_EN: Record<string, string> = { amrit: 'nectar', sitthi: 'success', mahasitthi: 'great success', chai: 'victory', racha: 'royal' }
const HOLY_EN: Record<string, string> = { makhaBucha: 'Makha Bucha', visakhaBucha: 'Visakha Bucha', asalhaBucha: 'Asalha Bucha', khaoPhansa: 'Start of Buddhist Lent', okPhansa: 'End of Buddhist Lent', loyKrathong: 'Loy Krathong' }
const th = (p: ExportPerson, today: Date): ThaiChart => cached(p.chart, `thai-${todayIso(today)}`, () => thaiChart(p.chart, today))
const planetName = (p: number) => `${DAY_PLANET_EN[p as 1]} ${DAY_PLANET_TH[p as 1]}`
const ymd = (d: { year: number; month: number; day: number }) => isoOf(d)

export const thaiExport: ArtExport = {
  id: 'thai',
  title: 'Thai astrology โหราศาสตร์ไทย with the Thai calendar ปฏิทินไทย',
  school: () => `Thai traditional astronomy (สุริยยาตร์, sidereal) as the suriyayatra library codes it; day rules (กาลโยค, ดิถี, bans, อัคนิโรธ, เรียงหมอน) from the standard textbook of Luang Wisan Darunkorn; ทักษา from the birth weekday, Wednesday after 18:00 counting as Rahu; มหาทักษา in 360-day years.${getThaiRegion() === 'isan' ? ' The reader follows Isan customs, so วันจม and วันฟู by the Isan books (ตำราอีสาน; other calendars use the same names for other days) count for weddings, new homes, opening a business and ordination.' : getThaiRegion() === 'chiangmai' ? ' The reader follows northern Thai (Lanna) customs, so วันเสีย (days the northern calendar keeps free of celebrations, by the Chiang Mai month count) rule a day out for weddings, new homes, opening a business, a new car, ordination and other celebrations, and Chiang Mai’s wedding days (วันหัวเรียงหมอน) count for weddings.' : ''}`,
  timing: () => 'The Thai calendar always runs on Thai time (UTC+07:00), whatever place is chosen. Moon ฤกษ์ change times are Thai time; ยามอัฐกาล watches are 1½ hours from 06:00 (day) and 18:00 (night).',
  profile: (p, today) => thaiText(th(p, today), p.name),
  reading: (p, today) => thaiReading(th(p, today)),
  periods: (ctx) => {
    const c = th(ctx.person, ctx.today)
    const birth = ctx.person.chart.input.date
    const planet = c.weekday.planet
    const out: string[] = []
    const seen = new Set<string>()
    for (const on of [ctx.from, ctx.to]) {
      const m = S.mahaTaksa(planet, birth, on)
      const k = `${m.lord.planet}-${m.sub.planet}`
      if (seen.has(k)) continue
      seen.add(k)
      out.push(`มหาทักษา on ${isoOf(on)}: ruling ${planetName(m.lord.planet)} ${ymd(m.lord.start)} to ${ymd(m.lord.end)}, within it ${planetName(m.sub.planet)} ${ymd(m.sub.start)} to ${ymd(m.sub.end)}`)
    }
    const ages = new Set([S.runningAge(birth, ctx.from), S.runningAge(birth, ctx.to)])
    for (const age of ages) {
      const t = S.taksaTransitYear(planet, age)
      out.push(`ทักษาจร for running age ${age}: the count lands on ${t.landed === 9 ? 'the centre (ภูมิกลาง), where Jupiter (๕ พฤหัสบดี) stands in' : planetName(t.landed)}; places this year: ${Object.entries(t.places).map(([k, v]) => `${k} ${DAY_PLANET_EN[v]}`).join(', ')}`)
    }
    const csSeen = new Set<number>()
    for (const d of ctx.days) {
      const r = S.thaiDayRules(d)
      if (csSeen.has(r.cs)) continue
      csSeen.add(r.cs)
      out.push(`กาลโยค for CS ${r.cs} (from ${d.iso} in this range): ${Object.entries(r.kalayok).map(([k, v]) => `${S.KALA_TH[k as keyof typeof r.kalayok]} ${KALA_TEXT[k as keyof typeof KALA_TEXT].en} = ${WEEKDAY[v as number]}`).join(', ')}`)
    }
    out.push(
      'ยามอุบากอง, good times to set out, the same every week and not counted in any grade. Each weekday runs from 06:00 to 06:00. Its five marks below are for 06:00–08:24, 08:24–10:48, 10:48–13:12, 13:12–15:36 and 15:36–18:00, and again in the same order for 18:00–20:24, 20:24–22:48, 22:48–01:12, 01:12–03:36 and 03:36–06:00',
      ...WEEKDAY.map((name, i) => `ยามอุบากอง ${name}: ${[0, 1, 2, 3, 4].map((k) => MARK_EN[boxOf(i, k)]).join(', ')}`),
    )
    const fromIso = isoOf(ctx.from)
    const toIso = isoOf(ctx.to)
    for (let y = ctx.from.year; y <= ctx.to.year; y++) {
      try {
        for (const [k, d] of Object.entries(S.buddhistHolyDays(y + 543))) if (ymd(d) >= fromIso && ymd(d) <= toIso) out.push(`${HOLY_EN[k] ?? k} on ${ymd(d)}`)
      } catch {
        /* outside the library's years */
      }
    }
    return out
  },
  get dayFields() {
    return `${FIELDS}${getThaiRegion() === 'isan' ? ' | Isan day (วันจม: no celebrations; วันฟู: good for them)' : getThaiRegion() === 'chiangmai' ? ' | Northern month, and วันเสีย when northern custom keeps the day free of celebrations' : ''}`
  },
  days: (ctx) => {
    const planet = th(ctx.person, ctx.today).weekday.planet
    const region = getThaiRegion()
    const all: Map<string, ThaiDay> = byMonths(ctx, thaiMonth, (x) => x.iso)
    return ctx.days.map((d) => {
      const x = all.get(d.iso)
      if (!x) return `${wd(d)} | outside 1890–2235`
      const r = x.rules
      const mine = taksaFeel(planet, x.planet)
      const yams = yamAttakan(x.date)
        .filter((y) => taksaFeel(planet, y.planet).feel === 'good')
        .map((y) => `${y.from}–${y.to} ${DAY_PLANET_EN[y.planet]} (${taksaFeel(planet, y.planet).place})`)
      const nak = S.moonNakshatras(x.date).map((n) => `${thaiTime(n.from)} ${S.NAKSHATRA_TH[n.nakshatra - 1]} ${S.REUK_TH[n.reuk]}`)
      return [
        wd(d),
        planetName(x.planet),
        `${x.lunar.label} (${lunarEn(x.lunar)})`,
        x.lunar.holyDay ? 'วันพระ' : '-',
        list(r.kala.map((k) => `${S.KALA_TH[k]} ${KALA_TEXT[k].en}`)),
        list(r.good.map((g) => `${S.GOOD_DITHI[g].th} ${DITHI_EN[g]}`)),
        list(r.bans.map((b) => b.th)),
        list([...r.bad, r.riangmon && 'เรียงหมอน (wedding day, good)', r.mahasunMonth && 'มหาสูญ of the month']),
        r.akkhaniroth || '-',
        list(nak, '; '),
        `${mine.place} ${TAKSA_TEXT[mine.place].en} (${mine.feel})`,
        list(yams, '; '),
        ...(region === 'isan' ? [ISAN_EXPORT[isanDay(x.date) ?? 'none']] : region === 'chiangmai' ? [northField(x.date)] : []),
      ].join(' | ')
    })
  },
}
