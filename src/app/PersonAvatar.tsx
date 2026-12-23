// The person's avatar in the header (ROADMAP J17): a round button with the first letter of
// their name (the cow's face when there is no name). Tapping it opens a panel to switch to
// another saved person, or to add and edit people on Birth details. In the computer layout's
// sidebar (ROADMAP J21) the button also shows "Reading for" and the name beside the letter.
import { useEffect, useRef, useState } from 'react'
import { pick, useLang } from '../i18n/lang.ts'
import { personLabel, setActive } from '../people/people.ts'
import { useActivePerson } from '../people/usePerson.ts'
import { PEOPLE_WORDS } from '../people/words.ts'
import { CowFace } from '../mascot/Cow.tsx'
import { useModal } from '../shared/sheet/useModal.ts'
import { useBackCloses } from './back.ts'
import { initialOf } from './initial.ts'
import { APP_WORDS } from './words.ts'

export default function PersonAvatar({ onEdit, withName = false }: { onEdit: () => void; withName?: boolean }) {
  const [lang] = useLang()
  const w = pick(APP_WORDS, lang)
  const pw = pick(PEOPLE_WORDS, lang)
  const { people, person } = useActivePerson()
  const [open, setOpen] = useState(false)
  const index = people.people.findIndex((p) => p.id === person.id)
  const name = personLabel(person, Math.max(0, index), lang)
  const initial = initialOf(person.form.name)
  const close = () => setOpen(false)
  useBackCloses(open, close)
  const panel = useRef<HTMLDivElement>(null)
  useModal(open, panel)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  return (
    <div className="avatar-switch">
      <button type="button" className={`avatar-button${withName ? ' with-name' : ''}`} aria-haspopup="dialog" aria-expanded={open} aria-label={w.switchPerson(name)} title={name} onClick={() => setOpen(!open)}>
        {withName ? (
          <>
            <span className="avatar-circle" aria-hidden="true">
              {initial || <CowFace size={30} />}
            </span>
            <span className="avatar-name" aria-hidden="true">
              <span className="small">{w.readingFor}</span>
              <b>{name}</b>
            </span>
          </>
        ) : initial ? (
          <span aria-hidden="true">{initial}</span>
        ) : (
          <CowFace size={34} />
        )}
      </button>
      {open && (
        <>
          <div className="moo-sheet-backdrop" onClick={close} />
          <div ref={panel} className="moo-sheet card" role="dialog" aria-modal="true" tabIndex={-1} aria-label={w.whoseReading}>
            <h3>{w.whoseReading}</h3>
            <div className="avatar-people">
              {people.people.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  className={`person-chip${p.id === person.id ? ' active' : ''}`}
                  aria-pressed={p.id === person.id}
                  onClick={() => {
                    setActive(p.id)
                    close()
                  }}
                >
                  <span className="avatar-mini" aria-hidden="true">
                    {initialOf(p.form.name) || '🐮'}
                  </span>
                  {personLabel(p, i, lang)}
                  {p.id === people.meId && <span className="me-tag">{pw.me}</span>}
                </button>
              ))}
            </div>
            <div className="moo-sheet-actions">
              <button
                type="button"
                className="btn secondary"
                onClick={() => {
                  setOpen(false)
                  onEdit()
                }}
              >
                {pw.addOrEditPeople}
              </button>
              <button type="button" className="btn" onClick={close}>
                {w.close}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
