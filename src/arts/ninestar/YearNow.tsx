// What a year is like for a birth star, for a page that isn't Nine Star Ki's own (ROADMAP J105). From
// December it speaks of the year about to start. Pages take it from src/arts/japaneseDays.tsx.
import type { ChartResult } from '../../chart/engine/chart.ts'
import type { YMD } from '../../core/time/date.ts'
import { shortDate, yearIn } from '../../i18n/dates.ts'
import { useLang } from '../../i18n/lang.ts'
import { HIT_WORDS } from './hitWords.ts'
import { periodEnd, starHits } from './hits.ts'
import { boardsOn, nineStarChart, yearPeriod, type Palace } from './ninestar.ts'
import { NINESTAR_YA_TH } from './yearAheadWords.th.ts'
import { NINESTAR_YA_EN } from './yearAheadWords.ts'

export function YearNow({ chart, today }: { chart: ChartResult; today: YMD }) {
  const [lang] = useLang()
  const w = lang === 'th' ? NINESTAR_YA_TH : NINESTAR_YA_EN
  const year = today.month === 12 ? today.year + 1 : boardsOn(today).year
  const p = yearPeriod(nineStarChart(chart), year)
  const mine = p.mine as Palace
  const hits = starHits(p)
  return (
    <p>
      <strong>
        {lang === 'th' ? `ปี ${yearIn(year, lang)}` : yearIn(year, lang)}: {w.yearTitle(mine)}
      </strong>{lang === 'th' ? ' ' : '. '}
      {w.yearText(mine)}
      {hits.length > 0 && ` ${HIT_WORDS[lang].plain({ hits, end: shortDate(periodEnd(p), lang) })}`}
    </p>
  )
}
