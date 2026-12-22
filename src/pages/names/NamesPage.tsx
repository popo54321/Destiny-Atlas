// Lucky names and numbers (ชื่อมงคล เบอร์มงคล ทะเบียนรถ, ROADMAP J6, J27 and J41): a Thai name
// checked against the ทักษา of the birth day, names found for a birth day and a wish, and phone numbers, car plates, house numbers and bank
// accounts read the common Thai ways. Everything is worked out in the browser (check.ts).
import { AdjustRow } from '../../shared/answer/AdjustRow.tsx'
import { useEffect, useState } from 'react'
import { useWords } from '../../core/text/t.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import { usePerson } from '../../people/usePerson.ts'
import { useNameEntry } from '../../arts/personData.ts'
import type { TabProps } from '../../sections/types.ts'
import { BANK_SOURCES, FIND_SOURCES, HOUSE_SOURCES, NAME_SOURCES, PHONE_SOURCES, PLATE_SOURCES } from '../../sections/names/sources.ts'
import NumberChecker from '../../shared/numbers/NumberChecker.tsx'
import { NUMBER_WORDS } from '../../shared/numbers/words.ts'
import { openGoodDay } from '../house/links.ts'
import { ShelfIntro, Sources } from '../shelf/Shelf.tsx'
import { BIRTH_DAYS, splitTitle, type DayPlanet } from '../../sections/names/check.ts'
import { NO_CHOICE, type FindChoice } from '../../sections/names/finder.ts'
import { CompareList } from './CompareList.tsx'
import { FindName } from './FindName.tsx'
import { FIND_WORDS } from './find.words.ts'
import { clearNamesPart, peekNamesPart, type PartId } from './handoff.ts'
import { NameCheck } from './NameCheck.tsx'
import { NAMES_WORDS } from './words.ts'
import './names.css'

const PARTS: readonly PartId[] = ['name', 'find', 'phone', 'plate', 'house', 'bank']
const SOURCES = { name: NAME_SOURCES, find: FIND_SOURCES, phone: PHONE_SOURCES, plate: PLATE_SOURCES, house: HOUSE_SOURCES, bank: BANK_SOURCES }
/** The Good days purpose for changing each kind. A house or an account number is not something people change on a day. */
const PURPOSE: Partial<Record<PartId, string>> = { name: 'rename', find: 'naming', phone: 'newphone', plate: 'newplate' }

export default function NamesPage({ go }: TabProps) {
  usePageArt(null)
  const w = useWords(NAMES_WORDS)
  const f = useWords(FIND_WORDS)
  const n = useWords(NUMBER_WORDS)
  const who = usePerson()
  const names = useNameEntry(who?.person.id)
  const personDay = (who?.views.thaiPlanet ?? null) as DayPlanet | null
  const [part, setPart] = useState<PartId>(() => peekNamesPart() ?? 'name')
  useEffect(clearNamesPart, [])
  // 'person' follows whoever is chosen in the header; a number is a birth day picked by hand.
  const [pick, setPick] = useState<'person' | DayPlanet | null>(null)
  const choice = pick ?? (personDay ? 'person' : null)
  const birth: DayPlanet | null = choice === 'person' ? personDay : choice
  const day = birth ? n.day[birth] : ''
  const initialName = [names.thai, who?.person.form.name].find((s) => s && /[ก-๙]/.test(s))?.trim() ?? ''
  // What is typed in each part, so switching parts loses nothing. The name follows the person until it is changed.
  const personId = who?.person.id ?? ''
  const [typed, setTyped] = useState<Partial<Record<PartId, string>>>({})
  const [typedName, setTypedName] = useState<{ id: string; text: string } | null>(null)
  // The finder's choices, kept while the person looks at one of its names in the check. The surname starts as the person's own.
  const [find, setFind] = useState<FindChoice & { id: string }>({ ...NO_CHOICE, id: '' })
  const finding: FindChoice = find.id === personId ? find : { ...find, surname: splitTitle(initialName).name.trim().split(/\s+/).slice(1).join(' ') }
  const openName = (text: string) => {
    setPart('name')
    setTypedName({ id: personId, text })
    window.scrollTo({ top: 0 })
  }
  const value = part === 'name' ? (typedName?.id === personId ? typedName.text : initialName) : (typed[part] ?? '')
  const setValue = (text: string) => (part === 'name' ? setTypedName({ id: personId, text }) : setTyped((t) => ({ ...t, [part]: text })))
  return (
    <div className="shelf-page names-page">
      <ShelfIntro pose="greet" cowAlt={w.cowAlt} title={w.title} notice={w.notice}>
        <p>{w.intro}</p>
      </ShelfIntro>
      <div className="shelf-switch" role="group" aria-label={w.title}>
        {PARTS.map((p) => (
          <button key={p} className={`btn${part === p ? '' : ' secondary'}`} aria-pressed={part === p} onClick={() => setPart(p)}>
            {p === 'name' ? w.name : p === 'find' ? f.find : n.kinds[p]}
          </button>
        ))}
      </div>
      {/* The birth day sits behind Adjust (ROADMAP J20); it starts on the person chosen in the header. */}
      <AdjustRow className="shelf-adjust" title={w.birthDay} summary={birth ? `${w.bornOn(day)}${choice === 'person' && who ? ` · ${who.name}` : ''}` : w.pickDayFirst}>
        <label className="names-field">
          <span className="small muted">{w.birthDay}</span>
          <select value={choice ?? ''} onChange={(e) => setPick(e.target.value === 'person' ? 'person' : e.target.value === '' ? null : (Number(e.target.value) as DayPlanet))}>
            {!personDay && <option value="">…</option>}
            {who && personDay && <option value="person">{w.fromPerson(who.name, n.day[personDay])}</option>}
            {BIRTH_DAYS.map((d) => (
              <option key={d} value={d}>
                {n.day[d]}
              </option>
            ))}
          </select>
          <span className="small muted">{w.dayNote}</span>
        </label>
      </AdjustRow>
      {(part === 'name' || part === 'find') && !birth ? (
        <p className="muted">{w.pickDayFirst}</p>
      ) : (
        <>
          {part === 'name' ? (
            <NameCheck birth={birth!} day={day} name={value} onChange={setValue} person={who && { id: personId, name: who.name }} />
          ) : part === 'find' ? (
            <FindName birth={birth!} choice={finding} onChange={(c) => setFind({ ...c, id: personId })} personId={personId} onOpen={openName} />
          ) : (
            <NumberChecker kind={part} value={value} onChange={setValue} birth={birth} />
          )}
          {part !== 'bank' && (
            <CompareList
              key={`${personId} ${part}`}
              kind={part === 'find' ? 'name' : part}
              personId={personId}
              birth={birth}
              current={value}
              onOpen={(text) => {
                if (part === 'find') return openName(text)
                setValue(text)
                window.scrollTo({ top: 0 })
              }}
            />
          )}
          {part === 'name' && (
            <p>
              <button
                type="button"
                className="btn secondary"
                onClick={() => {
                  setPart('find')
                  window.scrollTo({ top: 0 })
                }}
              >
                {f.fromCheck}
              </button>
            </p>
          )}
          {PURPOSE[part] && (
            <p>
              <button type="button" className="btn secondary" onClick={() => openGoodDay(go, PURPOSE[part]!)}>
                📅 {part === 'find' ? f.goodDay : w.goodDay[part as 'name' | 'phone' | 'plate']}
              </button>
            </p>
          )}
          <Sources sources={SOURCES[part]} />
        </>
      )}
    </div>
  )
}
