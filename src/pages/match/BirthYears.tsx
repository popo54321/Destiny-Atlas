// A couple by their two birth years, from the old Thai books (ROADMAP J66): one line and one small
// thing to do, in the Thai art's card, and for two animals picked by hand when only one person is saved. All 21
// pairs look the same: no colour, mark or score.
import { useState } from 'react'
import { animalPair, type BirthYears as Years } from '../../arts/thaiRules.ts'
import type { Branch } from '../../core/ganzhi/index.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { AnimalButtons } from '../birth/Buttons.tsx'
import { BIRTH_YEARS_WORDS } from './birthYearsWords.ts'

function Lines({ y }: { y: Years }) {
  const w = pick(BIRTH_YEARS_WORDS)
  return (
    <>
      <p className="mt-years-pair">
        <b>{y.pair}</b>
      </p>
      <p className="small">{y.line}</p>
      {y.others.map((x) => (
        <p key={x} className="small">
          {x}
        </p>
      ))}
      {y.chinese && <p className="small">{w.chinese[y.chinese]}</p>}
      <p className="small">{w.old}</p>
      <details className="small muted mt-tech">
        <summary>{w.details}</summary>
        <p>{w.groups}</p>
        {!y.chinese && <p>{w.chinese.clash}</p>}
      </details>
    </>
  )
}

/** In the Thai art's card, after where the two rub. */
export function BirthYearsPart({ y }: { y: Years }) {
  const w = pick(BIRTH_YEARS_WORDS)
  return (
    <section>
      <h4 className="mt-sub">{w.title}</h4>
      <Lines y={y} />
    </section>
  )
}

/** Two birth years picked by hand: nothing is saved. */
export function BirthYearsPicker({ lang }: { lang: Lang }) {
  const w = pick(BIRTH_YEARS_WORDS)
  const [a, setA] = useState<Branch | null>(null)
  const [b, setB] = useState<Branch | null>(null)
  return (
    <section className="card mt-years" data-ask>
      <h3>{w.onlyYears}</h3>
      <p className="small">{w.pick}</p>
      <div data-no-ask>
        <p className="mt-sub">{w.first}</p>
        <AnimalButtons value={a} onPick={setA} />
        <p className="mt-sub">{w.second}</p>
        <AnimalButtons value={b} onPick={setB} />
      </div>
      <div aria-live="polite">{a && b && <Lines y={animalPair(a, b, lang)} />}</div>
      {a && b && <AskAi title={w.title} people={[]} />}
    </section>
  )
}
