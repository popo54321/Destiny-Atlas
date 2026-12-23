// "Share as a picture" (ROADMAP J40): the button on a page and its panel. Names and birthdays are
// off each time the panel opens, so a picture never carries them by accident.
import { useCallback, useMemo, useRef, useState } from 'react'
import { useWords } from '../../core/text/t.ts'
import { ART_BASE } from '../../arts/base.ts'
import { Cow } from '../../mascot/Cow.tsx'
import { useLens } from '../lens/lens.ts'
import { Sheet } from '../sheet/Sheet.tsx'
import { withPeople, type CardChoices, type CardPerson, type ShareCard } from './card.ts'
import { PictureBox } from './PictureBox.tsx'
import { PICTURE_WORDS } from './words.ts'
import './picture.css'

interface Props {
  card: () => ShareCard
  /** Whose reading it is. Without anyone, there is nothing to turn on. */
  people?: readonly CardPerson[]
  /** The title when names are on, for a card about them ("Aom and Ben"). */
  titled?: (names: string[]) => string
  /** The file's name, without a person in it. */
  name: string
  /** What the button says, where a page has another picture to share or the button should say which it is. */
  label?: string
}

function Panel({ card, people = [], titled, name }: Props) {
  const w = useWords(PICTURE_WORDS)
  const [on, setOn] = useState<CardChoices>({ names: false, birth: false })
  const cow = useRef<HTMLDivElement>(null)
  const { arts } = useLens()
  // The card as it stood when the panel opened; a clock on the page behind must not redraw it.
  const [base] = useState(card)
  const [who] = useState(people)
  const [title] = useState(() => titled)
  const shown = useMemo(() => withPeople(base, who, on, w, title), [base, who, on, w, title])
  const make = useCallback(async () => {
    const { drawCard, imageOf, pngOf } = await import('./draw.ts')
    const svg = cow.current?.querySelector('svg')
    return pngOf(await drawCard(shown, svg ? await imageOf(svg).catch(() => null) : null, w.forFun))
  }, [shown, w])
  const flip = (k: keyof CardChoices) => setOn((x) => ({ ...x, [k]: !x[k] }))
  return (
    <>
      <div ref={cow} hidden>
        {arts.some((a) => ART_BASE[a].mascot !== false) && <Cow />}
      </div>
      {who.length > 0 && (
        <fieldset className="pic-choices">
          <legend>{w.whatIsOn}</legend>
          <label>
            <input type="checkbox" checked={on.names} onChange={() => flip('names')} /> {w.showNames(who.length > 1)}
          </label>
          {who.some((p) => p.born) && (
            <label>
              <input type="checkbox" checked={on.birth} onChange={() => flip('birth')} /> {w.showBirth(who.length > 1)}
            </label>
          )}
          <p className="small muted">{w.noNames}</p>
        </fieldset>
      )}
      <PictureBox make={make} name={`${name}.png`} alt={`${w.alt}: ${shown.title}`} />
    </>
  )
}

export function SharePicture(props: Props) {
  const w = useWords(PICTURE_WORDS)
  const [open, setOpen] = useState(false)
  return (
    <>
      <p className="pic-open">
        <button type="button" className="btn secondary" onClick={() => setOpen(true)}>
          🖼️ {props.label ?? w.open}
        </button>
      </p>
      <Sheet open={open} onClose={() => setOpen(false)} title={w.title} done={w.done}>
        <Panel {...props} />
      </Sheet>
    </>
  )
}
