// Man's count or woman's count for the seat of the year (J60). Both are open to everyone: nobody has to use the
// one that goes with their birth details, and the choice is for this look only.
import type { Count } from '../../core/tibetan/seat.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { COUNT_WORDS } from './countWords.ts'
import './seat.css'

export function CountButtons({ count, onChange }: { count: Count; onChange: (c: Count) => void }) {
  const [lang] = useLang()
  const w = pick(COUNT_WORDS, lang)
  return (
    <div data-no-ask>
      <div className="seat-counts" role="group" aria-label={w.why}>
        {(['man', 'woman'] as const).map((c) => (
          <button key={c} type="button" className={`btn${c === count ? '' : ' secondary'}`} aria-pressed={c === count} onClick={() => onChange(c)}>
            {w[c]}
          </button>
        ))}
      </div>
      <p className="small muted">{w.why}</p>
    </div>
  )
}
