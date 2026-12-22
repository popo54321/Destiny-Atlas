// The line between a plain reading and the chart it was read from: the reading comes first, the
// drawings and tables after it (ROADMAP J47). ReadingView's list of parts links here.
import { pick } from '../i18n/lang.ts'
import { chartHeadId } from './headIds.ts'
import { READING_VIEW_WORDS as W } from './viewWords.ts'

export default function ChartHead({ system }: { system: string }) {
  return (
    <div className="reading-chart-head" id={chartHeadId(system)}>
      <h3>{pick(W).chartTitle}</h3>
      <p className="small muted">{pick(W).chartNote}</p>
    </div>
  )
}
