import { BirthDate, BirthPlace, BirthSex, BirthTime, type Given } from './BirthFields.tsx'
import type { FormState } from './formState.ts'
import { useWords } from '../core/text/index.ts'
import { FORM_WORDS as W } from './formWords.ts'

/** What one or more arts make of this birth: "Thai astrology: you count as born on Friday". */
export interface CountLine {
  arts: string
  text: string
}

interface Props {
  value: FormState
  onChange: (f: FormState, given?: Given) => void
  /** What each art makes of this particular birth, once there is a chart. */
  count?: readonly CountLine[] | null
  /** Show the details read-only (a locked person). */
  locked?: boolean
}

export default function ChartForm({ value: f, onChange, count, locked = false }: Props) {
  const w = useWords(W)
  return (
    <form className={`card chart-form${locked ? ' locked' : ''}`} onSubmit={(e) => e.preventDefault()}>
      <fieldset className="lock-fieldset" disabled={locked}>
      <div className="row">
        <label>
          {w.name} <span className="muted small">{w.optional}</span>
          <input value={f.name} onChange={(e) => onChange({ ...f, name: e.target.value })} placeholder={w.nameExample} />
        </label>
        <BirthDate value={f} onChange={(d) => onChange({ ...f, ...d })} keep locked={locked} />
        <BirthTime value={f} onChange={onChange} />
        <BirthSex value={f} onChange={onChange} />
      </div>

      <div className="row">
        <BirthPlace value={f} onChange={onChange} />
      </div>
      <div className="time-auto">
        <p className="small">{w.adjustsItself}</p>
        {count && count.length > 0 && (
          <details className="explain small">
            <summary>{w.seeHow}</summary>
            <ul>
              {count.map((l) => (
                <li key={l.arts}>
                  <b>{l.arts}</b>: {l.text}
                </li>
              ))}
            </ul>
            <p>{w.whyItDiffers}</p>
          </details>
        )}
      </div>
      </fieldset>
    </form>
  )
}
