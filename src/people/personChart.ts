import { computeChart, inKorea, type ChartInput, type ChartResult } from '../chart/engine/chart.ts'
import { koreanTime } from '../chart/engine/artTime.ts'
import { summerMinutes } from '../chart/engine/summerTime.ts'
import type { CountLine } from '../chart/ChartForm.tsx'
import { FORM_WORDS } from '../chart/formWords.ts'
import { birthWeekday } from 'suriyayatra'
import { THAI_DAY_START } from '../arts/thai/thai.ts'
import { formToInput, type FormState } from '../chart/formState.ts'
import { longDate } from '../i18n/dates.ts'
import { pick, type Lang } from '../i18n/lang.ts'
import { hhmm, pad2, type Place } from '../core/time/index.ts'

export function chartFor(form: FormState): { chart?: ChartResult; input?: ChartInput; error?: string } {
  try {
    const input = formToInput(form)
    return { chart: computeChart(input), input }
  } catch (e) {
    return { error: (e as Error).message }
  }
}

/** The birth place of a chart, when it has coordinates. */
export function birthPlace(c: ChartResult): Place | null {
  const { latitude, longitude, timeZone, placeName } = c.input
  return latitude != null && longitude != null ? { ...(placeName ? { name: placeName } : { name: 'birth place', th: 'สถานที่เกิด' }), latitude, longitude, timeZone } : null
}

/** English weekday names by suriyayatra's index (7 is Wednesday night). */
const WEEKDAY_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Wednesday night']

/** What each art makes of this birth, for the note on Birth details. Null until the form gives a chart. */
export function birthCount(form: FormState, lang: Lang = 'en'): CountLine[] | null {
  const w = pick(FORM_WORDS, lang)
  const { chart } = chartFor(form)
  if (!chart) return null
  const t = chart.input.time
  const out: CountLine[] = []
  if (t) {
    const clock = hhmm(t.hour * 60 + t.minute)
    const u = chart.usedLocalTime
    const { timeZone, longitude } = chart.input
    const used = hhmm(u.hour * 60 + u.minute)
    const ahead = summerMinutes(timeZone, chart.utcMillis)
    const summer = ahead ? w.summerOff(ahead) : null
    const line = (arts: string, ...text: (string | false | null)[]) => out.push({ arts, text: text.filter(Boolean).join(' ') })
    const byClock = [w.noLongitude, summer, summer && w.clockWithoutSummer(clock, used)]
    line(w.artsBySun, ...(longitude === undefined ? byClock : [w.bySun(clock, used), summer]), u.hour === 23 && w.lateNight)
    if (chart.input.borderPick) line(w.ziweiArt, w.ziweiChosen)
    const k = koreanTime(chart)!
    const korea = inKorea(timeZone)
    if (longitude === undefined && !korea) line(w.koreanArt, ...byClock, k.time.hour === 23 && w.koreanLateNight)
    else {
      const { date } = chart.input
      line(
        w.koreanArt,
        w.koreanTime(clock, hhmm(k.time.hour * 60 + k.time.minute)),
        korea ? k.minutes + ahead !== 0 && w.koreanHalfHour : w.koreanAbroad,
        summer,
        Date.UTC(k.time.year, k.time.month - 1, k.time.day) < Date.UTC(date.year, date.month - 1, date.day)
          ? w.koreanDayBefore(longDate(k.time, lang))
          : k.time.hour === 23 && w.koreanLateNight,
      )
    }
    const day = birthWeekday(chart.input.date, t.hour, t.minute, THAI_DAY_START)
    out.push({ arts: w.thaiArt, text: w.thaiDay(lang === 'th' ? day.dayTh : WEEKDAY_EN[day.index]) })
    out.push({ arts: w.artsByMoment, text: w.byMoment })
    out.push({ arts: w.burmeseArt, text: w.byNoon }, { arts: w.tibetanArt, text: w.tibetanDay }, { arts: w.javaBaliArt, text: w.javaBaliDay })
  } else out.push({ arts: w.everyArt, text: w.noTimeToAdjust })
  out.push({ arts: w.artsByDate, text: w.byDate })
  return out
}

import type { MyChart } from '../arts/bazi/myChart.ts'

export function toMyChart(c: ChartResult, name?: string): MyChart {
  const gz = (k: 'year' | 'month' | 'day' | 'hour') => {
    const p = c.pillars.find((x) => x.key === k)
    return p ? p.stem + p.branch : null
  }
  const t = c.input.time
  return {
    name: name || undefined,
    gender: c.input.gender,
    birthYear: c.input.date.year,
    birth: `${c.input.date.year}-${pad2(c.input.date.month)}-${pad2(c.input.date.day)}${t ? ` ${pad2(t.hour)}:${pad2(t.minute)}` : ''}`,
    pillars: { year: gz('year')!, month: gz('month')!, day: gz('day')!, hour: gz('hour') },
  }
}
