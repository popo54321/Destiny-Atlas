// In Zi Wei's card, under where the two rub (ROADMAP J85): the ten years each is in, side by side, one
// thing the two can do about it, and folded, how another school reads them. No mark, colour or score.
import type { ArtMatch } from '../../match/types.ts'

export function TwoLives({ v }: { v: NonNullable<ArtMatch['lives']> }) {
  return (
    <section>
      <h4 className="mt-sub">{v.title}</h4>
      <div className="mt-two">
        {v.people.map((p, i) => (
          <p key={i} className="small">
            <b data-ask-say={`${p.name}:`}>{p.name}</b> {p.text}
          </p>
        ))}
      </div>
      <p className="small mt-tip">{v.together}</p>
      <p className="small muted">{v.note}</p>
      <details className="small mt-tech">
        <summary>{v.school.title}</summary>
        <ul>
          {v.school.lines.map((l, i) => (
            <li key={i}>
              {l.text}
              {l.term && <span className="muted mt-term">{l.term}</span>}
            </li>
          ))}
        </ul>
        <p className="muted">{v.school.note}</p>
      </details>
    </section>
  )
}
