// The home, children, parents and study charts, folded under the main ones (ROADMAP J95). The sums are in moreCharts.ts.
import type { ReactNode } from 'react'
import type { Lang } from '../../i18n/lang.ts'
import { MORE_CHARTS, moreBorder, moreSign, type MoreChart } from './moreCharts.ts'
import { MORE_CHARTS_WORDS } from './moreChartsWords.ts'
import { VEDIC_WORDS } from './words.ts'
import type { VedicChart } from './vedic.ts'

export function MoreCharts({ chart, lang, nearChart, draw }: {
  chart: VedicChart
  lang: Lang
  /** "It would start from …, if you were born five minutes earlier", as for the marriage and career charts. */
  nearChart: (title: string, earlier: number | null, later: number | null) => string
  /** The drawing, in the style the person picked. */
  draw: (title: [string, string], sign: (lon: number) => number) => ReactNode
}) {
  const w = MORE_CHARTS_WORDS[lang]
  const signs = VEDIC_WORDS[lang].signPlain
  const near = (k: MoreChart) => {
    const { earlier, later } = moreBorder(chart, k)
    return earlier === null && later === null ? null : nearChart(w.title[k][0], earlier, later)
  }
  return (
    <details className="vd-more">
      <summary>{w.open}</summary>
      <p className="small">{w.intro} {chart.lagnaKnown ? w.nearCheck : w.noTime}</p>
      <div className="vd-charts">
        {MORE_CHARTS.map((k) => {
          const border = near(k)
          return (
            <div key={k}>
              {draw(w.title[k], (lon) => moreSign(k, lon))}
              <p className="small">{w.about[k]}{chart.lagnaKnown && ` ${w.you[k](signs[moreSign(k, chart.lagna.lon)].short)}`}</p>
              {border && <p className="small muted">{border}</p>}
            </div>
          )
        })}
      </div>
    </details>
  )
}
