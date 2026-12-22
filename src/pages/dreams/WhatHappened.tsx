// "What happened in it?" (ROADMAP J32): a few choices inside a dream, each with what the books say
// of just that. The choices are in src/sections/dreams/choices/.
import { useState } from 'react'
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import type { DreamChoice } from '../../sections/dreams/types.ts'
import { Part } from '../shelf/Shelf.tsx'
import { BOOK_ORDER, FLAG, sortBooks } from './books.tsx'
import { OwnLines } from './OwnLines.tsx'
import { DREAMS_WORDS } from './words.ts'

export function WhatHappened({ choices }: { choices: readonly DreamChoice[] }) {
  const [lang] = useLang()
  const w = useWords(DREAMS_WORDS)
  const [id, setId] = useState<string | null>(null)
  const on = choices.find((c) => c.id === id)
  return (
    <Part title={w.happened}>
      <p className="small muted" data-no-ask>{w.happenedHint}</p>
      <div className="dream-choices" role="group" aria-label={w.happened}>
        {choices.map((c) => (
          <button key={c.id} type="button" className={`person-chip${c.id === id ? ' active' : ''}`} aria-pressed={c.id === id} data-ask-keep={c.id === id ? '' : undefined} onClick={() => setId(c.id === id ? null : c.id)}>
            {pick(c.label, lang)}
          </button>
        ))}
      </div>
      <div role="status">
        {on && (
          <div className="dream-answer">
            {sortBooks(
              BOOK_ORDER.flatMap((b) => {
                const r = b === 'jewish' ? undefined : on.says[b]
                return r
                  ? [{
                      id: b,
                      key: b,
                      node: (
                        <div className="dream-says">
                          <h4>{FLAG[b]} {w.short[b]}</h4>
                          <p>{pick(r.says, lang)}</p>
                          {r.lines && <OwnLines lines={r.lines} />}
                        </div>
                      ),
                    }]
                  : []
              }),
              lang,
            )}
          </div>
        )}
      </div>
    </Part>
  )
}
