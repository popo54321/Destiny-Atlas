// เลข ๗ ตัว on the Readings page (ROADMAP J44): first the parts of life that help each other and the
// ones with something to watch, and then the nine rows (J79) with what each box stands for.
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { nineRows, sevenOf, tooEarly, type SevenLine } from '../../sections/small/sevenNumbers.ts'
import { LATE_PLACES, PLACES, SEVEN_SOURCES, SUMS } from '../../sections/small/sevenText.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { Sources } from '../shelf/Shelf.tsx'
import { SMALL_WORDS } from './words.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { SharePicture } from '../../shared/picture/SharePicture.tsx'
import { usePicturePeople } from './picturePeople.ts'
import './small.css'

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** มัชฌิมา says nothing special, so a line with it makes a poor headline. */
const plain = (l: SevenLine) => l.places.some((p) => p.term === 'มัชฌิมา')

function Line({ line }: { line: SevenLine }) {
  const [lang] = useLang()
  const w = useWords(SMALL_WORDS).seven
  const areas = [...new Set(line.places.map((p) => pick(p.area, lang)))]
  const watch = line.places.filter((p) => p.care)
  // With nothing to watch, the advice is for the first place that says something of its own.
  const tips = watch.length ? watch : [line.places.find((p) => p.term !== 'มัชฌิมา')!]
  return (
    <li className={`seven-line ${line.tone}`} data-ask-as="line">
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
  const [lang] = useLang()
  const people = usePicturePeople()
  const outside = tooEarly(chart, lang)
  if (outside) return <p>{outside}</p>
  const me = sevenOf(chart)
  const rows = nineRows(me.grid)
  const sums = [...new Set(me.grid.sums)].sort((a, b) => a - b)
  const good = me.lines.filter((l) => l.tone === 'good')
  // The ones with most to watch first.
  const care = [...me.lines.filter((l) => l.tone === 'care'), ...me.lines.filter((l) => l.tone === 'mostly')]
  return (
    <div className="small-art seven" data-ask>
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
        <table className="nine-rows">
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                <th scope="row">{w.nine[i]}</th>
                {row.map((n, j) => (
                  <td key={j}>{n}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="small muted">{w.columnsNote}</p>
        <Fold title={w.sumsTitle}>
          <ul className="nine-list">
            {sums.map((n) => (
              <li key={n}>
                <b>{n}</b>
                <span>
                  {pick(SUMS[n].says, lang)} <small lang="th">{SUMS[n].term}</small>
                </span>
              </li>
            ))}
          </ul>
          <p className="small muted">{w.sumsNote}</p>
        </Fold>
        <Fold title={w.placesTitle}>
          {[
            { key: 'day', head: `1 · ${w.rows.day}`, row: rows[0], places: PLACES.day },
            { key: 'month', head: `2 · ${w.rows.month}`, row: rows[1], places: PLACES.month },
            { key: 'year', head: `3 · ${w.rows.year}`, row: rows[2], places: PLACES.year },
            { key: 'eight', head: w.late.eight, row: rows[7], places: LATE_PLACES.eight },
            { key: 'nine', head: w.late.nine, row: rows[8], places: LATE_PLACES.nine },
          ].map(({ key, head, row, places }) => (
            <section key={key}>
              <h5>{head}</h5>
              <ul className="nine-list">
                {row.map((n, i) => (
                  <li key={i}>
                    <b>{n}</b>
                    <span>
                      {cap(pick(places[i].area, lang))} <small lang="th">{places[i].term}</small>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <p className="small muted">{w.gridNote}</p>
        </Fold>
        <p className="small muted">{w.ending}</p>
      </Fold>
      {!chart.input.time && <p className="small muted">{w.noTime}</p>}
      <Fold title={words.sources}>
        <Sources sources={SEVEN_SOURCES} />
      </Fold>
      <SharePicture
        name="holy-moo-seven-numbers"
        label={w.share}
        people={people}
        card={() => ({
          over: w.pictureOver,
          title: w.title,
          lines: [...good].sort((a, b) => Number(plain(a)) - Number(plain(b))).slice(0, 1).map((l) => `${w.shareGood}${w.join([...new Set(l.places.map((p) => pick(p.area, lang)))])}`),
          grid: rows.map((cells, i) => ({ label: w.nine[i], cells })),
        })}
      />
      <AskAi title={w.title} />
    </div>
  )
}
