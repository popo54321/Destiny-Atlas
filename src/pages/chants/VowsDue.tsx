// On Today: the chosen person's vows whose day is within a week or has passed, three at most (ROADMAP J35).
// Nothing at all when there are none.
import { todayIso } from '../../core/time/index.ts'
import { useWords } from '../../core/text/t.ts'
import { activePerson, usePeople } from '../../people/people.ts'
import { useVows, vowsDue, vowsOf } from '../../people/vows.ts'
import { dueLine } from './vowText.ts'
import { VOW_WORDS } from './words.ts'
import './chants.css'

export function VowsDue({ go }: { go?: (tab: string) => void }) {
  const w = useWords(VOW_WORDS)
  usePeople()
  const today = todayIso()
  const due = vowsDue(vowsOf(activePerson().id, useVows()), today)
  if (!due.length) return null
  return (
    <section className="card vows-due">
      <h3>🙏 {w.todayTitle}</h3>
      <ul>
        {due.slice(0, 3).map((v) => (
          <li key={v.id}>
            <strong>{v.to || w.noName}</strong>
            {v.promised && ` · ${v.promised}`}
            <br />
            <span className="small">{dueLine(v, today, w)}</span>
          </li>
        ))}
      </ul>
      {go && (
        <button type="button" className="btn secondary" onClick={() => go('vows')}>
          {w.todayButton}
        </button>
      )}
    </section>
  )
}
