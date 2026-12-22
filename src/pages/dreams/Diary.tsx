// The dream diary (ROADMAP J32): one person's dreams by date, kept on this device only
// (src/people/dreamDiary.ts). Nothing here sends or studies the text; the dreams it offers to link
// come from the page's own search, on the device.
import { useEffect, useMemo, useState } from 'react'
import { useBackCloses } from '../../app/back.ts'
import { todayIso } from '../../calendar/monthShift.ts'
import { useWords } from '../../core/text/t.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { deleteEntry, diaryOf, saveEntry, useDiary, type DiaryEntry } from '../../people/dreamDiary.ts'
import { activePerson, downloadPeople, personLabel, usePeople } from '../../people/people.ts'
import { DREAMS } from '../../sections/dreams/data.ts'
import type { Dream } from '../../sections/dreams/types.ts'
import { Part, ShelfDetail } from '../shelf/Shelf.tsx'
import { Care } from './Care.tsx'
import { diaryDate } from './diaryDate.ts'
import { careInDiary } from './near.ts'
import { suggestDreams } from './suggest.ts'
import { DREAMS_WORDS } from './words.ts'

const byIds = (ids: readonly string[]): Dream[] => ids.flatMap((id) => DREAMS.filter((d) => d.id === id))

type Draft = Pick<DiaryEntry, 'person' | 'date' | 'text' | 'dreams'> & { id?: string }

function EntryForm({ start, onChanged, onDone }: { start: Draft; onChanged: (changed: boolean) => void; onDone: (kept: boolean) => void }) {
  const [lang] = useLang()
  const w = useWords(DREAMS_WORDS).diary
  const [draft, setDraft] = useState(start)
  const care = careInDiary(draft.text)
  const offered = useMemo(() => suggestDreams(draft.text), [draft.text])
  const linked = byIds(draft.dreams)
  const link = (id: string) => setDraft((d) => ({ ...d, dreams: d.dreams.includes(id) ? d.dreams.filter((x) => x !== id) : [...d.dreams, id] }))
  const changed = draft.text !== start.text || draft.date !== start.date
  useEffect(() => {
    onChanged(changed)
    return () => onChanged(false)
  }, [changed, onChanged])
  const cancel = () => { if (!changed || confirm(w.discard)) onDone(true) }
  useBackCloses(true, cancel)
  const names = [...DREAMS].sort((a, b) => pick(a.names, lang).localeCompare(pick(b.names, lang), lang))
  return (
    <form
      className="dream-form card"
      onSubmit={(e) => {
        e.preventDefault()
        if (draft.text.trim() && draft.date) onDone(saveEntry({ id: draft.id, person: draft.person, date: draft.date, text: draft.text.trim(), dreams: draft.dreams }))
      }}
    >
      <label>
        <span className="small muted">{w.date}</span>
        <input type="date" required value={draft.date} max={todayIso()} onChange={(e) => setDraft({ ...draft, date: e.target.value })} />
      </label>
      <label>
        <span className="small muted">{w.text}</span>
        <textarea required rows={6} value={draft.text} placeholder={w.textHint} onChange={(e) => setDraft({ ...draft, text: e.target.value })} />
      </label>
      {care ? (
        <Care />
      ) : (
        <div className="dream-links">
          <span className="small muted">{w.links}</span>
          <div className="dream-choices">
            {[...linked, ...offered.filter((d) => !linked.includes(d))].map((d) => (
              <button key={d.id} type="button" className={`person-chip${linked.includes(d) ? ' active' : ''}`} aria-pressed={linked.includes(d)} onClick={() => link(d.id)}>
                {d.icon} {pick(d.names, lang)}
              </button>
            ))}
          </div>
          <select aria-label={w.addLink} value="" onChange={(e) => e.target.value && link(e.target.value)}>
            <option value="">{w.addLink}</option>
            {names.filter((d) => !linked.includes(d)).map((d) => (
              <option key={d.id} value={d.id}>{pick(d.names, lang)}</option>
            ))}
          </select>
        </div>
      )}
      <div className="dream-calls">
        <button type="submit" className="btn dream-tall">{w.save}</button>
        <button type="button" className="btn secondary dream-tall" onClick={cancel}>{w.cancel}</button>
      </div>
    </form>
  )
}

/** `start` opens the form at once: from a dream's page, with that dream linked. */
export function Diary({ start, back, onBack, onDream }: { start?: { dreams: string[] }; back?: string; onBack: () => void; onDream: (id: string) => void }) {
  const [lang] = useLang()
  const w = useWords(DREAMS_WORDS).diary
  const people = usePeople()
  const person = activePerson(people)
  const name = personLabel(person, people.people.length > 1 ? people.people.indexOf(person) : undefined, lang)
  const entries = diaryOf(person.id, useDiary())
  const [editing, setEditing] = useState<Draft | null>(() => (start ? { person: person.id, date: todayIso(), text: '', dreams: start.dreams } : null))
  /** Someone else was picked in the header while writing: the form waits, unseen, for its own person. */
  const writing = editing?.person === person.id
  const [unsaved, setUnsaved] = useState(false)
  const [full, setFull] = useState(false)
  return (
    <ShelfDetail title={`📔 ${w.title}`} sub={people.people.length > 1 || person.form.name.trim() ? w.of(name) : undefined} back={back} onBack={() => { if (!unsaved || confirm(w.discard)) onBack() }}>
      <Part title={w.privateTitle}>
        <p>{w.privateText}</p>
        {entries.length > 0 && <button type="button" className="btn secondary dream-tall" onClick={downloadPeople}>{w.backup}</button>}
      </Part>
      {full && <p className="shelf-note" role="alert">{w.full}</p>}
      {editing && (
        <div hidden={!writing}>
          <EntryForm key={editing.id ?? 'new'} start={editing} onChanged={setUnsaved} onDone={(kept) => { setFull(!kept); setEditing(null) }} />
        </div>
      )}
      {!editing && (
        <button type="button" className="btn dream-tall" onClick={() => setEditing({ person: person.id, date: todayIso(), text: '', dreams: [] })}>✏️ {w.write}</button>
      )}
      {!entries.length && !writing && <p className="muted dream-note">{w.empty}</p>}
      {entries.filter((e) => e.id !== editing?.id).map((e) => {
        const care = careInDiary(e.text)
        return (
          <article key={e.id} className="dream-entry card">
            <h3>{diaryDate(e.date, lang)}</h3>
            <p className="dream-entry-text">{e.text}</p>
            {care && <Care />}
            {!care && e.dreams.length > 0 && (
              <div className="dream-choices">
                {byIds(e.dreams).map((d) => (
                  <button key={d.id} type="button" className="person-chip" onClick={() => onDream(d.id)}>{d.icon} {pick(d.names, lang)}</button>
                ))}
              </div>
            )}
            {!editing && (
              <div className="dream-calls">
                <button type="button" className="btn secondary dream-tall" onClick={() => setEditing(e)}>{w.edit}</button>
                <button type="button" className="btn secondary dream-tall" onClick={() => confirm(w.deleteAsk(diaryDate(e.date, lang))) && deleteEntry(e.id)}>{w.remove}</button>
              </div>
            )}
          </article>
        )
      })}
    </ShelfDetail>
  )
}
