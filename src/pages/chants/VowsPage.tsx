// A private list of vows (บนไว้ / แก้บน, ROADMAP J35) for the person chosen in the header. Kept in
// this browser (src/people/vows.ts) and in the people file. The words stay calm: a late vow is
// still welcome, and nothing here says bad luck follows.
import { useEffect, useRef, useState } from 'react'
import { todayIso } from '../../core/time/index.ts'
import { useWords } from '../../core/text/t.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { activePerson, personLabel, usePeople } from '../../people/people.ts'
import { EMPTY_VOW, addVow, daysLeft, inOrder, removeVow, setVowDone, updateVow, useVows, vowsOf, type Vow, type VowForm } from '../../people/vows.ts'
import { SRC } from '../../sections/chants/sources.ts'
import { CHANTS_WORLD } from '../../sections/chants/handle.ts'
import { OTHER_VOWS } from '../../sections/chants/others.ts'
import type { VowCustom } from '../../sections/chants/types.ts'
import type { TabProps } from '../../sections/types.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { useSplit, useWorld } from '../../shared/lens/useWorld.ts'
import { PlaceButton } from '../birth/Buttons.tsx'
import { askGoodDays } from '../gooddays/handoff.ts'
import { CustomFold } from '../shelf/CustomFold.tsx'
import { Lines, ShelfIntro, Sources } from '../shelf/Shelf.tsx'
import { clearVowAsk, openChant, peekVowAsk } from './handoff.ts'
import { dueLine } from './vowText.ts'
import { VOW_WORDS } from './words.ts'
import { focusOn } from '../../core/ui/goTo.ts'
import DateField from '../../core/ui/DateField.tsx'
import './chants.css'

/** How far ahead "Find a good day to go" looks when the vow has no date, or its date has passed. */
const LOOK_AHEAD = 30

/** Promises begun and not saved yet, for this visit: by person, then `new` or the promise's id. */
const begunVows = new Map<string, VowForm>()

function VowEditor({ id, start, title, onSave, onClose }: { id: string; start: VowForm; title: string; onSave: (f: VowForm) => void; onClose: () => void }) {
  const w = useWords(VOW_WORDS)
  const [f, setState] = useState(() => begunVows.get(id) ?? start)
  const setF = (next: VowForm) => {
    setState(next)
    begunVows.set(id, next)
  }
  const close = (then: () => void) => {
    begunVows.delete(id)
    then()
  }
  const [short, setShort] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const first = useRef<HTMLInputElement>(null)
  // The button that opened the form is gone: a screen reader carries on from here.
  useEffect(() => focusOn(heading.current!), [])
  const set = (k: keyof VowForm) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value })
  return (
    <form
      className="card vow-form"
      onSubmit={(e) => {
        e.preventDefault()
        if (f.to.trim() || f.promised.trim()) close(() => onSave(f))
        else {
          setShort(true)
          first.current?.focus()
        }
      }}
    >
      <h3 ref={heading}>{title}</h3>
      <label>
        {w.to}
        <input ref={first} type="text" aria-invalid={short || undefined} aria-describedby={short ? 'vow-short' : undefined} value={f.to} placeholder={w.toHint} maxLength={120} onChange={set('to')} />
      </label>
      <label>
        {w.where}
        <input type="text" value={f.where} placeholder={w.whereHint} maxLength={160} onChange={set('where')} />
      </label>
      <label>
        {w.asked}
        <textarea rows={2} value={f.asked} placeholder={w.askedHint} maxLength={600} onChange={set('asked')} />
      </label>
      <label>
        {w.promised}
        <textarea rows={2} value={f.promised} placeholder={w.promisedHint} maxLength={600} onChange={set('promised')} />
      </label>
      <DateField label={w.made} value={f.made} min="1900-01-01" onChange={(made) => setF({ ...f, made })} />
      <DateField label={w.due} value={f.due} min="1900-01-01" onChange={(due) => setF({ ...f, due })} />
      <p className="small muted">{w.dueNote}</p>
      {short && (
        <p id="vow-short" className="small" role="alert">
          {w.needOne}
        </p>
      )}
      <div className="btn-row short">
        <button type="submit" className="btn">
          {w.save}
        </button>
        <button type="button" className="btn secondary" onClick={() => close(onClose)}>
          {w.cancel}
        </button>
      </div>
    </form>
  )
}

function VowCard({ v, today, onEdit, go }: { v: Vow; today: string; onEdit: () => void; go: TabProps['go'] }) {
  const w = useWords(VOW_WORDS)
  const left = daysLeft(v, today)
  const findDay = () => {
    askGoodDays({ purpose: 'vowthanks', from: today, days: left !== null && left > 0 ? Math.min(left + 1, 90) : LOOK_AHEAD })
    go('gooddays')
  }
  const line = (label: string, text: string) =>
    text && (
      <div>
        <dt>{label}</dt>
        <dd>{text}</dd>
      </div>
    )
  return (
    <section className={`card vow-card${v.done ? ' done' : ''}`}>
      <h3>{v.to || w.noName}</h3>
      <p className="vow-due">{v.done ? w.doneOn(w.date(v.done)) : dueLine(v, today, w)}</p>
      <dl className="chant-meanings">
        {line(w.where, v.where)}
        {line(w.asked, v.asked)}
        {line(w.promised, v.promised)}
      </dl>
      {v.made && <p className="small muted">{w.madeOn(w.date(v.made))}</p>}
      <div className="btn-row">
        <button type="button" className={`btn${v.done ? ' secondary' : ''}`} onClick={() => setVowDone(v.id, v.done ? null : today)}>
          {v.done ? w.notDone : w.markDone}
        </button>
        {!v.done && (
          <button type="button" className="btn secondary" onClick={findDay}>
            {w.findDay}
          </button>
        )}
        <button type="button" className="btn secondary" onClick={onEdit}>
          {w.edit}
        </button>
        <button type="button" className="btn secondary" onClick={() => confirm(w.removeAsk(v.to || w.noName)) && removeVow(v.id)}>
          {w.remove}
        </button>
      </div>
    </section>
  )
}

/** How other peoples ask, promise and say thank you (J106): one closed line each, a chosen or followed people's first. */
function Elsewhere({ go }: { go: TabProps['go'] }) {
  const [lang] = useLang()
  const w = useWords(VOW_WORDS)
  const { vows } = useWorld(CHANTS_WORLD)
  const { near, rest } = useSplit<VowCustom>([...OTHER_VOWS, ...vows], (x) => x.origins)
  return (
    <>
      <p>{w.elsewhereIntro}</p>
      {[...near, ...rest].map((x) => (
        <CustomFold key={x.id} title={pick(x.names, lang)} local={x.names.local} origins={x.origins} sources={x.sources}>
          <p>{pick(x.says, lang)}</p>
          <p>
            <b>{w.thanksWith}:</b> {pick(x.thanks, lang)}
          </p>
          {x.ifNot && (
            <p>
              <b>{w.ifNot}:</b> {pick(x.ifNot, lang)}
            </p>
          )}
          {x.place && <PlaceButton id={x.place} go={go} />}
        </CustomFold>
      ))}
    </>
  )
}

export default function VowsPage({ go }: TabProps) {
  const [lang] = useLang()
  const w = useWords(VOW_WORDS)
  const { people } = usePeople()
  const person = activePerson()
  const vows = inOrder(vowsOf(person.id, useVows()))
  const today = todayIso()
  const draftId = (of: string) => `${person.id} ${of}`
  // A place in Places to pray can begin a vow made there. `edit` is a vow's id, or 'new'.
  const [begun] = useState(() => {
    const ask = peekVowAsk()
    if (ask) begunVows.delete(draftId('new'))
    return ask
  })
  useEffect(clearVowAsk, [])
  const [edit, setEdit] = useState<string | null>(begun || begunVows.has(draftId('new')) ? 'new' : null)
  const open = vows.filter((v) => !v.done)
  const done = vows.filter((v) => v.done)
  const card = (v: Vow) =>
    edit === v.id ? (
      <VowEditor key={v.id} id={draftId(v.id)} start={v} title={w.editTitle} onClose={() => setEdit(null)} onSave={(f) => { updateVow(v.id, f); setEdit(null) }} />
    ) : (
      <VowCard key={v.id} v={v} today={today} go={go} onEdit={() => setEdit(v.id)} />
    )
  return (
    <div className="shelf-page vows-page">
      <ShelfIntro pose="book" cowAlt={w.cowAlt} title={w.title} notice={w.notice}>
        <p>{w.intro}</p>
      </ShelfIntro>
      {(people.length > 1 || person.form.name.trim()) && <h3 className="vow-whose">{w.whose(personLabel(person, people.indexOf(person), lang))}</h3>}
      {edit === 'new' ? (
        <VowEditor key={person.id} id={draftId('new')} start={begun ?? { ...EMPTY_VOW, made: today }} title={w.formTitle} onClose={() => setEdit(null)} onSave={(f) => { addVow(person.id, f); setEdit(null) }} />
      ) : (
        <p>
          <button type="button" className="btn" onClick={() => setEdit('new')}>
            {w.add}
          </button>
        </p>
      )}
      {!vows.length && edit !== 'new' && <p className="muted">{w.none}</p>}
      {open.map(card)}
      {done.length > 0 && <Fold title={w.doneTitle(done.length)}>{done.map(card)}</Fold>}
      <Fold title={w.howTitle}>
        <Lines items={w.how} />
      </Fold>
      <Fold title={w.lateTitle}>
        <Lines items={w.late} />
        <p className="btn-row">
          <button type="button" className="btn secondary" onClick={() => openChant(go, 'undo-vow')}>
            {w.undo}
          </button>
          <button type="button" className="btn secondary" onClick={() => openChant(go, 'take-back')}>
            {w.takeBack}
          </button>
        </p>
      </Fold>
      <Fold title={w.elsewhereTitle} className="world-fold">
        <Elsewhere go={go} />
      </Fold>
      <p className="btn-row">
        <button type="button" className="btn secondary" onClick={() => go('chants')}>
          {w.toChants}
        </button>
        <button type="button" className="btn secondary" onClick={() => go('pray')}>
          {w.toPlaces}
        </button>
      </p>
      <Fold title={w.sources}>
        <Sources sources={[SRC.forgottenVow, SRC.vowHow]} />
      </Fold>
    </div>
  )
}
