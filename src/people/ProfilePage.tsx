import { useMemo, useRef, useState } from 'react'
import ChartForm from '../chart/ChartForm.tsx'
import { BRANCH_INFO, STEM_INFO } from '../core/ganzhi/index.ts'
import { addPerson, downloadPeople, formShown, importPeople, isUnfilled, personLabel, removePerson, setActive, setLocked, setMe, updatePerson, type Opened } from './people.ts'
import { vowsOf } from './vows.ts'
import { birthCount } from './personChart.ts'
import { usePersonChart } from './usePerson.ts'
import PersonSelect from './PersonSelect.tsx'
import DateOnlyNote from './DateOnlyNote.tsx'
import { useLang, pick } from '../i18n/lang.ts'
import { ANIMAL_TH, ELEMENT_TH } from './thaiNames.ts'
import '../chart/chart.css'
import './people.css'
import { PROFILE_WORDS as W } from './profileWords.ts'
import { TraditionPicker } from '../shared/agree/AgreeBlock.tsx'
import { isNative } from '../install/native.ts'
import { getReminders } from '../reminders/settings.ts'
import { useLens } from '../shared/lens/lens.ts'

const PILLAR_TH: Record<string, string> = { year: 'ปี', month: 'เดือน', day: 'วัน', hour: 'ยาม' }
const ELEMENT_EN: Record<string, string> = { Wood: 'wood', Fire: 'fire', Earth: 'earth', Metal: 'metal', Water: 'water' }

/**
 * What the last file brought. Its language or what to see can draw the whole page anew, message and
 * all, so the new page finds it here; it is gone again a moment later.
 */
let justOpened: { opened: Opened; file: string } | null = null

export default function ProfilePage({ onRead }: { onRead: () => void }) {
  const result = usePersonChart()
  const { people: s, person } = result
  const [lang] = useLang()
  const w = pick(W, lang)
  const { combined } = useLens()
  const locked = !!person.locked
  const unfilled = isUnfilled(person)
  const form = useMemo(() => formShown(person), [person])
  const count = useMemo(() => birthCount(form, lang), [form, lang])
  const label = personLabel(person, result.index, lang)
  const fileRef = useRef<HTMLInputElement>(null)
  const [msg, setMsg] = useState<string | { opened: Opened; file: string }>(() => justOpened ?? '')

  const onFile = async (file: File | undefined) => {
    if (!file) return
    try {
      // A file that can't even be opened reads as an empty one, and gets the same words.
      const text = await file.text().catch(() => '')
      justOpened = { opened: importPeople(text), file: file.name }
      setMsg(justOpened)
      setTimeout(() => { justOpened = null }, 2000)
    } catch (e) {
      setMsg((e as Error).message)
    }
  }

  const c = result.chart
  return (
    <div className="profile-page">
      <section className="card people-bar">
        <div className="people-list">
          <PersonSelect value={person.id} onChange={setActive} lang={lang} chips />
          <button className="person-chip add" onClick={() => addPerson()}>
            {w.addPerson}
          </button>
        </div>
      </section>

      {locked && (
        <p className="card small lock-note">
          {w.lockedNote(label)}
        </p>
      )}
      <DateOnlyNote full />
      {unfilled && (
        <div className="card small needs-date">
          <p>{w.needsDate}</p>
        </div>
      )}
      <ChartForm key={person.id} value={form} onChange={(f, given) => updatePerson(person.id, f, given)} count={count} locked={locked} />

      {/* It only counts in the combined answer, so it shows only while the arts are combined (J47). */}
      {combined && (
        <section className="card">
          <TraditionPicker lang={lang} />
        </section>
      )}

      {result.error && <div className="card error">{result.error}</div>}
      {c && (
        <section className="card profile-summary">
          <p className="small">
            {w.yourChineseBirthChart}
          </p>
          <div className="pillars-mini">
            {c.pillars.map((p) => (
              <div key={p.key} className="mini-pillar">
                <span className="muted small">{lang === 'th' ? PILLAR_TH[p.key] : p.key}</span>
                <span className={`cjk el-${STEM_INFO[p.stem].element.toLowerCase()}`}>{p.stem}</span>
                <span className={`cjk el-${BRANCH_INFO[p.branch].element.toLowerCase()}`}>{p.branch}</span>
                <span className="small mini-plain">
                  {lang === 'th'
                    ? `${ELEMENT_TH[STEM_INFO[p.stem].element]} · ${ANIMAL_TH[p.branch]}`
                    : `${ELEMENT_EN[STEM_INFO[p.stem].element]} · ${BRANCH_INFO[p.branch].animal.toLowerCase()}`}
                </span>
              </div>
            ))}
          </div>
          <div className="btn-row">
            {s.meId === person.id ? (
              <span className="small">{w.thisIsYouMarked}</span>
            ) : (
              <button className="btn secondary" onClick={() => setMe(person.id)}>{w.thisPersonIsMe}</button>
            )}
            <a className="btn" href="#home">{w.today(person.form.name.trim())}</a>
            <button className="btn secondary" onClick={onRead}>{w.read(person.form.name.trim())}</button>
          </div>
        </section>
      )}

      {/* Files and locks come after the details, so a newcomer meets the birth date first (ROADMAP J76). */}
      <section className="card people-bar">
        <div className="btn-row small">
          <button className="btn secondary" onClick={downloadPeople}>{w.downloadAll}</button>
          <button className="btn secondary" onClick={() => fileRef.current?.click()}>{w.loadFromFile}</button>
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => { onFile(e.target.files?.[0]); e.target.value = '' }} />
          <button className={`btn secondary lock-btn${locked ? ' on' : ''}`} aria-pressed={locked} onClick={() => setLocked(person.id, !locked)}>
            {locked ? w.unlock(label) : w.lock(label)}
          </button>
          {s.people.length > 1 && !locked && (
            <button className="btn secondary" onClick={() => confirm(w.removeFromThisBrowser(label, vowsOf(person.id).length)) && removePerson(person.id)}>
              {w.remove(label)}
            </button>
          )}
        </div>
        <p className="muted small">
          {w.storageNote}
        </p>
        {msg && <p className="small time-note" role="status">{typeof msg === 'string' ? msg : w.opened(msg.opened, msg.file, isNative() && getReminders().on.length > 0)}</p>}
      </section>
    </div>
  )
}
