import type { ArtId } from '../../arts/types.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import { PAIR_WORDS } from './pairWords.ts'

const ORDER = ['thai', 'bazi', 'ninestar', 'vedic'] as const

/**
 * What families often keep beyond the day itself, for the arts being read (ROADMAP J38).
 * Sources opened: pro360.com.tw/guide/2025_best_wedding_dates (Chinese), zexy.net/article/app000101029
 * (Japanese), dekhopanchang.com/en/learn/vivah-muhurta (Hindu); the Thai rules and their source are in
 * src/arts/thai/goodDays.ts.
 */
export default function WeddingCustoms({ arts, lang }: { arts: readonly ArtId[]; lang: Lang }) {
  const p = pick(PAIR_WORDS, lang)
  const lines = ORDER.filter((a) => arts.includes(a))
  if (!lines.length) return null
  return (
    <details className="small gd-customs">
      <summary>{p.customs}</summary>
      <ul>
        {lines.map((a) => (
          <li key={a}>{p.customsLines[a]}</li>
        ))}
      </ul>
    </details>
  )
}
