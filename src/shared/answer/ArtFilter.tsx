// "Show: Thai, Western …" in a page's Adjust panel (Today, Year ahead): a button to hide or show
// each art, and one for all of them.
import type { ArtId } from '../../arts/types.ts'
import { useWords } from '../../core/text/t.ts'
import { ANSWER_WORDS } from './words.ts'
import './answer.css'

export function ArtFilter({ arts, hidden, onToggle, onAll }: { arts: readonly { id: ArtId; label: string }[]; hidden: readonly ArtId[]; onToggle: (id: ArtId) => void; /** Shows every art, or hides every one. */ onAll: (shown: boolean) => void }) {
  const w = useWords(ANSWER_WORDS)
  const someHidden = arts.some((a) => hidden.includes(a.id))
  return (
    <div className="art-filter" role="group" aria-label={w.artsToShow}>
      <span className="small muted">{w.show}</span>
      {arts.map(({ id, label }) => (
        <button key={id} type="button" className={`person-chip${hidden.includes(id) ? '' : ' active'}`} aria-pressed={!hidden.includes(id)} onClick={() => onToggle(id)}>
          {label}
        </button>
      ))}
      <button type="button" className="link-btn small" onClick={() => onAll(someHidden)}>
        {someHidden ? w.showAllArts : w.clearAllArts}
      </button>
    </div>
  )
}
