// The town search box: type two letters or more, pick a town from the list.
// Birth details and Good days share it. It looks towns up with searchPlaces
// (Open-Meteo, with the built-in list when offline), so each town comes with its time zone.
import { useEffect, useState, type ReactNode } from 'react'
import { searchPlaces, type Place } from './engine/places.ts'
import { useWords } from '../core/text/index.ts'
import './placeSearch.css'

const W = { en: { searching: 'Searching…' }, th: { searching: 'กำลังค้นหา…' } }

interface Props {
  /** The words above the box. */
  label: ReactNode
  placeholder: string
  onPick: (p: Place) => void
}

export default function PlaceSearch({ label, placeholder, onPick }: Props) {
  const w = useWords(W)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Place[]>([])
  const [searching, setSearching] = useState(false)

  useEffect(() => {
    if (query.trim().length < 2) return
    // Each search owns its controller: once the words change or a town is picked, a late answer is dropped.
    const ac = new AbortController()
    const timer = setTimeout(() => {
      setSearching(true)
      searchPlaces(query, ac.signal)
        .then((found) => !ac.signal.aborted && setResults(found))
        .catch(() => {})
        .finally(() => !ac.signal.aborted && setSearching(false))
    }, 300)
    return () => {
      ac.abort()
      clearTimeout(timer)
      setSearching(false)
    }
  }, [query])

  return (
    <>
      <label>
        {label}
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            if (e.target.value.trim().length < 2) setResults([])
          }}
          placeholder={placeholder}
        />
      </label>
      {searching && <div className="muted small">{w.searching}</div>}
      {results.length > 0 && (
        <ul className="place-results">
          {results.map((p, i) => (
            <li key={i}>
              <button
                type="button"
                onClick={() => {
                  onPick(p)
                  setQuery('')
                  setResults([])
                }}
              >
                {p.name}, {p.country} <span className="muted small">{p.timeZone}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
