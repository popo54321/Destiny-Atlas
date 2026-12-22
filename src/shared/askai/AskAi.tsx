// "Ask AI": a small button for one part of a page (Po, 22 December 2026: "each specific page will have
// it own export system to export just what it is on that section"). Put it anywhere inside the part and
// mark the part with `data-ask`: the button takes the text of the nearest marked element around it, just
// as it is on the screen, so the two never differ. An element around it with `data-ask-in="Thai astrology"`
// says what the part belongs to. The Export tab still makes the full file.
import { useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useWords, copyText, download } from '../../core/text/index.ts'
import { useLang } from '../../i18n/lang.ts'
import { isoOf } from '../../core/time/index.ts'
import { usePeople, activePerson, type Person } from '../../people/people.ts'
import { isNative, shareText } from '../../install/native.ts'
import { Sheet } from '../sheet/Sheet.tsx'
import { askText, birthLine } from './askText.ts'
import { sectionText } from './sectionText.ts'
import { ASK_AI_WORDS } from './words.ts'
import './askai.css'

interface Props {
  /** What this part of the page is called, in the reader's language. */
  title: string
  /** Who it is about: the person in the header by default. Pass both for a couple, or none for a text about nobody. */
  people?: readonly Person[]
}

const todayIso = () => {
  const d = new Date()
  return isoOf({ year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate() })
}
const canShare = () => isNative() || typeof navigator.share === 'function'

function Panel({ title, body, within, people }: { title: string; body: string; within: readonly string[]; people: readonly string[] }) {
  const w = useWords(ASK_AI_WORDS)
  const [lang] = useLang()
  const id = useId()
  const [withPeople, setWithPeople] = useState(true)
  const [question, setQuestion] = useState('')
  const [said, setSaid] = useState<'copied' | 'failed' | null>(null)
  const text = askText({ title, body, within, people: withPeople ? people : [], question, lang, today: todayIso() })
  const copy = () =>
    copyText(text).then(
      () => setSaid('copied'),
      () => setSaid('failed'),
    )
  const share = async () => {
    if (isNative()) return shareText(text)
    // Closing the share sheet is no fault; anything else, and copying still works.
    await navigator.share({ text }).catch((e: Error) => (e.name === 'AbortError' ? undefined : copy()))
  }
  return (
    <div className="ask-ai-panel">
      <p className="small">{w.intro(title)}</p>
      <label htmlFor={id}>{w.question}</label>
      <textarea id={id} rows={2} value={question} placeholder={w.usualQuestion} onChange={(e) => (setQuestion(e.target.value), setSaid(null))} />
      {people.length > 0 && (
        <label className="ask-ai-who">
          <input type="checkbox" checked={withPeople} onChange={() => (setWithPeople(!withPeople), setSaid(null))} /> {w.addPeople(people.length > 1)}
        </label>
      )}
      <p className="small muted">{w.addPeopleNote}</p>
      <div className="ask-ai-buttons">
        <button type="button" className="btn" onClick={() => void copy()}>
          {w.copy}
        </button>
        {canShare() && (
          <button type="button" className="btn secondary" onClick={() => void share()}>
            {w.share}
          </button>
        )}
        <button type="button" className="btn secondary" onClick={() => download(`holy-moo-${todayIso()}.txt`, text, 'text/plain;charset=utf-8')}>
          {w.save}
        </button>
      </div>
      <p className="ask-ai-said" role="status">
        {said === 'copied' ? w.copied : said === 'failed' ? w.copyFailed : ''}
      </p>
      <details>
        <summary>{w.see}</summary>
        <pre className="ask-ai-text">{text}</pre>
      </details>
    </div>
  )
}

export function AskAi({ title, people }: Props) {
  const w = useWords(ASK_AI_WORDS)
  const [lang] = useLang()
  const all = usePeople()
  const at = useRef<HTMLDivElement>(null)
  const [body, setBody] = useState<{ text: string; within: string[] } | null>(null)
  const lines = (people ?? [activePerson(all)]).map((p) => birthLine(p, all.people.indexOf(p), lang)).filter((x): x is string => x !== null)
  const open = () => {
    const part = at.current?.closest('[data-ask]')
    if (!part) return
    const within: string[] = []
    for (let el = part.closest('[data-ask-in]'); el; el = el.parentElement?.closest('[data-ask-in]') ?? null) within.unshift(el.getAttribute('data-ask-in')!)
    setBody({ text: sectionText(part), within })
  }
  return (
    <div className="ask-ai" ref={at}>
      <button type="button" className="ask-ai-btn" aria-label={w.about(title)} onClick={open}>
        <span aria-hidden="true">💬</span> {w.button}
      </button>
      {/* Drawn at the end of the page, so no card or column can cover it. */}
      {body !== null &&
        createPortal(
          <Sheet open onClose={() => setBody(null)} title={w.title} done={w.close}>
            <Panel title={title} body={body.text} within={body.within} people={lines} />
          </Sheet>,
          document.body,
        )}
    </div>
  )
}
