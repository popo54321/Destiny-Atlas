// One picker for saved people: the second person on Compatibility, Good days and Export (drop-downs)
// and the row of people on Birth details (buttons).
import { type Lang, pick } from '../i18n/lang.ts'
import { shortDate } from '../i18n/dates.ts'
import { isUnfilled, personLabel, usePeople } from './people.ts'
import { PEOPLE_WORDS as W } from './words.ts'

interface Props {
  value: string
  onChange: (id: string) => void
  /** The language for the names ("Person 2" or "คนที่ 2"). */
  lang: Lang
  /** Leaves this person out, such as the first person of a pair. */
  exclude?: string
  /** Shows the birth date after each name. */
  showDate?: boolean
  /** A first option for nobody, with this label (drop-down only). */
  none?: string
  /** A row of buttons instead of a drop-down, with "me" and locked people tagged. */
  chips?: boolean
}

export default function PersonSelect({ value, onChange, lang, exclude, showDate, none, chips }: Props) {
  const s = usePeople()
  if (chips)
    return (
      <>
        {s.people.map((p, i) =>
          p.id === exclude ? null : (
            <button key={p.id} className={`person-chip${p.id === value ? ' active' : ''}`} onClick={() => onChange(p.id)}>
              {personLabel(p, i, lang)}
              {p.id === s.meId && <span className="me-tag">{pick(W, lang).me}</span>}
              {p.locked && <span className="lock-tag" title={pick(W, lang).locked}>🔒</span>}
            </button>
          ),
        )}
      </>
    )
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      {none !== undefined && <option value="">{none}</option>}
      {s.people.map((p, i) =>
        p.id === exclude ? null : (
          <option key={p.id} value={p.id}>
            {personLabel(p, i, lang)}
            {showDate && !isUnfilled(p) && ` · ${shortDate(p.form.date, lang)}`}
          </option>
        ),
      )}
    </select>
  )
}
