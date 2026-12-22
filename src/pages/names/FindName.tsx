// The name finder (ROADMAP J41): names with no bad-luck letter for the birth day, the best fit for
// a wish first, each with its meaning, how it is read and why it fits. Saved names go into the same
// list the name check compares.
import { useState } from 'react'
import { useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import { COMPARE_MAX, compareLines, readName, totalVerdict, type DayPlanet } from '../../sections/names/check.ts'
import { cleanSurname, findNames, lettersLeft, WISHES, withSurname, wordsOf, type FindChoice, type Found, type Length, type NameKind, type Usual, type Wish } from '../../sections/names/finder.ts'
import { Grade } from '../../shared/numbers/NumberChecker.tsx'
import { NUMBER_WORDS } from '../../shared/numbers/words.ts'
import { FIND_WORDS } from './find.words.ts'
import { glyphs } from './glyphs.ts'
import { setNumberList, useNumberList } from './lists.ts'
import { NAMES_WORDS } from './words.ts'

const STEP = 8
const LENGTHS: readonly Length[] = [1, 2, 3, 4]

export function FindName({ birth, choice, onChange, personId, onOpen }: { birth: DayPlanet; choice: FindChoice; onChange: (c: FindChoice) => void; personId: string; onOpen: (name: string) => void }) {
  const [lang] = useLang()
  const w = useWords(NAMES_WORDS)
  const f = useWords(FIND_WORDS)
  const n = useWords(NUMBER_WORDS)
  const [shown, setShown] = useState(STEP)
  const list = compareLines(useNumberList(personId, 'name'))
  const set = (c: Partial<FindChoice>) => {
    onChange({ ...choice, ...c })
    setShown(STEP)
  }
  const letters = lettersLeft(birth, choice)
  // A letter that no longer leads to a name (another birth day, say) counts as any letter.
  const use = letters.includes(choice.letter) ? choice : { ...choice, letter: '' }
  const found = findNames(birth, use)
  const surname = use.kind === 'first' ? cleanSurname(use.surname) : ''
  const surnameBad = surname ? (readName(surname, birth)?.bad ?? []) : []
  const grade = (total: number) => {
    const v = totalVerdict(total)
    return v ? n.verdict[v] : null
  }
  const full = list.length >= COMPARE_MAX

  const card = ({ entry, read, letterFits, meaningFits }: Found) => {
    const line = withSurname(entry.name, use)
    const saved = list.includes(line)
    const words = wordsOf(entry)
    return (
      <li key={entry.name} className="names-found">
        <h3>
          <span lang="th">{entry.name}</span> <Grade v={read.grade} />
        </h3>
        <p className="small muted">{f.read(entry.reading[lang])}</p>
        <p className="names-found-means">{entry.meaning[lang]}</p>
        {words.length > 0 && <p className="small muted">{words.map((x) => f.word(x.word, x[lang])).join(' + ')}</p>}
        <ul className="names-why small">
          <li className={letterFits ? 'fits' : undefined}>{f.firstLetter(read.first!.ch, w.place[read.first!.place].name)}</li>
          {meaningFits && <li className="fits">{f.meaningFits}</li>}
          <li>{f.nameTotal(read.given.total, grade(read.given.total))}</li>
          {read.surname && <li>{f.bothTotal(read.number!.total, grade(read.number!.total))}</li>}
          {read.soft && <li>{f.soft}</li>}
        </ul>
        <div className="names-found-do">
          <button
            type="button"
            className={`btn${saved ? '' : ' secondary'}`}
            aria-pressed={saved}
            aria-label={f.saveLabel(line)}
            disabled={!saved && full}
            onClick={() => setNumberList(personId, 'name', (saved ? list.filter((x) => x !== line) : [...list, line]).join('\n'))}
          >
            {saved ? `✓ ${f.saved}` : f.save}
          </button>
          <button type="button" className="btn secondary" aria-label={f.checkLabel(line)} onClick={() => onOpen(line)}>
            {f.check}
          </button>
        </div>
      </li>
    )
  }

  return (
    <>
      <p>{f.intro}</p>
      <p>
        {f.choice} {f.register}
      </p>
      {choice.baby && <p className="small muted">{f.forBaby}</p>}
      <div className="names-choices">
        <label className="names-field">
          <span className="small muted">{f.wish}</span>
          <select value={choice.wish} onChange={(e) => set({ wish: e.target.value as Wish })}>
            {WISHES.map((x) => (
              <option key={x} value={x}>
                {f.wishes[x]}
              </option>
            ))}
          </select>
        </label>
        <label className="names-field">
          <span className="small muted">{f.usual}</span>
          <select value={choice.usual} onChange={(e) => set({ usual: e.target.value as Usual })}>
            {(['a', 'f', 'm'] as const).map((x) => (
              <option key={x} value={x}>
                {f.usuals[x]}
              </option>
            ))}
          </select>
        </label>
        <label className="names-field">
          <span className="small muted">{f.age}</span>
          <select value={choice.baby ? 'baby' : 'grown'} onChange={(e) => set({ baby: e.target.value === 'baby' })}>
            <option value="baby">{f.ages.baby}</option>
            <option value="grown">{f.ages.grown}</option>
          </select>
        </label>
      </div>
      <p className="small muted">
        {f.usualNote} {choice.baby && choice.kind === 'first' && f.olderNote}
      </p>
      {choice.kind === 'first' && (
        <label className="names-field">
          <span className="small muted">{f.surname}</span>
          <input lang="th" autoComplete="off" value={choice.surname} placeholder={f.surnamePlaceholder} onChange={(e) => set({ surname: e.target.value })} />
        </label>
      )}
      <details className="names-how card">
        <summary>{f.more}</summary>
        <div className="names-choices">
          <label className="names-field">
            <span className="small muted">{f.kind}</span>
            <select value={choice.kind} onChange={(e) => set({ kind: e.target.value as NameKind })}>
              <option value="first">{f.kinds.first}</option>
              <option value="nick">{f.kinds.nick}</option>
            </select>
          </label>
          <label className="names-field">
            <span className="small muted">{f.letter}</span>
            <select value={use.letter} onChange={(e) => set({ letter: e.target.value })}>
              <option value="">{f.anyLetter}</option>
              {letters.map((x) => (
                <option key={x} value={x}>
                  {x}
                </option>
              ))}
            </select>
          </label>
          <label className="names-field">
            <span className="small muted">{f.length}</span>
            <select value={choice.length ?? ''} onChange={(e) => set({ length: e.target.value ? (Number(e.target.value) as Length) : null })}>
              <option value="">{f.anyLength}</option>
              {LENGTHS.map((x) => (
                <option key={x} value={x}>
                  {f.lengths[x]}
                </option>
              ))}
            </select>
          </label>
        </div>
      </details>
      <p role="status" className="names-count">
        {found.length ? f.count(found.length) : f.none}
      </p>
      {found.length > 0 && use.wish !== 'any' && !use.letter && !found.some((x) => x.letterFits) && <p>{f.noLetter}</p>}
      {surnameBad.length > 0 && <p>{f.surnameLetters(glyphs(surnameBad))}</p>}
      {full && <p>{f.full(COMPARE_MAX)}</p>}
      <ul className="names-finds">{found.slice(0, shown).map(card)}</ul>
      {found.length > shown && (
        <p>
          <button type="button" className="btn secondary" onClick={() => setShown(shown + STEP)}>
            {f.showMore}
          </button>
        </p>
      )}
      <p className="small muted">
        {f.savedNote} {f.private}
      </p>
      <p className="small muted">{f.meanings}</p>
    </>
  )
}
