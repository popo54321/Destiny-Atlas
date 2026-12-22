// Sukuyō's full reading on Readings: the reading, then the station's facts and the person's next days.
import { useState } from 'react'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { addDays } from '../../core/time/index.ts'
import { todayYmd } from '../../core/time/today.ts'
import { shortDate } from '../../i18n/dates.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import ChartPart from '../../reading/ChartPart.tsx'
import ReadingView from '../../reading/ReadingView.tsx'
import CopyText from '../../systems/CopyText.tsx'
import { stationLabel, sukuyoReading, sukuyoText } from './reading.ts'
import { kindOf, placeOf, stationOf, stationOn } from './sukuyo.ts'
import { SUKUYO_WORDS } from './words.ts'
import './sukuyo.css'

export default function SukuyoView({ chart, name }: { chart: ChartResult; name?: string }) {
  const [lang] = useLang()
  const w = pick(SUKUYO_WORDS, lang)
  const v = w.view
  const [now] = useState(() => new Date())
  const me = stationOf(chart)
  const reading = sukuyoReading(me, now, lang)
  // The first day of each sort from tomorrow on; the 27 stations come round within a month.
  const next = new Map<string, string>()
  for (let i = 1; i <= 31; i++) {
    const d = addDays(todayYmd(now), i)
    const { word } = w.day[placeOf(me.i, stationOn(d).i)]
    if (!next.has(word)) next.set(word, shortDate(d, lang))
  }
  return (
    <>
      <ReadingView reading={reading} title={v.title} chartBelow />
      <ChartPart system={reading.system}>
        <section className="card">
          <h2>
            {v.chart} <span className="cn small muted">宿曜</span>
          </h2>
          <p className="small">{v.intro}</p>
          <ul className="sk-facts">
            <li>
              <b>{v.station}</b>: {stationLabel(me.i, lang)}
            </li>
            <li>
              <b>{v.kind}</b>: {w.kind[kindOf(me.i)].name}
            </li>
            <li>
              <b>{v.indian}</b>: {w.stations[me.i].indian}
            </li>
            <li>
              <b>{v.old}</b>: {v.oldDate(me.lunar.month, me.lunar.day, me.lunar.leap)}
            </li>
          </ul>
          <h3>{v.next}</h3>
          <p className="small muted">{v.nextNote}</p>
          <ul className="sk-next">
            {[...next].map(([word, date]) => (
              <li key={word}>
                <b>{word}</b> <span className="small">{date}</span>
              </li>
            ))}
          </ul>
        </section>
      </ChartPart>
      <CopyText text={sukuyoText(me, name)} />
    </>
  )
}
