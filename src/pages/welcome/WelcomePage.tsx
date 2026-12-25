// The welcome screen: all there is of the app until somebody's birth date is saved (Po, 23 December
// 2026, J123). App.tsx shows it in place of every page, and shows the page asked for once there is a
// person. The birth date is needed; everything else can wait and is then assumed, and said so, as for
// anyone who gave only a date (J117). Then it asks which traditions to see (Po, 25 December 2026), unless
// that was chosen before. Nobody is saved until the last button, so no page shows in between.
import { useEffect, useRef, useState } from 'react'
import { useBackCloses } from '../../app/back.ts'
import LangButtons from '../../app/LangButtons.tsx'
import { BirthDate, BirthName, BirthPlace, BirthSex, BirthTime, type Given } from '../../chart/BirthFields.tsx'
import { formToInput, type FormState } from '../../chart/formState.ts'
import { useWords } from '../../core/text/t.ts'
import NewApkCard from '../../install/NewApkCard.tsx'
import { Cow } from '../../mascot/Cow.tsx'
import { FileNote, OpenPeopleFile, type FileAnswer } from '../../people/OpenPeopleFile.tsx'
import { isGiven, startForm, startWith } from '../../people/people.ts'
import { useLens } from '../../shared/lens/lens.ts'
import '../../chart/chart.css'
import '../../people/people.css'
import './welcome.css'
import { ChooseTraditions } from './ChooseTraditions.tsx'
import { WELCOME_WORDS } from './words.ts'

/** Why the time zone or map position typed by hand can't be used, in the reader's words. */
function placeProblem(form: FormState): string | undefined {
  try {
    formToInput(form)
  } catch (e) {
    return (e as Error).message
  }
}

interface Props {
  /** What came of the last people file, kept by the app: a file that brings somebody closes this screen. */
  answer: FileAnswer | null
  onAnswer: (a: FileAnswer | null) => void
}

export default function WelcomePage({ answer, onAnswer }: Props) {
  const w = useWords(WELCOME_WORDS)
  const [form, setForm] = useState(startForm)
  const [given, setGiven] = useState<readonly Given[]>([])
  const [sent, setSent] = useState(false)
  const { chosen } = useLens()
  const [choosing, setChoosing] = useState(false)
  // The browser's Back and Android's go back to the birth date, with all that was typed.
  useBackCloses(choosing, () => setChoosing(false))
  const see = useRef<HTMLButtonElement>(null)
  const wasChoosing = useRef(false)
  useEffect(() => {
    if (wasChoosing.current && !choosing) see.current?.focus()
    wasChoosing.current = choosing
  }, [choosing])
  const place = useRef<HTMLDivElement>(null)
  const change = (f: FormState, now?: Given) => {
    setForm(f)
    if (now) setGiven([...given, now])
  }
  const problem = sent && form.date ? placeProblem(form) : undefined
  const begin = () => {
    onAnswer(null)
    startWith(form, given)
  }
  if (choosing) return <ChooseTraditions onBack={() => setChoosing(false)} onDone={begin} />
  return (
    <div className="welcome">
      {/* An Android app too old to update itself says so here as well: nobody gets to Home from here without a date. */}
      <NewApkCard />
      <h2 id="welcome-language" className="small muted">Language · ภาษา</h2>
      <LangButtons labelledBy="welcome-language" />
      <div className="welcome-hello">
        <Cow size={150} title={w.cow} className="moo-hero-cow" />
        <h1>{w.hello}</h1>
      </div>
      <p>{w.about}</p>
      <form
        className="card chart-form"
        onSubmit={(e) => {
          e.preventDefault()
          setSent(true)
          if (!form.date) return
          if (placeProblem(form)) place.current?.querySelector<HTMLElement>('.row input')?.focus()
          else if (chosen) begin()
          else setChoosing(true)
        }}
      >
        <p>{w.start}</p>
        <BirthDate label={<>{w.birthDate} <span className="muted small">{w.needed}</span></>} value={form} onChange={(d) => setForm({ ...form, ...d })} required />
        <p className="welcome-rest">{w.canWait}</p>
        <BirthTime value={form} onChange={change} />
        <BirthName value={form} onChange={change} />
        <BirthSex value={form} onChange={change} unsaid={!isGiven('sex', form, given)} />
        <div ref={place}>
          <BirthPlace value={form} onChange={change} problem={problem} />
        </div>
        <div className="welcome-go">
          <button ref={see} type="submit" className="btn">{chosen ? w.see : w.next}</button>
        </div>
      </form>
      <section className="card" aria-labelledby="welcome-file">
        <h2 id="welcome-file">{w.oldPhone}</h2>
        <p className="small">{w.oldPhoneHow}</p>
        <OpenPeopleFile onAnswer={onAnswer} />
        {answer && <FileNote answer={answer} />}
        {answer && typeof answer !== 'string' && <p className="small">{w.noDateInFile}</p>}
      </section>
    </div>
  )
}
