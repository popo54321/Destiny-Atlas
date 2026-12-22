// "How is this different from ดวงไทย?" on the Indian reading (ROADMAP J95): open above the reading until the person
// presses "Got it", and one folded line under the chart after that.
import type { Lang } from '../../i18n/lang.ts'
import { THAI_DIFFERS } from './thaiDiffersWords.ts'

function Compare({ lang }: { lang: Lang }) {
  const w = THAI_DIFFERS[lang]
  return (
    <dl className="vd-differs small">
      {w.rows.map((r) => (
        <div key={r.what}>
          <dt>{r.what}</dt>
          <dd><b>{w.thai}</b> {r.thai}</dd>
          <dd><b>{w.indian}</b> {r.indian}</dd>
        </div>
      ))}
    </dl>
  )
}

/** The box a newcomer sees first. */
export function ThaiDiffersBox({ lang, onClose }: { lang: Lang; onClose: () => void }) {
  const w = THAI_DIFFERS[lang]
  return (
    <section className="card vd-differs-box" data-no-ask>
      <h2>{w.title}</h2>
      <p>{w.short} {w.both}</p>
      <details>
        <summary>{w.more}</summary>
        <Compare lang={lang} />
      </details>
      <button type="button" className="person-chip" onClick={onClose}>{w.ok}</button>
    </section>
  )
}

/** The same, folded into one line. */
export function ThaiDiffersFold({ lang }: { lang: Lang }) {
  const w = THAI_DIFFERS[lang]
  return (
    <details className="card vd-differs-fold" data-no-ask>
      <summary>{w.title}</summary>
      <p>{w.short} {w.both}</p>
      <Compare lang={lang} />
    </details>
  )
}
