// The Short readings page (#short, ROADMAP J98): every small art in SMALL_ARTS, under the question it
// answers. People come with a question, and most don't know the name of another people's calendar.
// It shows them all, whatever is chosen in "What to see". A question with no small art has no heading.
import { useMemo } from 'react'
import { useWords } from '../../core/text/t.ts'
import { shortDate } from '../../i18n/dates.ts'
import { useLang } from '../../i18n/lang.ts'
import { personLabel } from '../../people/people.ts'
import { usePersonChart } from '../../people/usePerson.ts'
import { SMALL_ARTS, SMALL_QUESTIONS, smallArtsOn, type SmallArt, type SmallCardProps } from '../../sections/small/registry.ts'
import type { TabProps } from '../../sections/types.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import { ShelfIntro } from '../shelf/Shelf.tsx'
import { SmallArtFold } from './SmallArts.tsx'
import { SHORT_WORDS } from './shortWords.ts'
import './small.css'

/** `list` is for the tests. */
export default function ShortPage({ go, list = SMALL_ARTS }: Pick<TabProps, 'go'> & { list?: readonly SmallArt[] }) {
  usePageArt(null)
  const [lang] = useLang()
  const w = useWords(SHORT_WORDS)
  const { person, index, unfilled, chart, error } = usePersonChart()
  const me = useMemo<SmallCardProps | null>(() => (chart ? { birth: chart.input.date, chart } : null), [chart])
  const edit = () => go('people')
  return (
    <div className="shelf-page short-page">
      <ShelfIntro pose="book" cowAlt={w.cowAlt} title={w.title} notice={w.notice}>
        <p>{w.intro}</p>
      </ShelfIntro>
      {unfilled ? (
        <div className="card">
          <p>{w.needsBirth}</p>
          <button type="button" className="btn" onClick={edit}>
            {w.addBirth}
          </button>
        </div>
      ) : error ? (
        <div className="card error">
          {error}{' '}
          <button type="button" className="link" onClick={edit}>
            {w.fixBirth}
          </button>
        </div>
      ) : (
        <p className="small">
          <b>{personLabel(person, index, lang)}</b> · {shortDate(person.form.date, lang)}
          {person.form.timeUnknown ? '' : ` ${person.form.time}`}{' '}
          <button type="button" className="link" onClick={edit}>
            {w.editBirth}
          </button>
        </p>
      )}
      {SMALL_QUESTIONS.map((q) => {
        const arts = smallArtsOn(q, list)
        if (!arts.length) return null
        return (
          <section key={q} className="short-part" aria-labelledby={`short-${q}`}>
            <h3 id={`short-${q}`}>{w.question[q]}</h3>
            {arts.map((a) => (
              <SmallArtFold key={a.id} art={a} me={me} />
            ))}
          </section>
        )
      })}
    </div>
  )
}
