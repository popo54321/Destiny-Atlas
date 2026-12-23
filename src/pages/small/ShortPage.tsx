// The Short readings page (#short, ROADMAP J98): every small art in SMALL_ARTS, under the question it
// answers. People come with a question, and most don't know the name of another people's calendar.
// Those of the person's own peoples stand open to view; the rest of the world's wait in the closed line at the
// end, by part of the world (J124). A question with no small art has no heading.
import { useEffect, useMemo } from 'react'
import { useWords } from '../../core/text/t.ts'
import { shortDate } from '../../i18n/dates.ts'
import { useLang } from '../../i18n/lang.ts'
import { personLabel } from '../../people/people.ts'
import { usePersonChart } from '../../people/usePerson.ts'
import { SMALL_ARTS, SMALL_QUESTIONS, smallArtsOn, type SmallArt, type SmallCardProps } from '../../sections/small/registry.ts'
import type { TabProps } from '../../sections/types.ts'
import LensNote from '../../shared/lens/LensNote.tsx'
import { useSplit } from '../../shared/lens/useWorld.ts'
import { ORIGIN_NAMES, originsIn } from '../../systems/regions.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import { ShelfIntro } from '../shelf/Shelf.tsx'
import { useFolds } from '../shelf/useFolds.ts'
import { WorldFold } from '../shelf/WorldFold.tsx'
import { preload } from './cards.ts'
import { SmallArtFold } from './SmallArts.tsx'
import { SHORT_WORDS } from './shortWords.ts'
import './small.css'

const originsOf = (a: SmallArt) => [a.origin]

/** `list` is for the tests. */
export default function ShortPage({ go, list = SMALL_ARTS }: Pick<TabProps, 'go'> & { list?: readonly SmallArt[] }) {
  usePageArt(null)
  const [lang] = useLang()
  const w = useWords(SHORT_WORDS)
  const { person, index, unfilled, chart, error } = usePersonChart()
  const me = useMemo<SmallCardProps | null>(() => (chart ? { birth: chart.input.date, chart } : null), [chart])
  const edit = () => go('people')
  const { near, rest } = useSplit(list, originsOf)
  const folds = useFolds()
  // Those in the closed line too, which draws its cards only when it is opened.
  useEffect(() => list.forEach(preload), [list])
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
      {!near.length && <LensNote options={originsIn(list.map((a) => a.origin))} filter={null} names={ORIGIN_NAMES[lang]} onAll={() => {}} lang={lang} />}
      {SMALL_QUESTIONS.map((q) => {
        const arts = smallArtsOn(q, near)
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
      {rest.length > 0 && (
        <div className="short-part">
          <WorldFold entries={rest} peopleOf={originsOf} folds={folds} startOpen={!near.length}>
            {(l) => l.map((a) => <SmallArtFold key={a.id} art={a} me={me} />)}
          </WorldFold>
        </div>
      )}
    </div>
  )
}
