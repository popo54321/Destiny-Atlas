// Mahabote's full reading on Readings: the reading first, then the chart it was read from.
import { useState } from 'react'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import ChartPart from '../../reading/ChartPart.tsx'
import ReadingView from '../../reading/ReadingView.tsx'
import { useLens } from '../../shared/lens/lens.ts'
import CopyText from '../../systems/CopyText.tsx'
import HouseChart from './HouseChart.tsx'
import { mahaboteOf } from './mahabote.ts'
import { mahaboteReading, mahaboteText } from './reading.ts'
import { MAHABOTE_WORDS } from './words.ts'
import './mahabote.css'

export default function MahaboteView({ chart, name }: { chart: ChartResult; name?: string }) {
  const [lang] = useLang()
  const { has } = useLens()
  const w = pick(MAHABOTE_WORDS, lang)
  const [now] = useState(() => new Date())
  const me = mahaboteOf(chart)
  if (!me) return <p className="card">{w.reading.outside}</p>
  const reading = mahaboteReading(me, now, lang)
  return (
    <>
      <ReadingView reading={reading} title={w.view.title} about={has('thai') ? w.view.besideThai : undefined} chartBelow />
      <ChartPart system={reading.system}>
        <section className="card">
          <h2>{w.view.chart}</h2>
          <p className="small">{w.view.intro}</p>
          <HouseChart year={me.year} mine={me.house} />
        </section>
      </ChartPart>
      <CopyText text={mahaboteText(me, name)} />
    </>
  )
}
