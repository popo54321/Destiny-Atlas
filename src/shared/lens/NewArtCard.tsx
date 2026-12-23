// The card on Home that offers an art the app didn't have before (J99): what it tells you, where it is
// from, and a button to add it. One art at a time, until it is answered (newArts.ts). Someone who chose
// "Everything" as every art to come has it already, so their card offers to leave it out. With only the
// first nine arts there is never a card.
import type { ArtId } from '../../arts/ids.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { groupOfArt } from '../../systems/groups.ts'
import { systemText } from '../../systems/systems.ts'
import { cultureName } from './lensLabel.ts'
import { setLens, useLens, withArt, withoutArt } from './lens.ts'
import { answerNewArts, useNewArt } from './newArts.ts'
import { NEW_ART_WORDS } from './newArtWords.ts'

/** How many lines of what an art is good at the card shows. */
const LINES = 3

export default function NewArtCard({ hasPerson }: { hasPerson: boolean }) {
  const [lang] = useLang()
  const art = useNewArt()
  const { chosen, lens, combine, arts } = useLens()
  // A first visit has a question of its own to answer, and nothing is new yet. A Thai reader is not
  // asked, so a birth date shows that they use the app.
  if (!art || !(chosen || (lang === 'th' && hasPerson))) return null
  const w = pick(NEW_ART_WORDS, lang)
  const info = systemText(art, lang)
  const culture = cultureName(groupOfArt(art), lang)
  const included = arts.includes(art)
  const add = (a: ArtId) => setLens(withArt(lens, a)) // setLens notes the answer
  const leaveOut = (a: ArtId) => {
    answerNewArts([a], 'left')
    setLens(withoutArt(lens, a))
  }
  return (
    <section className="card lens-new" aria-labelledby="new-art-title">
      <h3 id="new-art-title">
        <span aria-hidden="true">🌏 </span>
        {w.title(info.name)}
      </h3>
      <p>{included ? w.included(culture) : w.off(culture)}</p>
      <p>
        <b>{w.tells}</b>
      </p>
      <ul>
        {info.goodAt.slice(0, LINES).map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      {combine && <p>{included ? w.combinedNow : w.combined}</p>}
      <div className="btn-row short">
        <button type="button" className="btn" onClick={() => (included ? answerNewArts([art], 'added') : add(art))}>
          {included ? w.keep : w.add}
        </button>
        <button type="button" className="btn secondary" onClick={() => (included ? leaveOut(art) : answerNewArts([art], 'left'))}>
          {included ? w.leaveOut : w.notNow}
        </button>
      </div>
      <p className="small muted">{w.anyTime}</p>
    </section>
  )
}
