import { useMemo, useState } from 'react'
import HelpChangeNote from './HelpChangeNote.tsx'
import NotSure from './NotSure.tsx'
import ChartView from './ChartView.tsx'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { toExportChart } from '../../chart/engine/toExport.ts'
import { CopyForClaudeButton } from './CopyForClaudeButton.tsx'
import { baziReading } from './reading.ts'
import { useLang, pick } from '../../i18n/lang.ts'
import ChartPart from '../../reading/ChartPart.tsx'
import ReadingView from '../../reading/ReadingView.tsx'
import { TWIN } from '../saju/twin.ts'
import { BAZI_VIEW_WORDS as W } from './viewWords.ts'

export default function BaziView({ chart, name }: { chart: ChartResult; name?: string }) {
  const [today] = useState(() => new Date())
  const currentYear = today.getFullYear()
  const [lang] = useLang()
  const reading = useMemo(() => baziReading(chart, undefined, lang), [chart, lang])
  return (
    <>
      <HelpChangeNote chart={chart} />
      <NotSure chart={chart} today={today} />
      <ReadingView reading={reading} title={pick(W).profileReading} about={TWIN[lang]} chartBelow />
      <ChartPart system="bazi">
        <ChartView chart={chart} currentYear={currentYear} />
      </ChartPart>
      <div className="card copy-for-claude">
        <CopyForClaudeButton chart={toExportChart(chart, { name })} />
      </div>
    </>
  )
}
