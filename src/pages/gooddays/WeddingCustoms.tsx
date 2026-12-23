import type { ArtId } from '../../arts/types.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import ChineseWedding, { type Bride } from '../../calendar/ChineseWedding.tsx'
import { PAIR_WORDS } from './pairWords.ts'

const ORDER = ['thai', 'bazi', 'ninestar', 'vedic', 'javabali'] as const

/**
 * What families often keep beyond the day itself, for the arts being read (ROADMAP J38).
 * Sources opened: pro360.com.tw/guide/2025_best_wedding_dates (Chinese), zexy.net/article/app000101029
 * (Japanese), dekhopanchang.com/en/learn/vivah-muhurta (Hindu); the Thai rules and their source are in
 * src/arts/thai/goodDays.ts. `north` adds what northern calendars advise, for people who chose the north
 * (ROADMAP J57; docs/world-2026/arts/lanna/sources.md section 3). With Bazi, the bride's months and the
 * parents' animals follow (J82).
 */
export default function WeddingCustoms({ arts, north = false, brides, from, days, lang }: { arts: readonly ArtId[]; north?: boolean; brides: Bride[]; from: string; days: string[]; lang: Lang }) {
  const p = pick(PAIR_WORDS, lang)
  const lines = ORDER.filter((a) => arts.includes(a))
  if (!lines.length) return null
  return (
    <details className="small gd-customs">
      <summary>{p.customs}</summary>
      <ul>
        {lines.map((a) => (
          <li key={a}>
            {p.customsLines[a]}
            {a === 'thai' && north && ` ${p.customsNorth}`}
          </li>
        ))}
      </ul>
      {arts.includes('bazi') && <ChineseWedding brides={brides} from={from} days={days} lang={lang} />}
    </details>
  )
}
