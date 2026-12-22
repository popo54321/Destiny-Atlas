// "Ask AI one question", the first card on the Export page (ROADMAP J96): a subject, a time, and a
// short text to paste into an AI chat, shown in full before it is copied. oneQuestion.ts writes it.
import { useId, useMemo, useState } from 'react'
import { useNameEntry } from '../../arts/personData.ts'
import { useWords } from '../../core/text/index.ts'
import { useLang } from '../../i18n/lang.ts'
import { isUnfilled, personLabel } from '../../people/people.ts'
import type { PersonResult, PersonView } from '../../people/usePerson.ts'
import { todayIso } from '../../core/time/index.ts'
import { birthLine } from '../../shared/askai/askText.ts'
import { SendText } from '../../shared/askai/SendText.tsx'
import { ASK_AI_WORDS } from '../../shared/askai/words.ts'
import { useLens } from '../../shared/lens/lens.ts'
import { useTradition } from '../../shared/tradition.ts'
import { useInSteps } from '../../shared/useInSteps.ts'
import { subjectReader, SUBJECTS, type SubjectId } from '../../systems/subjects.ts'
import { SUBJECT_WORDS } from '../../systems/subjectWords.ts'
import { load } from '../today/dayParts.ts'
import { oneQuestionSteps, oneQuestionText, QUESTION_MAX, TIMES, type TimeId } from './oneQuestion.ts'
import { ONE_QUESTION_WORDS } from './oneQuestionWords.ts'
import '../../people/people.css'
import '../../shared/answer/answer.css'

export default function OneQuestion({ who }: { who: PersonResult }) {
  const w = useWords(ONE_QUESTION_WORDS)
  return (
    <section className="card">
      <h2>{w.heading}</h2>
      {who.view ? (
        <Maker who={who.view} />
      ) : (
        <p>
          {w.needsBirth} <a href="#people">{w.addBirthLink}</a>
        </p>
      )}
    </section>
  )
}

function Chips<T extends string>({ label, ids, on, names, pick }: { label: string; ids: readonly T[]; on: T; names: Record<T, string>; pick: (id: T) => void }) {
  return (
    <div>
      <b>{label}</b>
      <div className="adjust-options" role="group" aria-label={label}>
        {ids.map((id) => (
          <button key={id} type="button" className={`person-chip${id === on ? ' active' : ''}`} aria-pressed={id === on} onClick={() => pick(id)}>
            {names[id]}
          </button>
        ))}
      </div>
    </div>
  )
}

function Maker({ who }: { who: PersonView }) {
  const w = useWords(ONE_QUESTION_WORDS)
  const ask = useWords(ASK_AI_WORDS)
  const subjects = useWords(SUBJECT_WORDS)
  const [lang] = useLang()
  const lens = useLens()
  const [own] = useTradition()
  const id = useId()
  const [subject, setSubject] = useState<SubjectId>('money')
  const [time, setTime] = useState<TimeId>('today')
  const [question, setQuestion] = useState('')
  const [withName, setWithName] = useState(false)
  const [withBirth, setWithBirth] = useState(true)
  const [now] = useState(() => new Date())
  const [saved] = useState(load)
  const { chart, person, index } = who
  const { birth = person.form.name.trim() || undefined, current, thai, y } = useNameEntry(person.id)
  const read = useMemo(() => subjectReader(chart, { today: now, personId: person.id, names: { birth, current, thai, y } }, lang), [chart, now, person.id, birth, current, thai, y, lang])
  const work = useMemo(() => () => oneQuestionSteps({ who, subject, time, lens, own, lang, saved, read, now }), [who, subject, time, lens, own, lang, saved, read, now])
  const facts = useInSteps(work)

  const label = personLabel(person, index, lang)
  const people = withBirth && !isUnfilled(person) ? [birthLine(person, index, lang, withName ? undefined : w.owner)!] : withName ? [w.onlyName(label)] : []
  const text = facts && oneQuestionText(facts, { lang, question, people, today: todayIso() })
  return (
    <div className="ask-ai-panel">
      <p className="small muted">{w.intro}</p>
      <Chips label={w.subject} ids={SUBJECTS} on={subject} names={subjects.name} pick={setSubject} />
      <Chips label={w.when} ids={TIMES} on={time} names={w.time} pick={setTime} />
      <label htmlFor={id}>{ask.question}</label>
      <textarea id={id} rows={3} maxLength={QUESTION_MAX} value={question} placeholder={w.usual[time](subjects.name[subject])} onChange={(e) => setQuestion(e.target.value)} />
      <div>
        <label className="ask-ai-who">
          <input type="checkbox" checked={withBirth} onChange={() => setWithBirth(!withBirth)} /> {w.addBirth}
        </label>
        <label className="ask-ai-who">
          <input type="checkbox" checked={withName} onChange={() => setWithName(!withName)} /> {w.addName}
        </label>
      </div>
      <p className="small muted">{w.local}</p>
      {text ? (
        <>
          <details open>
            <summary>{w.see(text.length.toLocaleString('en-GB'))}</summary>
            <pre className="ask-ai-text">{text}</pre>
          </details>
          <SendText text={text} />
        </>
      ) : (
        <p className="muted" role="status">
          {w.working}
        </p>
      )}
    </div>
  )
}
