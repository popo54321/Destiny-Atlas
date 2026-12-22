import { useWords } from '../../core/text/t.ts'
import { DREAMS_WORDS } from './words.ts'

/** The Duke of Zhou's own lines, folded away. */
export function OwnLines({ lines }: { lines: readonly string[] }) {
  const w = useWords(DREAMS_WORDS)
  return (
    <details className="dream-lines">
      <summary className="small">{w.originalLines}</summary>
      <ul lang="zh-Hant">
        {lines.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
    </details>
  )
}
