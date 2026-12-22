import { useMemo } from 'react'
import type { Reading, ReadingSection } from './types.ts'
import { useReadingMode } from './readingMode.ts'
import { pick, useLang } from '../i18n/lang.ts'
import { yearsFor } from '../i18n/yearText.ts'
import { AskAi } from '../shared/askai/AskAi.tsx'
import './reading.css'
import { chartHeadId } from './headIds.ts'
import { READING_VIEW_WORDS as W } from './viewWords.ts'

function Detail({ s }: { s: ReadingSection }) {
  return (
    <>
      {s.paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      {s.bullets && s.bullets.length > 0 && (
        <ul>
          {s.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      )}
    </>
  )
}

function ModeSwitch() {
  const [mode, setMode] = useReadingMode()
  return (
    <div className="mode-switch small" role="group" aria-label={pick(W).howToShow}>
      <button type="button" className={mode === 'plain' ? 'on' : ''} aria-pressed={mode === 'plain'} onClick={() => setMode('plain')}>
        {pick(W).plainEnglish}
      </button>
      <button type="button" className={mode === 'detail' ? 'on' : ''} aria-pressed={mode === 'detail'} onClick={() => setMode('detail')}>
        {pick(W).fullDetail}
      </button>
    </div>
  )
}

export default function ReadingView({ reading: said, title, about, chartBelow }: { reading: Reading; title?: string; /** One small line on how this art stands beside another. */ about?: string; /** The page shows the chart after the reading, in a ChartPart. */ chartBelow?: boolean }) {
  const [lang] = useLang()
  const reading = useMemo(() => yearsFor(said, lang), [said, lang])
  const [mode] = useReadingMode()
  const plain = mode === 'plain'
  const titleOf = (s: ReadingSection) => (plain && s.plainTitle) || s.title
  return (
    <section className={`reading${plain ? ' plain' : ''}`} data-ask>
      <div className="card reading-head">
        <div className="reading-head-top">
          <h2>{title ?? pick(W).yourReading}</h2>
          <ModeSwitch />
        </div>
        <p className="reading-headline">{reading.plainHeadline || reading.headline}</p>
        {!plain && reading.plainHeadline && reading.headline !== reading.plainHeadline && <p className="small muted">{reading.headline}</p>}
        {plain && (
          <p className="small muted" data-no-ask>
            {pick(W).everydayWordsFirstTap}
          </p>
        )}
        <nav className="reading-toc small">
          {reading.sections.map((s) => (
            <a key={s.id} href={`#r-${reading.system}-${s.id}`} onClick={(e) => {
              e.preventDefault()
              const card = document.getElementById(`r-${reading.system}-${s.id}`)
              card?.querySelector('details.reading-fold')?.setAttribute('open', '')
              card?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}>
              {titleOf(s)}
            </a>
          ))}
          {chartBelow && (
            <a href={`#${chartHeadId(reading.system)}`} className="to-chart" onClick={(e) => {
              e.preventDefault()
              document.getElementById(chartHeadId(reading.system))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}>
              {pick(W).toChart}
            </a>
          )}
        </nav>
        <AskAi title={title ?? pick(W).yourReading} />
      </div>
      {reading.sections.map((s) => {
        const head = (
          <h3>
            {titleOf(s)}
            {!plain && s.native && <span className="native">{s.native}</span>}
          </h3>
        )
        const body = (
          <>
            {plain && s.plain && s.plain.length > 0 ? (
              <>
                <div className="plain-text">
                  {s.plain.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                {s.rows && s.rows.length > 0 && (
                  <dl className="plain-rows">
                    {s.rows.map((r) => (
                      <div key={r.head}>
                        <dt>{r.head}</dt>
                        <dd>{r.text}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {s.note && <p className="small muted">{s.note}</p>}
                <details className="plain-detail">
                  <summary>
                    {pick(W).showTheDetail}
                    {s.native ? ` · ${s.native}` : ''}
                  </summary>
                  <Detail s={s} />
                </details>
              </>
            ) : (
              <Detail s={s} />
            )}
            <AskAi title={titleOf(s)} />
          </>
        )
        return (
          <article key={s.id} id={`r-${reading.system}-${s.id}`} className={`card reading-section${s.tone ? ` v-${s.tone}` : ''}`} data-ask>
            {plain && s.fold ? (
              <details className="reading-fold">
                <summary>{head}</summary>
                {body}
              </details>
            ) : (
              <>
                {head}
                {body}
              </>
            )}
          </article>
        )
      })}
      {about && <p className="muted small reading-note">{about}</p>}
      <p className="muted small reading-note" data-no-ask>
        {pick(W).thisReadingIsGenerated}
      </p>
    </section>
  )
}
