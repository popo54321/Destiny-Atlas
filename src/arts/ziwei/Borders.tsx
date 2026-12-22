// "Your birth is close to a change of hour": the two charts side by side, folded, only for people born
// on a border (borders.ts). What they choose is saved with their birth details, and ziweiChart reads it.
import type { ChartResult } from '../../chart/engine/chart.ts'
import { bornAt, slotHours } from '../../chart/engine/border.ts'
import { chooseChart } from '../../people/people.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { hhmm } from '../../core/time/index.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { ziweiBorders, type Border, type BorderChoice } from './borders.ts'
import { BORDER_WORDS } from './borderWords.ts'
import type { BorderWords } from './borderWords.types.ts'
import { chartBrief } from './reading.ts'
import { ZIWEI_WORDS } from './words.ts'

/** The short name of a chart: its two hours, its day or its month. */
function labelOf({ pick: p, chart }: BorderChoice, w: BorderWords): string {
  if (p.hour) return w.slot(...slotHours(p.hour))
  return p.night ? w.night[p.night] : w.month(chart.monthUsed)
}

function whyOf(b: Border, base: ChartResult, w: BorderWords): string {
  if (b.kind !== 'hour') return w.why[b.kind]
  const h = b.hour!
  return h.why === 'sun' ? w.why.sun : w.why.near({ minutes: h.minutes, bySun: base.input.useTrueSolarTime, earlier: h.earlier })
}

/** The clock on the wall when one chart changed to the other. */
function changeAt(b: Border, base: ChartResult): string | null {
  const t = base.input.time
  if (b.hour?.why !== 'near' || !t) return null
  return hhmm((t.hour * 60 + t.minute + (b.hour.earlier ? -b.hour.minutes : b.hour.minutes) + 1440) % 1440)
}

function TwoCharts({ b, base, personId, today }: { b: Border; base: ChartResult; personId: string; today: Date }) {
  const [lang] = useLang()
  const w = pick(BORDER_WORDS, lang)
  const zw = pick(ZIWEI_WORDS, lang)
  const labels = b.choices.map((c) => labelOf(c, w))
  const briefs = b.choices.map((c) => chartBrief(c.chart, today, zw))
  const rows = (['like', 'later', 'now'] as const).map((k) => ({ k, texts: briefs.map((x) => x[k] ?? w.laterSame) })).filter((r) => r.texts.some(Boolean))
  const change = changeAt(b, base)
  const save = (c: BorderChoice) => chooseChart(personId, { ...base.input.borderPick, ...c.pick, at: bornAt(base.input) })
  const undo = () => {
    const rest = { ...base.input.borderPick, [b.kind]: undefined }
    chooseChart(personId, rest.hour || rest.night || rest.leap ? { ...rest, at: bornAt(base.input) } : null)
  }
  const mine = b.choices.findIndex((c) => c.shown)
  return (
    <Fold className="zw-border" title={b.chosen ? w.chose(labels[mine]) : w.title[b.kind]} note={b.chosen ? w.change : w.compare}>
      <div className="card">
        <p>{whyOf(b, base, w)}</p>
        {change && <p>{w.ask(change)}</p>}
        <div className="zw-two zw-two-head">
          {b.choices.map((c, i) => (
            <p key={i}>
              <b>{labels[i]}</b>
              {c.shown && <span className="small muted"> ({w.shown})</span>}
            </p>
          ))}
        </div>
        {rows.map(({ k, texts }) => (
          <section key={k}>
            <h4>{w.rows[k]}</h4>
            {texts[0] === texts[1] ? (
              <p className="small">
                {texts[0]} <span className="muted">{w.same}</span>
              </p>
            ) : (
              <div className="zw-two">
                {texts.map((x, i) => (
                  <p key={i} className="small">
                    {x}
                  </p>
                ))}
              </div>
            )}
          </section>
        ))}
        <p>{w.question}</p>
        <div className="zw-two">
          {b.choices.map((c, i) => (
            <button key={i} type="button" className="btn secondary" aria-pressed={b.chosen && c.shown} onClick={() => save(c)}>
              {c.shown ? w.keep(labels[i]) : w.use(labels[i])}
            </button>
          ))}
        </div>
        {b.chosen && (
          <button type="button" className="link" onClick={undo}>
            {w.undo}
          </button>
        )}
        <p className="small muted">{w.follows}</p>
      </div>
    </Fold>
  )
}

export default function Borders({ base, personId, today }: { base: ChartResult; personId: string; today: Date }) {
  const borders = ziweiBorders(base)
  if (!borders.length) return null
  return (
    <div className="zw-borders" data-no-ask>
      {borders.map((b) => (
        <TwoCharts key={b.kind} b={b} base={base} personId={personId} today={today} />
      ))}
    </div>
  )
}
