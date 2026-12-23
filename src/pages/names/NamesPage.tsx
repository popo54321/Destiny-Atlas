// Lucky numbers (เบอร์มงคล ทะเบียนรถ บ้านเลขที่, ROADMAP J6 and J27): phone numbers, car plates,
// house numbers and bank accounts read the common Thai ways, with the bad-luck digit of the birth
// day. Everything is worked out in the browser (check.ts). Checking and finding names was taken out
// on 22 December 2026 (Po: names are too subjective and personal).
import { personLabel } from '../../people/people.ts'
import { AdjustRow } from '../../shared/answer/AdjustRow.tsx'
import { useEffect, useState } from 'react'
import { useWords } from '../../core/text/t.ts'
import { useLang } from '../../i18n/lang.ts'
import { ThaiWay } from '../../shared/lens/LensNote.tsx'
import { usePageArt } from '../../systems/pageTheme.ts'
import { usePerson } from '../../people/usePerson.ts'
import type { TabProps } from '../../sections/types.ts'
import { BANK_SOURCES, HOUSE_SOURCES, PHONE_SOURCES, PLATE_SOURCES } from '../../sections/names/sources.ts'
import NumberChecker from '../../shared/numbers/NumberChecker.tsx'
import { NUMBER_WORDS } from '../../shared/numbers/words.ts'
import { openGoodDay } from '../house/links.ts'
import { ShelfIntro, Sources } from '../shelf/Shelf.tsx'
import { BIRTH_DAYS, type DayPlanet } from '../../sections/names/check.ts'
import { CompareList } from './CompareList.tsx'
import { Elsewhere } from './Elsewhere.tsx'
import { clearNamesPart, peekNamesPart, type PartId } from './handoff.ts'
import { NAMES_WORDS } from './words.ts'
import './names.css'

const PARTS: readonly PartId[] = ['phone', 'plate', 'house', 'bank']
const SOURCES = { phone: PHONE_SOURCES, plate: PLATE_SOURCES, house: HOUSE_SOURCES, bank: BANK_SOURCES }
/** The Good days purpose for changing each kind. A house or an account number is not something people change on a day. */
const PURPOSE: Partial<Record<PartId, string>> = { phone: 'newphone', plate: 'newplate' }

export default function NamesPage({ go }: TabProps) {
  usePageArt(null)
  const w = useWords(NAMES_WORDS)
  const [lang] = useLang()
  const n = useWords(NUMBER_WORDS)
  const who = usePerson()
  const personDay = (who?.views.thaiPlanet ?? null) as DayPlanet | null
  const [part, setPart] = useState<PartId>(() => peekNamesPart() ?? 'phone')
  useEffect(clearNamesPart, [])
  // 'person' follows whoever is chosen in the header; a number is a birth day picked by hand.
  const [pick, setPick] = useState<'person' | DayPlanet | null>(null)
  const choice = pick ?? (personDay ? 'person' : null)
  const birth: DayPlanet | null = choice === 'person' ? personDay : choice
  // A day picked by hand is not the person's own, so their birth date stays out of "Ask AI".
  const people = choice === 'person' ? undefined : []
  const day = birth ? n.day[birth] : ''
  const personId = who?.person.id ?? ''
  // What is typed in each part, so switching parts loses nothing.
  const [typed, setTyped] = useState<Partial<Record<PartId, string>>>({})
  const value = typed[part] ?? ''
  const setValue = (text: string) => setTyped((t) => ({ ...t, [part]: text }))
  return (
    <div className="shelf-page names-page">
      <ShelfIntro pose="number" cowAlt={w.cowAlt} title={w.title} notice={w.notice}>
        <p>{w.intro}</p>
        <ThaiWay text={w.thaiResult} />
      </ShelfIntro>
      <div className="btn-row shelf-switch" role="group" aria-label={w.title}>
        {PARTS.map((p) => (
          <button key={p} className={`btn${part === p ? '' : ' secondary'}`} aria-pressed={part === p} onClick={() => setPart(p)}>
            {n.kinds[p]}
          </button>
        ))}
      </div>
      {/* The birth day sits behind Adjust (ROADMAP J20); it starts on the person chosen in the header. */}
      <AdjustRow className="shelf-adjust" title={w.birthDay} summary={birth ? `${w.bornOn(day)}${choice === 'person' && who ? ` · ${personLabel(who.person, who.index, lang)}` : ''}` : w.pickDay}>
        <label className="names-field">
          <span className="small muted">{w.birthDay}</span>
          <select value={choice ?? ''} onChange={(e) => setPick(e.target.value === 'person' ? 'person' : e.target.value === '' ? null : (Number(e.target.value) as DayPlanet))}>
            {!personDay && <option value="">…</option>}
            {who && personDay && <option value="person">{w.fromPerson(personLabel(who.person, who.index, lang), n.day[personDay])}</option>}
            {BIRTH_DAYS.map((d) => (
              <option key={d} value={d}>
                {n.day[d]}
              </option>
            ))}
          </select>
          <span className="small muted">{w.dayNote}</span>
        </label>
      </AdjustRow>
      <NumberChecker kind={part} value={value} onChange={setValue} birth={birth} people={people} />
      {part !== 'bank' && (
        <CompareList
          key={`${personId} ${part}`}
          kind={part}
          personId={personId}
          birth={birth}
          people={people}
          current={value}
          onOpen={(text) => {
            setValue(text)
            window.scrollTo({ top: 0 })
          }}
        />
      )}
      {PURPOSE[part] && (
        <p>
          <button type="button" className="btn secondary" onClick={() => openGoodDay(go, PURPOSE[part]!)}>
            📅 {w.goodDay[part as 'phone' | 'plate']}
          </button>
        </p>
      )}
      <Elsewhere part={part} typed={value} />
      <Sources sources={SOURCES[part]} />
    </div>
  )
}
