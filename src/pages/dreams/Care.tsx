// The kind word and the phone numbers (ROADMAP J31), shared by the search, the diary and the
// page for after a bad dream (J32).
import { useWords } from '../../core/text/t.ts'
import { DREAMS_WORDS } from './words.ts'

/** Who to call: Thailand's two lines, and a list for every other country. */
export function Calls() {
  const w = useWords(DREAMS_WORDS).care
  return (
    <div className="btn-row dream-calls">
      <a className="btn" href="tel:1323">{w.mind}</a>
      <a className="btn" href="tel:1300">{w.abuse}</a>
      <a className="btn secondary" href="https://findahelpline.com/" target="_blank" rel="noreferrer">{w.elsewhere}</a>
    </div>
  )
}

/** In place of a reading, when a dream or a diary entry is about being hurt or wanting to die. */
export function Care() {
  const w = useWords(DREAMS_WORDS).care
  return (
    <section className="dream-care card shelf-care">
      <h3>{w.title}</h3>
      <p>{w.text}</p>
      <Calls />
    </section>
  )
}
