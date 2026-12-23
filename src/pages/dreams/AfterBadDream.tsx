// "After a bad dream" (ROADMAP J32): a calm start, what people do in each tradition, and where to
// get help when nightmares keep coming. The customs are in src/sections/dreams/after.ts.
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import { BAD_DREAM_CUSTOMS, HSE, SANOOK_FIVE } from '../../sections/dreams/after.ts'
import type { BadDreamCustom } from '../../sections/dreams/types.ts'
import { cultureName } from '../../shared/lens/lensLabel.ts'
import { Lines, Part, ShelfDetail, Sources } from '../shelf/Shelf.tsx'
import { BOOK_ORDER, flagged, sortBooks } from './books.tsx'
import { Calls } from './Care.tsx'
import { DREAMS_WORLD } from '../../sections/world.ts'
import { useWorld } from '../../shared/lens/useWorld.ts'
import { DREAMS_WORDS } from './words.ts'

function Custom({ c }: { c: BadDreamCustom }) {
  const [lang] = useLang()
  return (
    <details className="dream-custom card">
      <summary>
        <strong>{flagged(c.tradition, pick(c.names, lang))}</strong>
        <span className="small muted">{cultureName(c.tradition, lang)}</span>
      </summary>
      <ol>
        {c.how.map((h) => (
          <li key={h.en}>{pick(h, lang)}</li>
        ))}
      </ol>
      {c.quote && (
        <blockquote>
          <p lang={c.quote.lang}>{c.quote.text}</p>
          <p className="small">{pick(c.quote.means, lang)}</p>
        </blockquote>
      )}
      <p>{pick(c.why, lang)}</p>
      <p className="small">
        <a className="source-link" href={c.source.url} target="_blank" rel="noreferrer">{c.source.title}</a>
        {c.source.by && <span className="source-by">{c.source.by}</span>}
      </p>
    </details>
  )
}

export function AfterBadDream({ back, onBack, onDiary }: { back?: string; onBack: () => void; onDiary: () => void }) {
  const [lang] = useLang()
  const w = useWords(DREAMS_WORDS).after
  const { customs: world } = useWorld(DREAMS_WORLD)
  const customs = [...BOOK_ORDER.flatMap((b) => BAD_DREAM_CUSTOMS.filter((c) => c.tradition === b)), ...world]
  return (
    <ShelfDetail stacked title={`🌤️ ${w.title}`} back={back} onBack={onBack}>
      <Part title={w.firstTitle}>
        <p>{w.first}</p>
        <Lines items={w.steps} />
        <button type="button" className="btn secondary dream-tall" onClick={onDiary}>📔 {w.write}</button>
      </Part>
      <h3 className="dream-heading">{w.customsTitle}</h3>
      <p className="small muted dream-note">{w.customsNote}</p>
      {sortBooks(customs.map((c) => ({ id: c.tradition, key: c.id, node: <Custom c={c} /> })), lang)}
      <Part title={w.keepTitle} tone="care">
        <p>{w.keep}</p>
        <Calls />
      </Part>
      <Sources sources={[HSE, SANOOK_FIVE]} />
    </ShelfDetail>
  )
}
