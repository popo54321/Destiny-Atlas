// Several numbers or plates side by side, best first (ROADMAP J27).
import { useState } from 'react'
import { useWords } from '../../core/text/t.ts'
import { compare, COMPARE_MAX, compareLines, totalVerdict, type Compared, type CompareKind, type DayPlanet } from '../../sections/names/check.ts'
import { Grade } from '../../shared/numbers/NumberChecker.tsx'
import { NUMBER_WORDS } from '../../shared/numbers/words.ts'
import { setNumberList, useNumberList } from '../../people/numberLists.ts'
import { NAMES_WORDS } from './words.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import type { Person } from '../../people/people.ts'

export function CompareList({ kind, personId, birth, people, current, onOpen }: { people?: readonly Person[]; kind: CompareKind; personId: string; birth: DayPlanet | null; current: string; onOpen: (text: string) => void }) {
  const w = useWords(NAMES_WORDS)
  const n = useWords(NUMBER_WORDS)
  const text = useNumberList(personId, kind)
  const [open, setOpen] = useState(!!text)
  const { rows, unread } = compare(kind, text, birth)
  const lines = compareLines(text)
  const now = current.trim()
  const canAdd = !!now && !lines.includes(now) && lines.length < COMPARE_MAX && compare(kind, now, birth).rows.length > 0
  const save = (t: string) => setNumberList(personId, kind, t)

  const totalWord = (total: number) => {
    const v = totalVerdict(total)
    return w.rowTotal(total, v ? n.verdict[v] : null)
  }
  const reason = (r: Compared): string => {
    if (r.kind === 'phone') {
      const k = r.read.kalakini
      return [w.rowPairs(r.read.counts.good), totalWord(r.read.total), k?.where === 'last' && w.rowDigitLast(k.digit), k?.where === 'middle' && w.rowDigitMiddle(k.digit), k?.where === 'prefix' && w.rowDigitPrefix(k.digit)].filter(Boolean).join(' · ')
    }
    if (r.kind === 'plate') {
      const k = r.read.kalakini
      return [totalWord(r.read.tail ? r.read.digitTotal : r.read.total), k?.where && w.rowDigit(k.digit), r.read.badLetters.length && w.rowLetters(r.read.badLetters.join(' ')), r.read.carPairs.length && w.rowCarPair(r.read.carPairs[0].pair)].filter(Boolean).join(' · ')
    }
    return `${w.rowHouse(r.read.digit)} · ${n.house[r.read.digit].title}`
  }

  return (
    <details className="names-compare-box card" data-ask data-ask-in={birth ? w.bornOn(n.day[birth]) : undefined} open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>{w.compareTitle[kind]}</summary>
      <div className="names-compare">
        <p data-no-ask>{w.compareIntro(COMPARE_MAX)}</p>
        {canAdd && (
          <p>
            <button type="button" className="btn secondary" onClick={() => save([...lines, now].join('\n'))}>
              {w.compareAdd(now)}
            </button>
          </p>
        )}
        <label className="names-field" data-no-ask>
          <span className="small muted">{w.compareLabel}</span>
          <textarea lang={kind === 'phone' || kind === 'house' ? undefined : 'th'} rows={4} value={text} placeholder={w.comparePlaceholder[kind]} onChange={(e) => save(e.target.value)} />
        </label>
        {rows.length > 0 && (
          <ol className="names-ranked" aria-label={w.compareResult}>
            {rows.map((r, i) => (
              <li key={r.text}>
                <button type="button" data-ask-keep onClick={() => onOpen(r.text)}>
                  <b>
                    {i + 1}. {r.text}
                  </b>
                  <Grade v={r.read.grade} />
                  <span className="small">{reason(r)}</span>
                </button>
              </li>
            ))}
          </ol>
        )}
        {rows.length > 0 && <p className="small muted" data-no-ask>{w.compareTap}</p>}
        {unread.length > 0 && <p className="small muted">{w.compareUnread(unread.join(', '))}</p>}
        <p className="small muted" data-no-ask>{w.compareKept}</p>
        {rows.length > 0 && <AskAi title={w.compareTitle[kind]} people={birth ? people : []} />}
      </div>
    </details>
  )
}
