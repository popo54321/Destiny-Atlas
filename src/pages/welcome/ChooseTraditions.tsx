// The second step for someone new: which traditions to see (Po, 25 December 2026). One flat list of them
// all; single arts, customs and combining wait in "What to see". Nothing is saved until the button.
import { useEffect, useRef, useState } from 'react'
import type { CultureId } from '../../arts/ids.ts'
import { focusOn } from '../../core/ui/goTo.ts'
import { useWords } from '../../core/text/t.ts'
import { useLang } from '../../i18n/lang.ts'
import NewApkCard from '../../install/NewApkCard.tsx'
import { EVERYTHING, lensCultures, pickedLens, setLens } from '../../shared/lens/lens.ts'
import { cultureName } from '../../shared/lens/lensLabel.ts'
import { Row } from '../../shared/lens/LensPanel.tsx'
import { LENS_WORDS } from '../../shared/lens/words.ts'
import { groupInfo } from '../../systems/groups.ts'
import { WELCOME_WORDS } from './words.ts'

export function ChooseTraditions({ onBack, onDone }: { onBack: () => void; onDone: () => void }) {
  const [lang] = useLang()
  const w = useWords(WELCOME_WORDS)
  const lw = useWords(LENS_WORDS)
  // Thai readers find Thai first and ticked, as the app used to start them there.
  const [picked, setPicked] = useState<'everything' | readonly CultureId[]>(lang === 'th' ? ['thai'] : [])
  const [sent, setSent] = useState(false)
  const all = lensCultures(EVERYTHING)
  const cultures = lang === 'th' ? ['thai' as const, ...all.filter((c) => c !== 'thai')] : all
  const ticked = picked === 'everything' ? [] : picked
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    window.scrollTo({ top: 0 })
    if (heading.current) focusOn(heading.current)
  }, [])
  return (
    <div className="welcome">
      <NewApkCard />
      <button type="button" className="link welcome-back" onClick={onBack}>
        <span aria-hidden="true">‹ </span>
        {w.back}
      </button>
      <form
        className="card"
        onSubmit={(e) => {
          e.preventDefault()
          setSent(true)
          if (!picked.length) return
          setLens(picked === 'everything' ? EVERYTHING : pickedLens(picked))
          onDone()
        }}
      >
        <h1 ref={heading}>{w.which}</h1>
        <p>{w.whichHow}</p>
        <ul className="welcome-traditions">
          <li>
            <Row on={picked === 'everything'} onTap={() => setPicked(picked === 'everything' ? [] : 'everything')} label={lw.everything} note={w.everythingNote} />
          </li>
          {cultures.map((c) => (
            <li key={c}>
              <Row
                on={ticked.includes(c)}
                onTap={() => setPicked(ticked.includes(c) ? ticked.filter((x) => x !== c) : [...ticked, c])}
                label={cultureName(c, lang)}
                native={groupInfo(c).native}
                note={lw.cultureTells[c]}
                culture={c}
              />
            </li>
          ))}
        </ul>
        <div className="welcome-go">
          <p role="alert" className="small">{sent && !picked.length ? w.tickOne : ''}</p>
          <button type="submit" className="btn">{w.see}</button>
        </div>
      </form>
    </div>
  )
}
