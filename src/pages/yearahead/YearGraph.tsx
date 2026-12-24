// The twelve months as a graph (Po, 24 December 2026: a graph is easier than text for someone new to
// this). Three lanes, one point a month; a tap opens that month's card further down. A month without a
// mark has no point, and the line stops beside it: nothing is filled in.
import { YEAR_TONE_WORD, type Tone } from '../../core/tone/index.ts'
import { goTo } from '../../core/ui/goTo.ts'
import { SHORT_MONTHS_EN, SHORT_MONTHS_TH } from '../../i18n/dates.ts'
import { pick, tr, type Lang } from '../../i18n/lang.ts'
import type { YaMonth } from '../../yearahead/types.ts'
import { monthCardId } from './monthCardId.ts'
import { YEARAHEAD_PAGE_WORDS as W } from './words.ts'

const SHORT = { en: SHORT_MONTHS_EN, th: SHORT_MONTHS_TH }

/** The lanes from the top. */
const LANES = ['good', 'mixed', 'hard'] as const
/** The height of the drawing and the middle of each lane, in rem, as in yearahead.css. */
const HIGH = 10.5
const MIDDLE = { good: 1.625, mixed: 5.25, hard: 8.875 }

export interface GraphMonth {
  month: YaMonth
  tone: Tone
  /** The mark in a word. */
  word: string
}

/** The line in pieces: it stops where a month has no mark. */
function lines(months: readonly GraphMonth[]): string[] {
  const out: string[][] = [[]]
  months.forEach(({ tone }, i) => {
    if (tone === 'neutral') out.push([])
    else out[out.length - 1].push(`${i + 0.5},${MIDDLE[tone]}`)
  })
  return out.filter((l) => l.length > 1).map((l) => l.join(' '))
}

function openMonth(m: YaMonth) {
  const id = monthCardId(m)
  const card = document.getElementById(id)
  if (card instanceof HTMLDetailsElement) card.open = true
  goTo(id)
}

export function YearGraph({ months, lang }: { months: readonly GraphMonth[]; lang: Lang }) {
  const w = pick(W, lang)
  return (
    <div className="ya-graph" role="group" aria-label={w.graphLabel}>
      <div className="ya-lanes" aria-hidden="true" data-no-ask>
        {LANES.map((t) => (
          <div key={t} className={`ya-lane ${t}`}>
            <span>{tr(YEAR_TONE_WORD[t], lang)}</span>
          </div>
        ))}
      </div>
      <div className="ya-plot">
        <svg viewBox={`0 0 ${months.length} ${HIGH}`} preserveAspectRatio="none" aria-hidden="true">
          {lines(months).map((points) => (
            <polyline key={points} points={points} />
          ))}
        </svg>
        {months.map(({ month: m, tone, word }) => (
          <button key={m.label} type="button" className="ya-col" aria-label={`${m.label}: ${word}`} title={`${m.label}: ${word}`} data-ask-as="line" data-ask-say={`${m.label}: ${word}`} onClick={() => openMonth(m)}>
            {tone !== 'neutral' && <span className={`ya-point ${tone}`} />}
            <span className="ya-col-name">{SHORT[lang][m.month - 1]}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
