// Korean Saju on the Year ahead page: each month's 월운 (月運), the month pillar against the chart by
// the same rule as a year's 세운, and each 입춘 in the window, when the Korean year turns (with 삼재,
// when it opens one of the three careful years). yearAhead.ts reads these through the registry
// (ARTS.saju.yearAhead).
import { Lunar, Solar } from 'lunar-typescript'
import type { ChartResult } from '../../chart/engine/chart.ts'
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import type { YMD } from '../../calendar/gooddays/types.ts'
import { BRANCH_INFO, STEM_INFO, type Branch, type Element, type Stem } from '../../core/ganzhi/index.ts'
import { msOf, ymdOf } from '../../yearahead/dates.ts'
import type { ArtMonth, YaEvent } from '../../yearahead/types.ts'
import type { YaWords } from '../../yearahead/words.types.ts'
import { baziMonthTopics } from '../bazi/yearAhead.ts'
import { sajuChart } from './chart.ts'
import type { SajuChart } from './chart.types.ts'
import { pillarMeets, seun } from './daeun.ts'
import type { SajuFlowFacts } from './yearAheadWords.ts'

const TONE = { favourable: 'good', mixed: 'mixed', challenging: 'hard' } as const

/** The person's Saju chart, worked out once for the twelve months, and for the lucky colours. */
const charts = new WeakMap<ChartResult, SajuChart>()
export function chartOf(p: GdPerson): SajuChart {
  let c = charts.get(p.chart)
  if (!c) charts.set(p.chart, (c = sajuChart(p.chart)))
  return c
}

/** A year's or month's pillar as facts for the words: its themes, what it helps with and what it rubs against. */
function factsOf(c: SajuChart, m: ReturnType<typeof pillarMeets>): SajuFlowFacts {
  const y = c.yongsin
  const elements = [...new Set<Element>([STEM_INFO[m.stem].element, BRANCH_INFO[m.branch].element])]
  return {
    stem: m.stem,
    branch: m.branch,
    stemGod: m.stemGod,
    branchGod: m.branchGod,
    verdict: m.verdict,
    helps: elements.filter((e) => e === y.yongsin || e === y.huisin),
    clash: [...new Set(m.links.filter((l) => l.zh === '六冲').flatMap((l) => l.with))],
  }
}

/** The day the Korean month holding the 15th began: the solar term (절기) before it. */
function monthStart(year: number, month: number): YMD {
  const s = Solar.fromYmd(year, month, 15).getLunar().getPrevJie().getSolar()
  return { year: s.getYear(), month: s.getMonth(), day: s.getDay() }
}

/** The month's 월운: the pillar of the Korean month that starts early in this calendar month. */
export function yearMonth(p: GdPerson, { year, month }: { year: number; month: number }, w: YaWords): ArtMonth {
  const c = chartOf(p)
  const gz = Solar.fromYmd(year, month, 15).getLunar().getMonthInGanZhiExact()
  const m = pillarMeets(c, gz[0] as Stem, gz[1] as Branch)
  const f = factsOf(c, m)
  return {
    art: 'saju',
    tone: TONE[m.verdict],
    title: w.saju.monthTitle(f),
    text: w.saju.monthText(f),
    term: w.saju.monthTerm(f, monthStart(year, month)),
    topics: baziMonthTopics(m.verdict, [m.stemGod, m.branchGod]),
  }
}

/** Each 입춘 in the window: the new year's 세운, and the 삼재 year it opens, if it does. */
export function yearEvents(p: GdPerson, from: number, to: number, w: YaWords): YaEvent[] {
  const out: YaEvent[] = []
  const y0 = ymdOf(from).year
  const c = chartOf(p)
  for (const s of seun(c, y0, ymdOf(to).year - y0 + 1)) {
    const lichun = Lunar.fromYmd(s.year, 1, 1).getJieQiTable()['立春']
    const d: YMD = { year: lichun.getYear(), month: lichun.getMonth(), day: lichun.getDay() }
    const t = msOf(d)
    if (t < from || t >= to) continue
    const f = factsOf(c, s)
    out.push({ art: 'saju', date: d, tone: TONE[s.verdict], title: w.saju.yearTitle(s.verdict), text: w.saju.yearText(f), term: w.saju.yearTerm(f) })
    if (s.samjae) out.push({ art: 'saju', date: d, tone: 'hard', title: w.saju.title(s.samjae), text: w.saju.text, term: w.saju.term(s.stem, s.branch, s.samjae) })
  }
  return out
}
