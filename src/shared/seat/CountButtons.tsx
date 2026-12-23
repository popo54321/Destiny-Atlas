// Man's count or woman's count for the seat of the year (J60). Both are open to everyone: nobody has to use the
// one that goes with their birth details, and the choice is for this look only.
import type { Count } from '../../core/tibetan/seat.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { Chips } from '../answer/Chips.tsx'
import { COUNT_WORDS } from './countWords.ts'
import './seat.css'

export function CountButtons({ count, onChange }: { count: Count; onChange: (c: Count) => void }) {
  const [lang] = useLang()
  const w = pick(COUNT_WORDS, lang)
  return (
    <div data-no-ask>
      <div className="seat-counts" role="group" aria-label={w.why}>
        <Chips big options={(['man', 'woman'] as const).map((id) => ({ id, label: w[id] }))} value={count} onChange={onChange} />
      </div>
      <p className="small muted">{w.why}</p>
    </div>
  )
}
