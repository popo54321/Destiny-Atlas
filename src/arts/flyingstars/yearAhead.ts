// Feng shui on the Year ahead page: where the month's flying stars (流月) put their worst and best
// luck in a home, and each 立春 in the window, when the year's stars (流年) move. The boards are the
// same ones the Feng shui calendar and Readings use. The stars give each part of a home its own
// luck, never the person a good or bad month, so nothing here is rated. A home's own chart is read
// on the Feng shui calendar, where the homes are saved.
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import type { YMD } from '../../calendar/gooddays/types.ts'
import { solarYearMonth, type Star } from '../../core/luoshu/index.ts'
import { Lunar, Solar } from 'lunar-typescript'
import { msOf, ymdOf } from '../../yearahead/dates.ts'
import type { ArtMonth, YaEvent } from '../../yearahead/types.ts'
import type { YaWords } from '../../yearahead/words.types.ts'
import { GOOD_MANSIONS, monthOverlay, periodOfYear, yearOverlay, type Overlay, type Palace } from './flyingstars.ts'
import { yearNoBuilding } from './home.ts'
import type { FsMonthFacts, GoodStar } from './yearAheadWords.ts'

const placeOf = (o: Overlay, s: Star) => (Object.keys(o.board) as Palace[]).find((p) => o.board[p] === s)!

/**
 * The part of the home with the month's or year's best luck: the star of the period running now,
 * then the next period's, then the other good stars (1, 8, 6, 4), skipping the middle and any part
 * that is to be left quiet.
 */
function bestPart(o: Overlay, now: Star, quiet: Palace[]): { palace: Palace; star: GoodStar } | null {
  const order = [...new Set([now, (now % 9) + 1, 1, 8, 6, 4])].filter((s) => s !== 5 && s !== 2 && s !== 3 && s !== 7) as GoodStar[]
  for (const star of order) {
    const palace = placeOf(o, star)
    if (palace !== 'C' && !quiet.includes(palace)) return { palace, star }
  }
  return null
}

const isMine = (p: GdPerson, palace: Palace) => !!p.kua && GOOD_MANSIONS.some((m) => p.kua!.dirs[m] === palace)

/** The month's board: the solar month holding the 15th, which begins early in this calendar month. */
export function monthFacts(p: GdPerson, mid: number): FsMonthFacts {
  const s = solarYearMonth(mid)
  const y = yearOverlay(s.year)
  const m = monthOverlay(s.year, s.month)
  const quiet = [y.afflictions.five, m.afflictions.five, y.afflictions.two, m.afflictions.two, m.afflictions.breaker.palace]
  const best = bestPart(m, periodOfYear(s.year), quiet)
  const d = ymdOf(mid)
  const start = Solar.fromYmd(d.year, d.month, 15).getLunar().getPrevJie().getSolar()
  return {
    five: m.afflictions.five,
    two: m.afflictions.two,
    yearFive: y.afflictions.five,
    best: best ? { ...best, mine: isMine(p, best.palace) } : null,
    centre: m.center,
    from: { year: start.getYear(), month: start.getMonth(), day: start.getDay() },
  }
}

export function yearMonth(p: GdPerson, { mid }: { mid: number }, w: YaWords): ArtMonth {
  const f = monthFacts(p, mid)
  return { art: 'flyingstars', tone: 'neutral', title: w.flyingstars.monthTitle(f), text: w.flyingstars.monthText(f), term: w.flyingstars.monthTerm(f) }
}

/** Each 立春 in the window: the parts of the home to leave alone in the new year, and the best one. */
export function yearEvents(p: GdPerson, from: number, to: number, w: YaWords): YaEvent[] {
  const out: YaEvent[] = []
  for (let year = ymdOf(from).year; year <= ymdOf(to).year; year++) {
    const lichun = Lunar.fromYmd(year, 1, 1).getJieQiTable()['立春']
    const date: YMD = { year: lichun.getYear(), month: lichun.getMonth(), day: lichun.getDay() }
    const t = msOf(date)
    if (t < from || t >= to) continue
    const o = yearOverlay(year)
    const a = o.afflictions
    const best = bestPart(o, periodOfYear(year), [a.five, a.two])
    const f = { year, five: a.five, two: a.two, noBuilding: yearNoBuilding(a), best: best ? { ...best, mine: isMine(p, best.palace) } : null, centre: o.center }
    out.push({ art: 'flyingstars', date, tone: 'neutral', title: w.flyingstars.yearTitle(f), text: w.flyingstars.yearText(f), term: w.flyingstars.yearTerm(f) })
  }
  return out
}
