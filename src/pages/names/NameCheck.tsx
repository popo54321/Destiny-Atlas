// The name part of Lucky names and numbers: the letters by ทักษา, then the three numbers of a name.
import { useState } from 'react'
import { useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import { setNameEntry, useNameEntry } from '../../arts/personData.ts'
import { goodTotals, lettersByPlace, placeFeel, readName, type DayPlanet, type NameRead, type PartTotal, type Place } from '../../sections/names/check.ts'
import { Meaning, NumPart as Part, VerdictCard } from '../../shared/numbers/NumberChecker.tsx'
import { NUMBER_WORDS } from '../../shared/numbers/words.ts'
import { glyph, glyphs } from './glyphs.ts'
import { NAMES_WORDS } from './words.ts'

/** The Thai term after the everyday name, in English only (in Thai it is the name itself). */
function Term({ th }: { th: string }) {
  const [lang] = useLang()
  return lang === 'en' ? (
    <span className="names-term small" lang="th">
      {th}
    </span>
  ) : null
}

/** The letters of a place as people read them: the vowels in words, since there are so many. */
const useLetters = (birth: DayPlanet) => {
  const w = useWords(NAMES_WORDS)
  const rows = lettersByPlace(birth)
  return (place: Place) => {
    const row = rows.find((r) => r.place === place)!
    return row.planet === 1 ? w.vowels : glyphs(row.letters)
  }
}

/** The weak part of a name and one thing to do about it. */
function Change({ r, birth }: { r: NameRead; birth: DayPlanet }) {
  const w = useWords(NAMES_WORDS)
  const n = useWords(NUMBER_WORDS)
  const letters = useLetters(birth)
  const near = (total: number) => goodTotals(10, 100, null).sort((a, b) => Math.abs(a - total) - Math.abs(b - total) || a - b).slice(0, 2).sort((a, b) => a - b).join(w.or)
  const lines = r.badGiven.length
    ? [w.fixLetters(glyphs(r.badGiven)), w.fixNickname(letters('ศรี'), letters('เดช'))]
    : r.bad.length
      ? [w.fixSurname(glyphs(r.bad))]
      : r.soft
        ? [w.fixSoft]
        : n.total[r.given.total]?.v === 'bad'
          ? [w.fixTotal(r.given.text, r.given.total), w.fixTotalDo(near(r.given.total))]
          : r.surname && n.total[r.number!.total]?.v === 'bad'
            ? [w.fixWhole(r.number!.total), w.fixTotalDo(near(r.number!.total))]
            : n.feel[r.feel.digit].v === 'bad'
              ? [w.fixFeel(r.feel.digit)]
              : [n.changeNothing]
  return (
    <>
      {lines.map((l) => (
        <p key={l}>{l}</p>
      ))}
    </>
  )
}

export function NameCheck({ birth, day, name, onChange, person }: { birth: DayPlanet; day: string; name: string; onChange: (v: string) => void; person: { id: string; name: string } | null }) {
  const w = useWords(NAMES_WORDS)
  const n = useWords(NUMBER_WORDS)
  const entry = useNameEntry(person?.id)
  const [savedNow, setSavedNow] = useState('')
  const letters = useLetters(birth)
  const r = readName(name, birth)
  const rows = lettersByPlace(birth)
  const placeName = (p: Place) => w.place[p].name
  const typed = name.trim()
  const total = (label: string, t: PartTotal) => (
    <li>
      <b>{w.partTotal(label, t.text, t.total)}</b>
      <Meaning m={n.total[t.total]} />
    </li>
  )
  return (
    <>
      <label className="names-field">
        <span className="small muted">{w.thaiName}</span>
        <input lang="th" autoComplete="off" value={name} placeholder={w.namePlaceholder} onChange={(e) => onChange(e.target.value)} />
      </label>
      {!r ? (
        <p className="muted">{w.typeAName}</p>
      ) : (
        <>
          {r.title && <p className="small muted">{w.titleLeftOut(r.title)}</p>}
          <VerdictCard v={r.grade} text={r.bad.length ? w.hasBad(glyphs(r.bad), r.bad.length, day) : w.noBad(day)}>
            <Change r={r} birth={birth} />
          </VerdictCard>
          {person && typed && (
            <div className="names-save">
              {entry.thai?.trim() === typed ? (
                <span role="status">{savedNow === typed ? w.saved(person.name) : w.alreadySaved(person.name)}</span>
              ) : (
                <button
                  type="button"
                  className="btn secondary"
                  onClick={() => {
                    setNameEntry(person.id, { ...entry, thai: typed })
                    setSavedNow(typed)
                  }}
                >
                  {w.saveTo(person.name)}
                </button>
              )}
              <span className="small muted">{w.saveNote}</span>
            </div>
          )}
          <Part title={w.eachLetter}>
            <ul className="names-letters">
              {r.letters.map((l, i) => (
                <li key={i} className={`names-letter ${placeFeel(l.place)}`}>
                  <b lang="th">{glyph(l.ch)}</b>
                  <span className="small">{placeName(l.place)}</span>
                  <Term th={l.place} />
                </li>
              ))}
            </ul>
          </Part>
          {r.first && (
            <Part title={w.firstTitle}>
              <p>
                {placeFeel(r.first.place) === 'best'
                  ? w.firstGood(r.first.ch, placeName(r.first.place))
                  : placeFeel(r.first.place) === 'bad'
                    ? w.firstBad(r.first.ch)
                    : w.firstFine(r.first.ch, placeName(r.first.place))}
              </p>
              <p>{w.firstRule(letters('เดช'), letters('ศรี'))}</p>
              <p className="small muted">{w.firstMethod}</p>
            </Part>
          )}
          <Part title={w.nameNumber}>
            <p>{w.nameNumberIs}</p>
            <ul className="names-totals">
              {total(w.parts3.given, r.given)}
              {r.surname && total(w.parts3.surname, r.surname)}
              {r.surname && total(w.parts3.both, { text: `${r.given.text} ${r.surname.text}`, total: r.number!.total })}
            </ul>
            {r.number!.skipped.length > 0 && <p className="small muted">{w.skipped(r.number!.skipped.join(' '))}</p>}
            <p className="small muted">{w.nameNumberMethod}</p>
          </Part>
          {r.feel.sum > 0 && (
            <Part title={w.feelTitle}>
              <p>{w.feelIs(r.given.text, r.feel.sum, r.feel.digit)}</p>
              <Meaning m={n.feel[r.feel.digit]} />
              {r.feel.allVowels && <p>{w.feelOther(r.feel.allVowels, n.verdict[n.feel[r.feel.allVowels].v])}</p>}
              <p className="small muted">{w.feelMethod}</p>
            </Part>
          )}
        </>
      )}
      <Part title={w.yourLetters(day)}>
        <p className="small muted">{w.yourLettersNote}</p>
        <table className="names-table">
          <tbody>
            {rows.map((row) => (
              <tr key={row.place} className={placeFeel(row.place)}>
                <th scope="row">
                  {placeFeel(row.place) === 'best' && '★ '}
                  {w.place[row.place].name}
                  <Term th={row.place} />
                  <span className="small muted names-means">{w.place[row.place].means}</span>
                </th>
                <td lang="th">{letters(row.place)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {birth === 1 && <p className="small muted">{w.oNote}</p>}
        {birth === 2 && <p className="small muted">{w.softNote}</p>}
      </Part>
      <details className="names-how card">
        <summary>{w.howName}</summary>
        {w.howNameText.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </details>
    </>
  )
}
