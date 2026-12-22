import { tr, pick } from '../i18n/lang.ts'
import type { ChartResult } from '../chart/engine/chart.ts'
import HelpChangeNote from '../arts/bazi/HelpChangeNote.tsx'
import type { ReactNode } from 'react'
import type { ArtLuck, Swatch, TableRow } from './lucky.ts'
import { Fold } from '../shared/answer/Fold.tsx'
import './lucky.css'
import { LUCK_VIEW_WORDS as W } from './viewWords.ts'
import { AskAi } from '../shared/askai/AskAi.tsx'

/** A colour's spot and name, with the shades that count as it. */
function Colour({ c, skip }: { c: Swatch; skip?: string }) {
  return (
    <span className={`luck-swatch${skip ? ' skip' : ''}`}>
      <span className="luck-dot" style={{ background: c.hex }} aria-hidden="true" />
      {c.shades || skip ? (
        <span>
          {tr(c.name)}
          {c.shades && (
            <span className="luck-shades">
              {pick({ en: ', ', th: ' ' })}
              {tr(c.shades)}
            </span>
          )}
          {skip && <b className="luck-skip"> ({skip})</b>}
        </span>
      ) : (
        tr(c.name)
      )}
    </span>
  )
}

/** The day's colours for everyone beside the person's own (ROADMAP J79). */
function DayTable({ rows }: { rows: TableRow[] }) {
  const w = pick(W)
  return (
    <table className="luck-day">
      <thead>
        <tr>
          <th scope="col">{w.forWhat}</th>
          <th scope="col">{w.everyone}</th>
          <th scope="col">{w.mine}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.occasion.en} className={r.avoid ? 'avoid' : undefined}>
            <th scope="row">{tr(r.occasion)}</th>
            <td>
              <Colour c={r.day} skip={r.skipDay ? w.skip : undefined} />
            </td>
            <td>{r.mine && <Colour c={r.mine} skip={r.skipMine ? w.skip : undefined} />}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** One art’s lucky colours and numbers, occasion by occasion. */
function LuckCard({ luck, ask }: { luck: ArtLuck; ask?: boolean }) {
  // With somebody chosen, the short table answers and the longer one folds under it.
  const beside = luck.table?.rows.some((r) => r.mine) ? luck.table : undefined
  const under = (long: ReactNode) =>
    beside ? (
      <Fold title={pick(W).whyFold} eager>
        {long}
      </Fold>
    ) : (
      long
    )
  return (
    <section className="card luck-card" data-ask={ask || undefined}>
      <h3>
        {tr(luck.title)}
        {luck.term && <span className="luck-term"> {luck.term}</span>}
      </h3>
      {luck.lead && <p className="luck-lead">{tr(luck.lead)}</p>}
      {beside && (
        <>
          <DayTable rows={beside.rows} />
          {beside.says && <p>{tr(beside.says)}</p>}
        </>
      )}
      {under(
        <>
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
                        <Colour key={c.hex + c.name.en} c={c} />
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
        </>,
      )}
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
