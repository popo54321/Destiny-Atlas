// The Tibetan art's full reading on Readings: the reading first, then the year's directions, then the elements
// and pebbles it was read from.
import { useState } from 'react'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import ChartPart from '../../reading/ChartPart.tsx'
import ReadingView from '../../reading/ReadingView.tsx'
import CopyText from '../../systems/CopyText.tsx'
import { PebbleTable } from './PebbleTable.tsx'
import SeatCard from './SeatCard.tsx'
import { carefulNow, tibetanReading, tibetanText } from './reading.ts'
import { tibetanOf, yearNow } from './tibetan.ts'
import { TIBETAN_WORDS } from './words.ts'
import './tibetan.css'

export default function TibetanView({ chart, name }: { chart: ChartResult; name?: string }) {
  const [lang] = useLang()
  const w = pick(TIBETAN_WORDS, lang)
  const [today] = useState(() => new Date())
  const me = tibetanOf(chart)
  if (!me) return <p className="card">{w.outside}</p>
  const reading = tibetanReading(me, today, lang)
  const now = yearNow(today)
  const running = now > me.year
  return (
    <>
      <ReadingView reading={reading} title={w.reading.title} chartBelow={running} />
      {running && carefulNow(me, now) && (
        <p className="card small" data-no-ask>
          {w.careful.also} <a href="#chong">{w.careful.clash}</a>
        </p>
      )}
      {running && <SeatCard me={me} year={now} />}
      {running && (
        <ChartPart system={reading.system}>
          <section className="card">
            <h2>{w.view.pebbleTitle}</h2>
            <PebbleTable me={me} year={now} />
          </section>
        </ChartPart>
      )}
      <CopyText text={tibetanText(me, name, today)} />
    </>
  )
}
