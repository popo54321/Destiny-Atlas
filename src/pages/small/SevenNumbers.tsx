// เลข ๗ ตัว on the Readings page (ROADMAP J44): first the parts of life that help each other and the
// ones with something to watch, and then the three rows with the art's own names.
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { sevenOf, type SevenLine } from '../../sections/small/sevenNumbers.ts'
import { PLACES, SEVEN_SOURCES } from '../../sections/small/sevenText.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { Sources } from '../shelf/Shelf.tsx'
import { SMALL_WORDS } from './words.ts'
import './small.css'

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

function Line({ line }: { line: SevenLine }) {
  const [lang] = useLang()
  const w = useWords(SMALL_WORDS).seven
  const areas = [...new Set(line.places.map((p) => pick(p.area, lang)))]
  const watch = line.places.filter((p) => p.care)
  // With nothing to watch, the advice is for the first place that says something of its own.
  const tips = watch.length ? watch : [line.places.find((p) => p.term !== 'มัชฌิมา')!]
  return (
    <li className={`seven-line ${line.tone}`}>
      <strong>{cap(w.join(areas))}</strong>
      <p>
        {line.tone === 'care' && `${w.slowly} `}
        {tips.map((p) => pick(p.tip, lang)).join(' ')}
      </p>
    </li>
  )
}

export function SevenNumbers({ chart }: { chart: ChartResult }) {
  const words = useWords(SMALL_WORDS)
  const w = words.seven
  const me = sevenOf(chart)
  const good = me.lines.filter((l) => l.tone === 'good')
  // The ones with most to watch first.
  const care = [...me.lines.filter((l) => l.tone === 'care'), ...me.lines.filter((l) => l.tone === 'mostly')]
  return (
    <div className="small-art seven">
      <p>{w.intro}</p>
      <h4>{w.goodTitle}</h4>
      <p>{good.length ? w.goodNote : w.noGood}</p>
      <ul className="seven-lines">
        {good.map((l) => (
          <Line key={l.number} line={l} />
        ))}
      </ul>
      <h4>{w.careTitle}</h4>
      <p>{w.careNote}</p>
      <ul className="seven-lines">
        {care.map((l) => (
          <Line key={l.number} line={l} />
        ))}
      </ul>
      <Fold title={w.gridTitle}>
        <p>{w.born(w.weekdays[me.weekday - 1], w.month(me.lunar.month, me.lunar.secondEighth), w.animals[me.animal - 1])}</p>
        {me.dayBefore && <p>{w.dayBefore}</p>}
        <div className="seven-grid">
          {(['day', 'month', 'year'] as const).map((row) => (
            <section key={row}>
              <h5>{w.rows[row]}</h5>
              <ol>
                {me.grid[row].map((n, i) => (
                  <li key={i}>
                    <b>{n}</b>
                    <span lang="th">{PLACES[row][i].term}</span>
                  </li>
                ))}
              </ol>
            </section>
          ))}
          <section>
            <h5>{w.rows.sums}</h5>
            <ol>
              {me.grid.sums.map((n, i) => (
                <li key={i}>
                  <b>{n}</b>
                </li>
              ))}
            </ol>
          </section>
        </div>
        <p className="small muted">{w.gridNote}</p>
        <p className="small muted">{w.ending}</p>
      </Fold>
      {!chart.input.time && <p className="small muted">{w.noTime}</p>}
      <Fold title={words.sources}>
        <Sources sources={SEVEN_SOURCES} />
      </Fold>
    </div>
  )
}
