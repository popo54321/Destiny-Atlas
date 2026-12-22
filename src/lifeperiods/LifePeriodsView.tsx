// The Life periods view on the Readings page: every art's long stretches of life on one
// timeline that slides sideways inside its own box, then a list of where the person is now in
// each art, plain words first and the art's terms in small grey type.
import { useEffect, useMemo, useRef, useState } from 'react'
import type { ArtId } from '../arts/ids.ts'
import { ART_ANSWERS } from '../arts/answers.ts'
import type { ChartResult } from '../chart/engine/chart.ts'
import { yearIn } from '../i18n/dates.ts'
import { pick, useLang, type Lang } from '../i18n/lang.ts'
import { Note } from '../systems/PlainTerm.tsx'
import { lifePeriods, type LifePeriods, type LpRow, type LpSpan } from './lifePeriods.ts'
import { LP_WORDS, type LpWords } from './words.ts'
import { AskAi } from '../shared/askai/AskAi.tsx'
import './lifeperiods.css'

/** Pixels per year on the timeline. */
const PX = 10

export default function LifePeriodsView({ chart, today: at, arts }: { chart: ChartResult; today?: Date; arts?: readonly ArtId[] }) {
  const [lang] = useLang()
  const w = pick(LP_WORDS, lang)
  const [today] = useState(() => at ?? new Date())
  const only = arts?.join(',')
  const lp = useMemo(() => lifePeriods(chart, today, lang, 90, only === undefined ? undefined : (only.split(',') as ArtId[])), [chart, today, lang, only])
  return (
    <section className="card life-periods" data-ask>
      <h2>
        {w.title[0]} <Note>{w.title[1]}</Note>
      </h2>
      <p className="small">{lp.rows.length === 1 ? w.introOne : w.intro}</p>
      <Timeline lp={lp} w={w} lang={lang} />
      <ul className="lp-list">
        {lp.rows.map((r) => (
          <NowLine key={r.art} row={r} w={w} lang={lang} today={lp.today} />
        ))}
      </ul>
      <AskAi title={w.title[0]} />
    </section>
  )
}

/** The art's own words and rules for its row. */
const of = (r: LpRow) => ART_ANSWERS[r.art]!.lifePeriods!
const floor = Math.floor
const years = (s: LpSpan, w: LpWords) => w.years(floor(s.from), floor(s.to))

function Timeline({ lp, w, lang }: { lp: LifePeriods; w: LpWords; lang: Lang }) {
  const box = useRef<HTMLDivElement>(null)
  const x = (y: number) => (y - lp.birth) * PX
  const width = x(lp.end)
  useEffect(() => {
    const el = box.current
    if (el) el.scrollLeft = Math.max(0, x(lp.today) - el.clientWidth / 2)
  })
  const first = Math.ceil(lp.birth / 10) * 10
  const ticks: number[] = []
  for (let y = first; y <= lp.end; y += 10) ticks.push(y)
  const birthYear = floor(lp.birth)
  return (
    <>
      <div className="lp-scroll" ref={box} role="region" aria-label={w.timeline} tabIndex={0}>
        <div className="lp-track" style={{ width }}>
          <div className="lp-axis" data-no-ask>
            {ticks.map((y) => (
              <span key={y} className={x(y) < 24 ? 'lp-first' : undefined} style={{ left: x(y) }}>
                {yearIn(y, lang)}
                <small>{w.age(y - birthYear)}</small>
              </span>
            ))}
          </div>
          {lp.rows.map((r) => (
            <div key={r.art} className={`lp-lane lp-${r.art}`}>
              <div className="lp-name">
                <b>{pick(of(r).name, lang).name}</b> <span className="muted">{pick(of(r).name, lang).kind}</span>
              </div>
              <div className="lp-bars" data-no-ask={of(r).yearly}>
                {r.spans.map((s) => (
                  <div
                    key={s.from}
                    className={`lp-span ${s.tone}${s.now ? ' now' : ''}`}
                    style={{ left: x(s.from), width: Math.max(2, x(s.to) - x(s.from)) }}
                    data-ask-as="line"
                    data-ask-say={`${years(s, w)}: ${s.plain} (${s.term})`}
                    title={`${s.plain} · ${years(s, w)} · ${s.term}`}
                  >
                    {of(r).yearly ? null : <span>{s.plain}</span>}
                  </div>
                ))}
                {r.missing ? <span className="lp-missing small muted">{r.missing}</span> : null}
              </div>
            </div>
          ))}
          <div className="lp-now" data-no-ask style={{ left: x(lp.today) }}>
            <span>{w.nowMark}</span>
          </div>
        </div>
      </div>
      <p className="small muted" data-no-ask>{w.scroll}</p>
    </>
  )
}

function NowLine({ row: r, w, lang, today }: { row: LpRow; w: LpWords; lang: Lang; today: number }) {
  const a = pick(of(r).name, lang)
  const ns = of(r).yearly
  const first = r.spans[0]
  return (
    <li className={`lp-item lp-${r.art}`}>
      <div>
        <b>{a.name}</b>: {a.kind} <Note>{a.term}</Note>
      </div>
      {r.missing ? <div className="small muted">{r.missing}</div> : null}
      {r.now ? (
        <div>
          {w.now(r.now.plain, ns ? w.inYear(floor(r.now.from)) : years(r.now, w))}
          {r.now.tone !== 'neutral' ? <span className={`lp-tone ${r.now.tone}`} data-ask-say={` ${w.tone[r.now.tone]}`}>{w.tone[r.now.tone]}</span> : null}
          <Note>{r.now.term}</Note>
        </div>
      ) : first && first.from > today ? (
        <div className="small">{w.notYet(floor(first.from))}</div>
      ) : null}
      {r.next ? (
        <div className="small">
          {ns ? w.nextGood(r.next.plain, floor(r.next.from)) : w.next(r.next.plain, floor(r.next.from))}
          <Note>{r.next.term}</Note>
        </div>
      ) : null}
    </li>
  )
}
