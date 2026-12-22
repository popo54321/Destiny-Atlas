// The words of a chant in large Thai letters, one line to a breath, with the sound in English
// letters under each line for people who can't read Thai; and the buttons that set the size.
import type { CSSProperties } from 'react'
import { useWords } from '../../core/text/t.ts'
import { useLang } from '../../i18n/lang.ts'
import type { ChantPart } from '../../sections/chants/types.ts'
import { chantSound } from '../../sections/chants/sound.ts'
import { CHANT_SIZES, SIZE_REM, setChantSize, useChantSize } from './chantSize.ts'
import { CHANT_WORDS } from './words.ts'
import './chants.css'

export function ChantText({ text, sound, original }: { text: string; sound?: string; original?: ChantPart['original'] }) {
  const [lang] = useLang()
  const size = useChantSize()
  const sounds = lang === 'en' ? (sound ?? chantSound(text)).split('\n') : []
  return (
    <div className="chant" style={{ '--chant-size': `${SIZE_REM[size]}rem` } as CSSProperties}>
      {text.split('\n').map((line, i) => (
        <div key={i} className="chant-line">
          {/* Each word is kept whole, so a line breaks at the spaces where the breath goes. */}
          <p lang="th" className="chant-thai">
            {line.split(' ').map((word, j) => (
              <span key={j}>
                {j > 0 && ' '}
                <span className="chant-word">{word}</span>
              </span>
            ))}
          </p>
          {sounds[i] && <p className="chant-sound">{sounds[i]}</p>}
        </div>
      ))}
      {original && (
        <p lang={original.lang} className="chant-original">
          {original.text}
        </p>
      )}
    </div>
  )
}

/** The four sizes, each written in its own size. */
export function ChantSizeButtons() {
  const w = useWords(CHANT_WORDS)
  const size = useChantSize()
  return (
    <div className="chant-sizes" role="group" data-no-ask aria-label={w.size}>
      <span className="small muted">{w.size}</span>
      <div>
        {CHANT_SIZES.map((s) => (
          <button key={s} type="button" className={`person-chip${s === size ? ' active' : ''}`} aria-pressed={s === size} onClick={() => setChantSize(s)}>
            {w.sizes[s]}
          </button>
        ))}
      </div>
    </div>
  )
}
