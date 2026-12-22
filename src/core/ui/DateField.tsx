// A date as three boxes: day, month, year. The browser's own date box counts years the way the
// phone is set up, so it can show 1994 under a พ.ศ. setting, and a year read in the wrong count
// gives a wrong chart. Here the count stands beside the year box and the other count under it.
// A year typed in the other count is understood too (2537 and 1994 never overlap).
import { useId, useState, type ReactNode } from 'react'
import { MONTHS_EN, MONTHS_TH } from '../../i18n/dates.ts'
import { useLang } from '../../i18n/lang.ts'
import { eraName, eraYear, oldThaiYear, typedYear, useYears, yearIn } from '../../i18n/years.ts'
import './dateField.css'

interface Parts {
  d: string
  m: string
  y: string
}

const pad = (n: number, len = 2) => String(n).padStart(len, '0')
const daysIn = (year: number, month: number) => new Date(Date.UTC(year, month, 0)).getUTCDate()

/** The date the boxes hold, or '' while it is not a whole, real one. */
function isoOf({ d, m, y }: Parts): string {
  const year = typedYear(y)
  if (!d || !m || !year || Number(d) > daysIn(year, Number(m))) return ''
  return `${pad(year, 4)}-${m}-${d}`
}

const WORDS = {
  en: { day: 'Day', month: 'Month', year: (era: string) => `Year (${era})`, same: (o: string) => `Same as ${o}`, noDay: 'That month has no such day.', range: 'That date is outside what the app covers.',
    oldYear: (y: string) => `Is ${y} the year written on the old birth certificate? Before BE 2484 (AD 1941) the Thai year began in April, so January to March on an old certificate are one year later in today’s count.`,
    oldYes: (y: string) => `Yes, count it as ${y}`, oldNo: 'No, it is already in today’s count' },
  th: { day: 'วัน', month: 'เดือน', year: (era: string) => `ปี (${era})`, same: (o: string) => `ตรงกับ ${o}`, noDay: 'เดือนนั้นไม่มีวันที่นี้', range: 'วันที่นี้อยู่นอกช่วงที่แอปคำนวณได้',
    oldYear: (y: string) => `${y} มาจากสูติบัตรใบเดิมหรือเปล่า ก่อน พ.ศ. 2484 ไทยขึ้นปีใหม่เดือนเมษายน คนที่เกิดเดือนมกราคมถึงมีนาคม ปีในสูติบัตรใบเดิมจึงน้อยกว่าที่นับแบบปัจจุบัน 1 ปี`,
    oldYes: (y: string) => `ใช่ นับเป็น ${y}`, oldNo: 'ไม่ใช่ ปีนี้นับแบบปัจจุบันแล้ว' },
}

interface Props {
  label: ReactNode
  /** YYYY-MM-DD, or '' when empty. */
  value: string
  onChange: (iso: string) => void
  min?: string
  max?: string
  disabled?: boolean
  /**
   * For a birth date: asks whether a พ.ศ. year with a month from January to March before 2484 is
   * copied from an old certificate, and gets the date the answer makes. Leave it out once answered.
   */
  onOldYear?: (iso: string) => void
}

export default function DateField({ label, value, onChange, min = '1800-01-01', max = '2200-12-31', disabled, onOldYear }: Props) {
  const id = useId()
  const [lang] = useLang()
  const [years] = useYears()
  const w = WORDS[lang]
  const partsOf = (iso: string): Parts => {
    const [y, m, d] = iso.split('-')
    return iso ? { d, m, y: String(yearIn(Number(y), lang)) } : { d: '', m: '', y: '' }
  }
  const [parts, setParts] = useState(() => partsOf(value))
  // A date that came from outside (another person picked, a preset): the boxes follow it. While the
  // person is still typing, `value` is '' and what they typed stays.
  const [last, setLast] = useState(value)
  // Which count the year was typed in. Null for a date that was already there, which is read as it is shown.
  const [typedBe, setTypedBe] = useState<boolean | null>(null)
  if (value !== last) {
    setLast(value)
    if (value !== allowed(isoOf(parts))) {
      setParts(partsOf(value))
      setTypedBe(null)
    }
  }
  function allowed(iso: string) {
    return iso && iso >= min && iso <= max ? iso : ''
  }
  const change = (p: Partial<Parts>) => {
    const next = { ...parts, ...p }
    setParts(next)
    const iso = allowed(isoOf(next))
    if (iso !== value) {
      setLast(iso)
      onChange(iso)
    }
  }
  const year = typedYear(parts.y)
  const iso = isoOf(parts)
  const whole = parts.d && parts.m && year
  const wrong = whole && !iso ? w.noDay : iso && !allowed(iso) ? w.range : null
  const isBe = typedBe ?? years === 'be'
  const oldYear = onOldYear && isBe && whole ? oldThaiYear(year + 543, Number(parts.m)) : null
  // On 29 February only one of the two years has such a day.
  const oldIso = oldYear ? allowed(isoOf({ ...parts, y: String(oldYear) })) : ''
  const other = years === 'be' ? 'ad' : 'be'
  return (
    <div className="date-field" role="group" aria-labelledby={id}>
      <span id={id} className="date-label">
        {label}
      </span>
      <span className="date-boxes">
        <select aria-label={w.day} value={parts.d} disabled={disabled} onChange={(e) => change({ d: e.target.value })}>
          <option value="">{w.day}</option>
          {Array.from({ length: 31 }, (_, i) => (
            <option key={i} value={pad(i + 1)}>
              {i + 1}
            </option>
          ))}
        </select>
        <select aria-label={w.month} value={parts.m} disabled={disabled} onChange={(e) => change({ m: e.target.value })}>
          <option value="">{w.month}</option>
          {(lang === 'th' ? MONTHS_TH : MONTHS_EN).map((name, i) => (
            <option key={name} value={pad(i + 1)}>
              {name}
            </option>
          ))}
        </select>
        <span className="date-year">
          <span aria-hidden="true">{eraName(years, lang)}</span>
          <input
            type="text"
            inputMode="numeric"
            aria-label={w.year(eraName(years, lang))}
            size={4}
            placeholder={String(yearIn(1990, lang))}
            value={parts.y}
            disabled={disabled}
            onChange={(e) => {
              const y = e.target.value.replace(/\D/g, '').slice(0, 4)
              setTypedBe(typedYear(y) === null ? null : typedYear(y) !== Number(y))
              change({ y })
            }}
            onBlur={() => year && setParts({ ...parts, y: String(yearIn(year, lang)) })}
          />
        </span>
      </span>
      {wrong ? (
        <span className="small date-wrong" role="alert">
          {wrong}
        </span>
      ) : (
        year && <span className="small muted">{w.same(eraYear(year, lang, other))}</span>
      )}
      {oldIso && (
        <span className="small old-year" role="status">
          {w.oldYear(eraYear(year!, lang, 'be'))}
          <span className="old-year-answers">
            <button type="button" className="btn secondary" onClick={() => onOldYear!(oldIso)}>
              {w.oldYes(`${eraYear(oldYear!, lang, 'be')} (${eraYear(oldYear!, lang, 'ad')})`)}
            </button>
            {iso && (
              <button type="button" className="btn secondary" onClick={() => onOldYear!(iso)}>
                {w.oldNo}
              </button>
            )}
          </span>
        </span>
      )}
    </div>
  )
}
