// The town search box: type two letters or more, pick a town from the list.
// Birth details and Good days share it. It looks towns up with searchPlaces
// (Open-Meteo, or the towns the app knows when there is no internet), so each town comes with its time zone.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { knownTowns, placeLabel, placeNameIn, searchPlaces, type Place, type PlacesFound } from './engine/places.ts'
import { useWords } from '../core/text/index.ts'
import { focusOn } from '../core/ui/goTo.ts'
import { useLang } from '../i18n/lang.ts'
import './placeSearch.css'
import { PLACE_WORDS as W } from './placeWords.ts'

interface Props {
  /** The words above the box. */
  label: ReactNode
  placeholder: string
  /** The town in use until another is picked, for the line that says a town wasn't found. */
  using?: Place | null
  onPick: (p: Place) => void
}

export default function PlaceSearch({ label, placeholder, using, onPick }: Props) {
  const w = useWords(W)
  const [query, setQuery] = useState('')
  const [lang] = useLang()
  /** What was found; null while nothing has been looked up. */
  const [results, setResults] = useState<PlacesFound | null>(null)
  const [searching, setSearching] = useState(false)
  /** The town just picked, until something new is typed. */
  const [picked, setPicked] = useState('')
  const status = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (query.trim().length < 2) return
    // Each search owns its controller: once the words change or a town is picked, a late answer is dropped.
    const ac = new AbortController()
    const timer = setTimeout(() => {
      setSearching(true)
      searchPlaces(query, ac.signal, lang)
        .then((found) => !ac.signal.aborted && setResults(found))
        .catch(() => {})
        .finally(() => !ac.signal.aborted && setSearching(false))
    }, 300)
    return () => {
      ac.abort()
      clearTimeout(timer)
      setSearching(false)
    }
  }, [query, lang])

  return (
    <>
      <label>
        {label}
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setPicked('')
            if (e.target.value.trim().length < 2) setResults(null)
          }}
          onFocus={() => void knownTowns()}
          placeholder={placeholder}
        />
      </label>
      {/* Always there, as a screen reader misses one that comes with its words in it. */}
      <p ref={status} className="said-only" role="status">
        {searching ? w.searching : results?.places.length ? w.found(results.places.length) : picked && w.picked(picked)}
      </p>
      {searching && <div className="muted small" aria-hidden="true">{w.searching}</div>}
      {results?.offline && !searching && (
        <div className="small muted" role="status">
          {w.offline}
        </div>
      )}
      {results?.places.length === 0 && !searching && (
        <div className="small place-none" role="status">
          {w.notFound} {using && w.stillUsing(placeNameIn(using, lang))}
        </div>
      )}
      {!!results?.places.length && (
        <ul className="place-results">
          {results.places.map((p, i) => (
            <li key={i}>
              <button
                type="button"
                onClick={() => {
                  onPick(p)
                  setQuery('')
                  setResults(null)
                  setPicked(placeLabel(p, lang))
                  // The button goes away with the list. Not to the box: that opens a phone's keyboard.
                  if (status.current) focusOn(status.current)
                }}
              >
                {placeLabel(p, lang)} <span className="muted small">{p.timeZone}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
