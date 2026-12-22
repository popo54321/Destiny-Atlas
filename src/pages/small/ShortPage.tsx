// The Short readings page (#short, ROADMAP J98): every small art in SMALL_ARTS, under the question it
// answers. People come with a question, and most don't know the name of another people's calendar.
// It shows them all, whatever is chosen in "What to see", those of the person's own cultures first, and can
// be cut down to one part of the world (J108). A question with no small art has no heading.
import { useId, useMemo, useState } from 'react'
import { useWords } from '../../core/text/t.ts'
import { shortDate } from '../../i18n/dates.ts'
import { tr, useLang } from '../../i18n/lang.ts'
import { personLabel } from '../../people/people.ts'
import { usePersonChart } from '../../people/usePerson.ts'
import { SMALL_ARTS, SMALL_QUESTIONS, smallArtsOn, smallRegions, yoursFirst, type SmallArt, type SmallCardProps } from '../../sections/small/registry.ts'
import type { TabProps } from '../../sections/types.ts'
import { useFollowed } from '../../shared/lens/customs.ts'
import { isWide, shownOrigins, useLens } from '../../shared/lens/lens.ts'
import type { RegionId } from '../../systems/regions.ts'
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
  const { lens } = useLens()
  const followed = useFollowed()
  const regions = smallRegions(list)
  const [region, setRegion] = useState<RegionId | ''>('')
  const shown = yoursFirst(region ? regions.find((r) => r.region.id === region)!.arts : list, isWide(lens) ? followed : shownOrigins(lens))
  const pickId = useId()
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
      {regions.length > 1 && (
        <div className="short-filter" data-no-ask>
          <label htmlFor={pickId}>{w.filter}</label>
          <select id={pickId} value={region} onChange={(e) => setRegion(e.target.value as RegionId | '')}>
            <option value="">{w.anywhere(list.length)}</option>
            {regions.map((r) => (
              <option key={r.region.id} value={r.region.id}>
                {tr(r.region.name, lang)} ({r.arts.length})
              </option>
            ))}
          </select>
        </div>
      )}
      {SMALL_QUESTIONS.map((q) => {
        const arts = smallArtsOn(q, shown)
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
