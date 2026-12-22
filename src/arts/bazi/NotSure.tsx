// "Not sure of your birth time?" over the Bazi reading (J82, facts in notSure.ts). Without a time: what holds
// whatever the hour, and the hours to compare, one of which can be kept as a guess. With a time near a
// border: the two charts side by side, folded. The app never picks an hour for anyone.
import type { Lang } from '../../i18n/lang.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { guessTime } from '../../people/people.ts'
import { useActivePerson } from '../../people/usePerson.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { pad2 } from '../../core/time/index.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { HOUR_SPANS, baziBorders, hourUnknown, type BaziBorder, type HourGroup, type Side } from './notSure.ts'
import { NOT_SURE_WORDS } from './notSureWords.ts'
import { BAZI_WORDS } from './words.ts'
import './notSure.css'

const spansOf = (g: HourGroup, lang: Lang) => {
  const w = pick(NOT_SURE_WORDS, lang)
  return w.list(g.spans.map((s) => w.span(s.from, s.to)))
}

function NoTime({ chart }: { chart: ChartResult }) {
  const [lang] = useLang()
  const { person } = useActivePerson()
  const w = pick(NOT_SURE_WORDS, lang)
  const b = BAZI_WORDS[lang]
  const u = hourUnknown(chart)
  if (!u) return null
  const [top] = u.groups
  const all = top.count === 12
  return (
    <section className="card not-sure" data-ask>
      <h3>{w.title}</h3>
      <p>
        <b>{u.settled ? (all ? w.sameAll(b.element[top.element]) : w.sameMost(b.element[top.element], top.count)) : w.depends}</b>
      </p>
      {!(u.settled && all) && (
        <ul>
          {u.groups.map((g) => (
            <li key={g.element}>
              {w.group(spansOf(g, lang), b.element[g.element], g.second && b.element[g.second])}
            </li>
          ))}
        </ul>
      )}
      <p>{w.holds(b.dayMaster[chart.dayMaster.stem].image)}</p>
      {u.change && (
        <p>
          {u.change.year ? w.changeYear(u.change.at, b.animal[u.change.year[0]], b.animal[u.change.year[1]]) : w.changeMonth(u.change.at)} <span className="small muted">{u.change.month.join(' / ')}</span>
        </p>
      )}
      <Fold title={w.pickTitle}>
        <p className="small">{person.locked ? w.locked : w.pickHelp}</p>
        <div className="not-sure-hours" data-no-ask>
          {HOUR_SPANS.map((h) => (
            <button key={h.from} type="button" className="btn secondary" disabled={person.locked} onClick={() => guessTime(person.id, `${pad2(h.time.hour)}:${pad2(h.time.minute)}`)}>
              {w.span(h.from, h.to)}
            </button>
          ))}
        </div>
        <p className="small muted">{w.after23}</p>
      </Fold>
    </section>
  )
}

function TwoCharts({ b, chart }: { b: BaziBorder; chart: ChartResult }) {
  const [lang] = useLang()
  const w = pick(NOT_SURE_WORDS, lang)
  const z = BAZI_WORDS[lang]
  const labels = b.hour ? b.hour.slots.map(([from, to]) => w.span(from, to)) : b.kind === 'night' ? w.night : b.term!.animals ? b.term!.animals.map((a) => w.animalYear(z.animal[a])) : w.term
  const why = b.hour
    ? b.hour.why === 'sun'
      ? w.why.sun
      : w.why.near(b.hour.minutes, b.hour.earlier, chart.input.useTrueSolarTime)
    : b.kind === 'night'
      ? w.why.night
      : w.why.term(b.term!.minutes, b.term!.after, !!b.term!.animals)
  const row = (f: (s: Side) => string) => b.sides.map(f)
  const rows = [
    { k: w.rows.like, texts: row((s) => z.dayMaster[s.day].image) },
    { k: w.rows.helps, texts: row((s) => w.list(s.helps.map((e) => z.element[e]))) },
    { k: w.rows.ease, texts: row((s) => (s.ease ? z.element[s.ease] : w.nothing)) },
    { k: w.rows.now, texts: row((s) => (s.now ? `${z.rolePlain[s.now.god].theme} (${z.verdict[s.now.verdict]})` : w.nothing)) },
  ]
  return (
    <Fold title={w.near[b.kind]} note={w.compare} className="not-sure-two">
      <div className="card">
        <p>{why}</p>
        <div className="two-charts">
          {b.sides.map((s, i) => (
            <p key={i}>
              <b>{labels[i]}</b>
              {s.shown && <span className="small muted"> ({w.shown})</span>}
            </p>
          ))}
        </div>
        {rows.map(({ k, texts }) => (
          <section key={k}>
            <h4>{k}</h4>
            {texts[0] === texts[1] ? (
              <p className="small">
                {texts[0]} <span className="muted">{w.same}</span>
              </p>
            ) : (
              <div className="two-charts">
                {texts.map((t, i) => (
                  <p key={i} className="small">
                    {t}
                  </p>
                ))}
              </div>
            )}
          </section>
        ))}
        <p className="small muted">{w.what}</p>
      </div>
    </Fold>
  )
}

export default function NotSure({ chart, today }: { chart: ChartResult; today: Date }) {
  if (!chart.input.time) return <NoTime chart={chart} />
  return (
    <>
      {baziBorders(chart, today).map((b) => (
        <TwoCharts key={b.kind} b={b} chart={chart} />
      ))}
    </>
  )
}
