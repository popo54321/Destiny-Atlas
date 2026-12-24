// Life at a glance: love, money, work, health and family as bars, at the top of Readings (Po,
// 24 December 2026: a graph is easier than text for someone new to this). A tap on a row opens
// "By subject" there, where the reasons are. Only marks the arts give: a part without one has no bar.
import { useMemo, useState } from 'react'
import { useNameEntry } from '../../arts/personData.ts'
import type { ArtId } from '../../arts/ids.ts'
import { ART_BASE } from '../../arts/base.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { AGREE_WORDS } from '../../core/agree/index.ts'
import { andList } from '../../core/text/index.ts'
import { pick, useLang, type Lang } from '../../i18n/lang.ts'
import { thaiList } from '../../i18n/thai.ts'
import { Chips } from '../../shared/answer/Chips.tsx'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { useLens } from '../../shared/lens/lens.ts'
import { useTradition } from '../../shared/tradition.ts'
import { useInSteps } from '../../shared/useInSteps.ts'
import { artsWithBars, glanceInSteps, LEAST, rowsOfArt, rowsTogether, type GlanceMark, type GlanceRow } from '../../systems/glance.ts'
import { SUBJECT_WORDS } from '../../systems/subjectWords.ts'
import type { SubjectId } from '../../systems/subjects.types.ts'
import { systemText } from '../../systems/systems.ts'
import { READINGS_PAGE_WORDS as W } from './words.ts'
import './glance.css'

const ICON: Record<SubjectId, string> = { love: '❤️', money: '💰', work: '💼', health: '🌿', family: '🏠' }
/** How many of the three parts of a bar are filled. */
const FILLED: Record<GlanceMark, number> = { easy: 3, mixed: 2, split: 2, care: 1 }
const SAID: readonly GlanceMark[] = ['easy', 'mixed', 'care', 'split']

interface Props {
  chart: ChartResult
  arts: readonly ArtId[]
  name?: string
  personId: string
  onSubject: (id: SubjectId) => void
}

/** "Love and money come most easily. Family needs more care and patience." */
function inShort(rows: readonly GlanceRow[], lang: Lang): string {
  const w = pick(W, lang).glance.short
  const names = pick(SUBJECT_WORDS, lang).name
  return SAID.flatMap((mark) => {
    const list = rows.filter((r) => r.mark === mark).map((r) => names[r.subject])
    if (!list.length) return []
    if (lang === 'th') return [w[mark](thaiList(list), list.length === 1)]
    const [first, ...rest] = list
    return [w[mark](andList([first, ...rest.map((x) => x.toLowerCase())]), !rest.length)]
  }).join(' ')
}

export function LifeGlance({ chart, arts: given, name, personId, onSubject }: Props) {
  const [lang] = useLang()
  const w = pick(W, lang).glance
  const s = pick(SUBJECT_WORDS, lang)
  const lens = useLens()
  const [own] = useTradition()
  const [today] = useState(() => new Date())
  const { birth = name, current, thai, y } = useNameEntry(personId)
  const [picked, setPicked] = useState<ArtId | null>(null)
  const key = given.join(',')
  const work = useMemo(() => () => glanceInSteps(chart, key.split(',') as ArtId[], { today, personId, names: { birth, current, thai, y } }, lang), [chart, key, today, personId, birth, current, thai, y, lang])
  const marked = useInSteps(work)
  if (!marked) return null

  const withBars = artsWithBars(marked, given)
  // One answer when the arts are combined, as in the readings by subject; otherwise an art at a time.
  const together = lens.combined && given.length > 1
  const art = picked && withBars.includes(picked) ? picked : (withBars.find((a) => ART_BASE[a].tradition === own) ?? withBars[0])
  const rows = together ? rowsTogether(marked, own) : art ? rowsOfArt(marked, art) : []
  if (rows.length < LEAST) return null
  const wordOf = (m: GlanceMark) => (m === 'split' ? pick(AGREE_WORDS, lang).verdict.split : s.ease[m])

  return (
    <section className="card life-glance" data-ask>
      <h3>{w.title}</h3>
      {!together && withBars.length > 1 && (
        <div className="adjust-options glance-arts" role="group" aria-label={w.pick}>
          <Chips options={withBars.map((id) => ({ id, label: systemText(id, lang).name }))} value={art} onChange={setPicked} />
        </div>
      )}
      <p className="small muted glance-who">
        <b>{together ? w.together : systemText(art, lang).name}</b> · {w.tap}
      </p>
      <ul className="glance-rows">
        {rows.map(({ subject, mark }) => (
          <li key={subject}>
            <button type="button" className={`glance-row ${mark}`} data-ask-as="line" data-ask-say={`${s.name[subject]}: ${wordOf(mark)}`} onClick={() => onSubject(subject)}>
              <span aria-hidden="true">{ICON[subject]}</span>
              <span className="glance-name">{s.name[subject]}</span>
              <span className="glance-bar" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <i key={i} className={i < FILLED[mark] ? 'on' : undefined} />
                ))}
              </span>
              <span className="glance-word">{wordOf(mark)}</span>
            </button>
          </li>
        ))}
      </ul>
      <p>
        <b>{w.inShort}</b> {inShort(rows, lang)}
      </p>
      <AskAi title={w.title} />
    </section>
  )
}
