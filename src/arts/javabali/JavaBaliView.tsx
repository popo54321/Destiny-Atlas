// The Java and Bali reading on Readings: both birth days side by side first, since half of all people have two,
// then one tab for each island with its own list, credit and next date.
import { useState } from 'react'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { isoOf } from '../../core/time/index.ts'
import { pairOf } from '../../core/javabali/cycle.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import ChartPart from '../../reading/ChartPart.tsx'
import ReadingView from '../../reading/ReadingView.tsx'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import CopyText from '../../systems/CopyText.tsx'
import { daysOf } from './birth.ts'
import { dayName } from './calendarWords.ts'
import DayGrid from './DayGrid.tsx'
import IslandTabs from './IslandTabs.tsx'
import { islandReading, javabaliText, whyLines } from './reading.ts'
import { useIsland } from './useIsland.ts'
import { JAVABALI_WORDS } from './words.ts'
import './javabali.css'

export default function JavaBaliView({ chart, name }: { chart: ChartResult; name?: string }) {
  const [lang] = useLang()
  const w = pick(JAVABALI_WORDS, lang)
  const r = w.reading
  const [now] = useState(() => new Date())
  const [island, setIsland] = useIsland()
  const days = daysOf(chart)
  if (!days) return <p className="card">{r.range}</p>
  const reading = islandReading(days, island, now, lang)
  const two = isoOf(days.java.day) !== isoOf(days.bali.day)
  const open = !days.java.other && !days.bali.other
  // Near the change, the two islands' lines differ; with no place, both say the same thing about it once.
  const why = [...new Set([...whyLines(days, 'java', lang), ...whyLines(days, 'bali', lang)])]
  return (
    <>
      <section className="card" data-ask>
        <h2>{r.two}</h2>
        <div className="jb-two">
          {(['java', 'bali'] as const).map((i) => (
            <div key={i} className="jb-day">
              <span className="small">{w.island[i]}</span>
              <b>{dayName(days[i].day, i, lang)}</b>
            </div>
          ))}
        </div>
        {!two && <p>{r.same}</p>}
        {(two || why.length > 0) && (
          <p>
            {two && <><b>{r.why.head}</b> </>}
            {why.join(' ')} {two && open && r.why.right}
          </p>
        )}
        <p className="small muted">{r.intro}</p>
        <AskAi title={r.two} />
      </section>
      <IslandTabs island={island} onPick={setIsland} />
      <ReadingView key={island} reading={reading} title={w.together[island]} chartBelow />
      <ChartPart system={reading.system}>
        <section className="card">
          <h2>{w.grid.title}</h2>
          <p className="small">{w.grid.note}</p>
          <DayGrid key={island} island={island} mine={pairOf(days[island].day)} />
        </section>
      </ChartPart>
      <CopyText text={javabaliText(days, now, name)} />
    </>
  )
}
