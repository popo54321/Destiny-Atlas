// The dream diary (ROADMAP J32): one person's dreams by date, kept on this device only
// (src/people/dreamDiary.ts). Nothing here sends or studies the text; the dreams it offers to link
// come from the page's own search, on the device.
import { useMemo, useState } from 'react'
import { todayIso } from '../../calendar/monthShift.ts'
import { useWords } from '../../core/text/t.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { deleteEntry, diaryOf, draftOf, dropDraft, keepDraft, saveEntry, useDiary, useDraft, type DiaryDraft } from '../../people/dreamDiary.ts'
import { activePerson, downloadPeople, personLabel, usePeople } from '../../people/people.ts'
import { DREAMS } from '../../sections/dreams/data.ts'
import type { Dream } from '../../sections/dreams/types.ts'
import { Part, ShelfDetail } from '../shelf/Shelf.tsx'
import { Care } from './Care.tsx'
import { diaryDate } from './diaryDate.ts'
import { careInDiary } from './near.ts'
import { suggestDreams } from './suggest.ts'
import { DREAMS_WORDS } from './words.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import DateField from '../../core/ui/DateField.tsx'

const byIds = (ids: readonly string[]): Dream[] => ids.flatMap((id) => DREAMS.filter((d) => d.id === id))

const blank = (person: string, dreams: string[] = []): DiaryDraft => ({ person, date: todayIso(), text: '', dreams })

/** Everything typed is kept as the person's draft at once, so switching tabs or closing the app loses nothing. */
function EntryForm({ start, onDone }: { start: DiaryDraft; onDone: (kept: boolean) => void }) {
  const [lang] = useLang()
  const w = useWords(DREAMS_WORDS).diary
  const [unfinished] = useState(() => draftOf(start.person))
  const [draft, setState] = useState(unfinished ?? start)
  const setDraft = (d: DiaryDraft) => {
    setState(d)
    keepDraft(d)
  }
  const care = careInDiary(draft.text)
  const offered = useMemo(() => suggestDreams(draft.text), [draft.text])
  const linked = byIds(draft.dreams)
  const link = (id: string) => setDraft({ ...draft, dreams: draft.dreams.includes(id) ? draft.dreams.filter((x) => x !== id) : [...draft.dreams, id] })
  const cancel = () => {
    const changed = !!unfinished || draft.text !== start.text || draft.date !== start.date
    if (changed && !confirm(w.discard)) return
    dropDraft(draft.person)
    onDone(true)
  }
  const names = [...DREAMS].sort((a, b) => pick(a.names, lang).localeCompare(pick(b.names, lang), lang))
  return (
    <form
      className="dream-form card"
      onSubmit={(e) => {
        e.preventDefault()
        if (draft.text.trim() && draft.date) onDone(saveEntry({ id: draft.id, person: draft.person, date: draft.date, text: draft.text.trim(), dreams: draft.dreams }))
      }}
    >
      {unfinished && <p className="shelf-note">{w.unfinished}</p>}
      <DateField label={<span className="small muted">{w.date}</span>} value={draft.date} max={todayIso()} onChange={(date) => setDraft({ ...draft, date })} />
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

/** The way into the diary from the Dreams page; it says when something there is not saved yet. */
export function DiaryDoor({ onOpen }: { onOpen: () => void }) {
  const w = useWords(DREAMS_WORDS).diary
  const draft = useDraft(activePerson(usePeople()).id)
  return <button type="button" className="btn secondary" onClick={onOpen}>📔 {w.title}{draft && ` (${w.unsaved})`}</button>
}

type DiaryProps = { start?: { dreams: string[] }; back?: string; onBack: () => void; onDream: (id: string) => void }

/** `start` opens the form at once: from a dream's page, with that dream linked. */
export function Diary(p: DiaryProps) {
  return <DiaryOfPerson key={activePerson(usePeople()).id} {...p} />
}

function DiaryOfPerson({ start, back, onBack, onDream }: DiaryProps) {
  const [lang] = useLang()
  const w = useWords(DREAMS_WORDS).diary
  const people = usePeople()
  const person = activePerson(people)
  const name = personLabel(person, people.people.length > 1 ? people.people.indexOf(person) : undefined, lang)
  const entries = diaryOf(person.id, useDiary())
  const [editing, setEditing] = useState<DiaryDraft | null>(() => {
    const draft = draftOf(person.id)
    if (draft) return entries.find((e) => e.id === draft.id) ?? blank(person.id)
    return start ? blank(person.id, start.dreams) : null
  })
  const [full, setFull] = useState(false)
  return (
    <ShelfDetail title={`📔 ${w.title}`} sub={people.people.length > 1 || person.form.name.trim() ? w.of(name) : undefined} back={back} onBack={onBack}>
      <Part title={w.privateTitle}>
        <p>{w.privateText}</p>
        {entries.length > 0 && <button type="button" className="btn secondary dream-tall" onClick={downloadPeople}>{w.backup}</button>}
      </Part>
      {full && <p className="shelf-note" role="alert">{w.full}</p>}
      {editing && (
        <EntryForm key={editing.id ?? 'new'} start={editing} onDone={(kept) => { setFull(!kept); setEditing(null) }} />
      )}
      {!editing && (
        <button type="button" className="btn dream-tall" onClick={() => setEditing(blank(person.id))}>✏️ {w.write}</button>
      )}
      {!entries.length && !editing && <p className="muted dream-note">{w.empty}</p>}
      {entries.filter((e) => e.id !== editing?.id).map((e) => {
        const care = careInDiary(e.text)
        return (
          <article key={e.id} className="dream-entry card" data-ask>
            <h3>{diaryDate(e.date, lang)}</h3>
            <p className="dream-entry-text">{e.text}</p>
            {care && <Care />}
            {!care && e.dreams.length > 0 && (
              <div className="dream-choices">
                {byIds(e.dreams).map((d) => (
                  <button key={d.id} type="button" className="person-chip" data-ask-keep onClick={() => onDream(d.id)}>{d.icon} {pick(d.names, lang)}</button>
                ))}
              </div>
            )}
            {!editing && (
              <div className="dream-calls">
                <button type="button" className="btn secondary dream-tall" onClick={() => setEditing(e)}>{w.edit}</button>
                <button type="button" className="btn secondary dream-tall" onClick={() => confirm(w.deleteAsk(diaryDate(e.date, lang))) && deleteEntry(e.id)}>{w.remove}</button>
              </div>
            )}
            {/* A dream that may be about being hurt gets the people to call, not a chat. */}
            {!care && <AskAi title={`${w.title}: ${diaryDate(e.date, lang)}`} />}
          </article>
        )
      })}
    </ShelfDetail>
  )
}
