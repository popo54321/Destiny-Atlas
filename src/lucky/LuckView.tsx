import { tr, pick } from '../i18n/lang.ts'
import type { ChartResult } from '../chart/engine/chart.ts'
import HelpChangeNote from '../arts/bazi/HelpChangeNote.tsx'
import type { ArtLuck } from './lucky.ts'
import './lucky.css'
import { LUCK_VIEW_WORDS as W } from './viewWords.ts'
import { AskAi } from '../shared/askai/AskAi.tsx'

/** One art’s lucky colours and numbers, occasion by occasion. */
function LuckCard({ luck, ask }: { luck: ArtLuck; ask?: boolean }) {
  return (
    <section className="card luck-card" data-ask={ask || undefined}>
      <h3>
        {tr(luck.title)}
        {luck.term && <span className="luck-term"> {luck.term}</span>}
      </h3>
      {luck.lead && <p className="luck-lead">{tr(luck.lead)}</p>}
      <p className="small muted">{tr(luck.basis)}</p>
      <table className="luck-table">
        <tbody>
          {luck.rows.map((r) => (
            <tr key={r.occasion.en} className={r.avoid ? 'avoid' : undefined}>
              <th scope="row">
                {tr(r.occasion)}
                {r.term && <span className="luck-term"> {r.term}</span>}
              </th>
              <td>
                <span className="luck-swatches">
                  {r.colours.map((c) => (
                    <span key={c.hex + c.name.en} className="luck-swatch">
                      <span className="luck-dot" style={{ background: c.hex }} aria-hidden="true" />
                      {tr(c.name)}
                    </span>
                  ))}
                </span>
                {r.numbers && r.numbers.length > 0 && (
                  <span className="luck-numbers">
                    {r.numbers.length === 1 ? pick(W).number : pick(W).numbers} {r.numbers.join(', ')}
                  </span>
                )}
                {r.why && <span className="small muted luck-why">{tr(r.why)}</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {luck.note && <p className="small muted">{tr(luck.note)}</p>}
      {ask && <AskAi title={tr(luck.title)} />}
    </section>
  )
}

/** `ask` puts an "Ask AI" on each art’s card. With `chart`, anyone whose Chinese colours changed is told why, once. */
export function LuckList({ list, ask, chart }: { list: ArtLuck[]; ask?: boolean; chart?: ChartResult }) {
  return (
    <>
      {chart && list.some((l) => l.art === 'bazi') && <HelpChangeNote chart={chart} />}
      {list.map((l) => (
        <LuckCard key={l.art + l.title.en} luck={l} ask={ask} />
      ))}
    </>
  )
}
