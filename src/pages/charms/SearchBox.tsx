// The search box of the Charms page (J103), the same for charms and stones.
import { useWords } from '../../core/text/t.ts'
import { ShelfSearch } from '../shelf/Shelf.tsx'
import { CHARMS_WORDS } from './words.ts'

export function SearchBox({ shelf, query, onQuery }: { shelf: 'charms' | 'stones'; query: string; onQuery: (q: string) => void }) {
  const w = useWords(CHARMS_WORDS)
  return (
    <div className="shelf-filters">
      <ShelfSearch label={w.search} hint={w.searchHint[shelf]} value={query} onChange={onQuery} />
    </div>
  )
}
