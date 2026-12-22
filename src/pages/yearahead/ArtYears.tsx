// What the birthday year is about, from an art that names its own years (the Western year lord,
// ROADMAP J58): the year running now, with the next one folded under it. No mark and no colour of its
// own: it is a theme, and it has no part in the months' marks.
import { shortDate } from '../../i18n/dates.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { Fold } from '../../shared/answer/Fold.tsx'
import type { ArtYear, YearAhead } from '../../yearahead/types.ts'
import { YA_WORDS } from '../../yearahead/words.ts'
import { YEARAHEAD_PAGE_WORDS as W } from './words.ts'

/** Each art's years together, in the page's order. */
const byArt = (years: ArtYear[]) => [...new Set(years.map((y) => y.art))].map((art) => years.filter((y) => y.art === art))

function Year({ y, intro }: { y: ArtYear; intro?: string }) {
  return (
    <>
      <p className="ya-theme">
        <b>{y.summary}</b>
      </p>
      {intro && <p className="small">{intro}</p>}
      <ul className="ya-theme-rows">
        {y.rows.map((r) => (
          <li key={r.name}>
            <b>{r.name}</b>
            <span>{r.text}</span>
            {r.term && <span className="muted ya-term">{r.term}</span>}
          </li>
        ))}
      </ul>
    </>
  )
}

function Notes({ years, thai, lang }: { years: ArtYear[]; thai: boolean; lang: Lang }) {
  const notes = [...years[0].notes, ...(thai && years[0].art === 'western' ? [pick(W, lang).yearTwoCounts] : [])]
  return (
    <>
      {notes.map((n) => (
        <p key={n} className="small muted">
          {n}
        </p>
      ))}
    </>
  )
}

/** `alone`: the art's culture is all the reader chose, so the card starts open. `thai`: Thai astrology is shown too. */
export function ArtYearFold({ ya, alone, thai, lang }: { ya: YearAhead; alone: boolean; thai: boolean; lang: Lang }) {
  const w = pick(W, lang)
  return byArt(ya.years ?? []).map((years) => {
    const [now, ...later] = years
    const name = pick(YA_WORDS, lang).art[now.art]?.name ?? now.art
    return (
      <div key={`${now.art}-${alone}`} data-ask data-ask-in={`${w.yearAhead} › ${name}`}>
        <Fold title={now.heading} note={`${name}: ${now.title}`} className="ya-art-years" startOpen={alone} eager>
          <div className="card">
            <p className="ya-theme-when">{w.yearUntil(shortDate(now.to, lang))}</p>
            <Year y={now} intro={now.intro} />
            <Notes years={years} thai={thai} lang={lang} />
            {later.map((y) => (
              <Fold key={y.title} title={`${w.yearFrom(shortDate(y.from, lang))}: ${y.title}`} eager>
                <Year y={y} />
              </Fold>
            ))}
            <AskAi title={now.heading} />
          </div>
        </Fold>
      </div>
    )
  })
}

/** The same on paper: every year in the window, unfolded. */
export function PrintArtYears({ ya, thai, lang }: { ya: YearAhead; thai: boolean; lang: Lang }) {
  const w = pick(W, lang)
  return byArt(ya.years ?? []).map((years) => (
    <section key={years[0].art} className="print-section card ya-art-years">
      <h3>{years[0].heading}</h3>
      <p className="small">{years[0].intro}</p>
      {years.map((y, i) => (
        <div key={y.title}>
          <h4>{i ? w.yearFrom(shortDate(y.from, lang)) : w.yearUntil(shortDate(y.to, lang))}</h4>
          <Year y={y} />
        </div>
      ))}
      <Notes years={years} thai={thai} lang={lang} />
    </section>
  ))
}
