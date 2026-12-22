// Today, Tomorrow or 7 days (ROADMAP J75), over Home's card and the Today page. Which one is open is
// the page's own state: every visit starts on today.
import { useWords } from '../../core/text/t.ts'
import { DAILY_WORDS } from './dailyWords.ts'
import './dayown.css'

export type DayView = 'today' | 'tomorrow' | 'week'
const VIEWS: readonly DayView[] = ['today', 'tomorrow', 'week']

export default function DayTabs({ view, setView }: { view: DayView; setView: (v: DayView) => void }) {
  const w = useWords(DAILY_WORDS)
  return (
    <div className="day-tabs" role="group" aria-label={w.days} data-no-ask>
      {VIEWS.map((v) => (
        <button key={v} className={`person-chip${view === v ? ' active' : ''}`} aria-pressed={view === v} onClick={() => setView(v)}>
          {w[v]}
        </button>
      ))}
    </div>
  )
}
