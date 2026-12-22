// The chart a plain reading was read from: the reading comes first, the drawings and tables after it
// (ROADMAP J47), under this heading. ReadingView's list of parts links here. "Ask AI" at the heading
// takes the whole chart; the cards inside have their own.
import type { ReactNode } from 'react'
import { pick } from '../i18n/lang.ts'
import { AskAi } from '../shared/askai/AskAi.tsx'
import { chartHeadId } from './headIds.ts'
import { READING_VIEW_WORDS as W } from './viewWords.ts'

export default function ChartPart({ system, children }: { system: string; children: ReactNode }) {
  return (
    <div data-ask>
      <div className="reading-chart-head" id={chartHeadId(system)}>
        <h3>{pick(W).chartTitle}</h3>
        <p className="small muted">{pick(W).chartNote}</p>
        <AskAi title={pick(W).chartTitle} />
      </div>
      {children}
    </div>
  )
}
