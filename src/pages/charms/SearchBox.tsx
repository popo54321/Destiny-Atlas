// The search box of the Charms page and what stands over its results (J103), the same for charms and stones.
import type { ReactNode } from 'react'
import { useWords } from '../../core/text/t.ts'
import { ShelfNote, ShelfNotFound, ShelfSearch } from '../shelf/Shelf.tsx'
import { SHELF_WORDS } from '../shelf/words.ts'
import { CHARMS_WORDS } from './words.ts'

export function SearchBox({ shelf, query, onQuery }: { shelf: 'charms' | 'stones'; query: string; onQuery: (q: string) => void }) {
  const w = useWords(CHARMS_WORDS)
  return (
    <div className="shelf-filters">
      <ShelfSearch label={w.search} hint={w.searchHint[shelf]} value={query} onChange={onQuery} />
    </div>
  )
}

interface ResultsProps {
  query: string
  meant?: string[]
  /** What shows matches the search and not the filter. */
  outside: boolean
  found: number
  /** How many wait in the "rest of the world" fold. */
  more: number
  offers: { id: string; label: string }[]
  onOpen: (id: string) => void
  onReset: () => void
  other?: ReactNode
  children: ReactNode
}

export function Results({ query, meant, outside, found, more, offers, onOpen, onReset, other, children }: ResultsProps) {
  const w = useWords(CHARMS_WORDS)
  const sw = useWords(SHELF_WORDS)
  return (
    <>
      {meant && <ShelfNote>{sw.didYouMean(meant.join(' '))}</ShelfNote>}
      {outside && <ShelfNote>{sw.outsideFilter}</ShelfNote>}
      {other}
      {/* With nothing here and something in the other list, the way there is answer enough. */}
      {!query.trim() || found || more ? children : !other && <ShelfNotFound query={query} near={false} tip={w.searchTip} offers={offers} onOpen={onOpen} onReset={onReset} />}
    </>
  )
}
