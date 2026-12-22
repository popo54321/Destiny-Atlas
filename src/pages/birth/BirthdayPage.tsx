// Your birthday (ROADMAP J29): the Buddha image of the weekday of birth, its story, the prayer and
// how many times to say it, the day's colour, and the chedi of the birth year. Works from a birth
// date alone. The data is in src/sections/birth/birthday.ts and chedis.ts.
import { useState } from 'react'
import { BRANCHES, type Branch } from '../../core/ganzhi/index.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import type { TabProps } from '../../sections/types.ts'
import type { Both } from '../../sections/content.types.ts'
import { BIRTH_DAYS, DAY_BUDDHAS, type BirthDay } from '../../sections/birth/birthday.ts'
import { BIRTH_CHEDIS } from '../../sections/birth/chedis.ts'
import { animalOfYear, chineseYearOf, thaiYearOf } from '../../sections/birth/chong.ts'
import { CHEDI_SOURCES, DAY_SOURCES } from '../../sections/birth/sources.ts'
import { AdjustRow } from '../../shared/answer/AdjustRow.tsx'
import { Fold } from '../../shared/answer/Fold.tsx'
import { Part, ShelfIntro, Sources } from '../shelf/Shelf.tsx'
import { AnimalButtons, PlaceButton } from './Buttons.tsx'
import { animalName, longDate, placeById, useBirthPerson, weekdayOf } from './helpers.ts'
import { BIRTH_WORDS } from './words.ts'
import './birth.css'

/** The Namo, said three times before any prayer. */
const NAMO = 'นะโม ตัสสะ ภะคะวะโต อะระหะโต สัมมาสัมพุทธัสสะ'

/** A chant in Thai letters, with its sound in English letters for people who can't read Thai. */
function Chant({ text, sound, big }: { text: string; sound: string; big?: boolean }) {
  const [lang] = useLang()
  const w = useWords(BIRTH_WORDS).day
  return (
    <div className="birth-chant">
      <p lang="th" className={big ? 'birth-chant-big' : undefined}>
        {text}
      </p>
      {lang === 'en' && (
        <p className="birth-sound">
          <span className="small muted">{w.sounds}: </span>
          {sound}
        </p>
      )}
    </div>
  )
}

export default function BirthdayPage({ go }: TabProps) {
  usePageArt(null)
  const [lang] = useLang()
  const words = useWords(BIRTH_WORDS)
  const w = words.day
  const t = (x: Both) => pick(x, lang)
  const person = useBirthPerson()
  const [pickedDay, setPickedDay] = useState<BirthDay | null>(null)
  const [pickedAnimal, setPickedAnimal] = useState<Branch | null>(null)
  const ownDay = (person?.views.thaiPlanet ?? (person ? weekdayOf(person.birth) + 1 : null)) as BirthDay | null
  const day = pickedDay ?? ownDay
  const thaiAnimal = person && animalOfYear(thaiYearOf(person.birth))
  const newYearAnimal = person && animalOfYear(chineseYearOf(person.birth))
  const animal = pickedAnimal ?? thaiAnimal
  const show = (d: BirthDay) => {
    setPickedDay(d)
    window.scrollTo({ top: 0 })
  }

  const intro = (
    <ShelfIntro pose="wai" cowAlt={w.cowAlt} title={w.title} notice={w.notice}>
      <p>{w.intro}</p>
    </ShelfIntro>
  )
  const dayButtons = (
    <div className="birth-choices" role="group" aria-label={w.dayPick}>
      {BIRTH_DAYS.map((d) => (
        <button key={d} type="button" className={`person-chip${pickedDay === d ? ' active' : ''}`} aria-pressed={pickedDay === d} onClick={() => setPickedDay(d)}>
          {t(DAY_BUDDHAS[d].name)}
        </button>
      ))}
    </div>
  )

  if (!day)
    return (
      <div className="shelf-page birth-page">
        {intro}
        <section className="card">
          <h3>{w.pickTitle}</h3>
          <p>{w.pickText}</p>
          {dayButtons}
          <p>
            <button type="button" className="btn secondary" onClick={() => go('people')}>
              {words.addBirth}
            </button>
          </p>
        </section>
      </div>
    )

  const d = DAY_BUDDHAS[day]
  const mineDay = !!person && !pickedDay
  const timeKnown = !!person?.views.timeKnown
  // The Thai day starts at sunrise: a birth before dawn belongs to the day before.
  const beforeDawn = mineDay && timeKnown && (day === 8 ? 4 : day) !== weekdayOf(person!.birth) + 1
  const wednesday = day === 4 || day === 8
  const chedi = animal && BIRTH_CHEDIS[animal]
  const place = chedi && placeById(chedi.place)

  return (
    <div className="shelf-page birth-page">
      {intro}
      <AdjustRow className="shelf-adjust" title={words.adjust} summary={animal ? w.summary(t(d.name), words.animalYear(animalName(animal, lang))) : t(d.name)}>
        {person && (
          <button
            type="button"
            className={`person-chip${pickedDay || pickedAnimal ? '' : ' active'}`}
            aria-pressed={!pickedDay && !pickedAnimal}
            onClick={() => {
              setPickedDay(null)
              setPickedAnimal(null)
            }}
          >
            {words.mine(person.name)}
          </button>
        )}
        <div className="adjust-choices">
          <span className="small muted">{w.dayPick}</span>
          {dayButtons}
        </div>
        <div className="adjust-choices">
          <span className="small muted">{words.animalPick}</span>
          <AnimalButtons value={pickedAnimal} onPick={setPickedAnimal} />
        </div>
      </AdjustRow>

      <section className="card birth-answer" style={{ borderColor: d.colour.hex }}>
        <p className="birth-lead">{w.born(t(d.name))}</p>
        <h3>{t(d.image)}</h3>
        <p className="small muted">{t(d.pang)}</p>
        <p>
          <strong>{w.rounds(d.rounds)}</strong> <span className="small muted">{w.roundsNote}</span>
        </p>
        <p className="birth-colour">
          <span className="birth-swatch" style={{ background: d.colour.hex }} aria-hidden="true" />
          {w.colour}: <strong>{t(d.colour)}</strong>
        </p>
        {beforeDawn && <p className="shelf-notice small">{w.beforeDawn(t(d.name))}</p>}
        {mineDay && !timeKnown && !wednesday && <p className="shelf-notice small">{w.noTime}</p>}
        {wednesday && (
          <p className="shelf-notice small">
            {mineDay && !timeKnown ? w.wednesdayNoTime : w.wednesday}{' '}
            <button type="button" className="btn secondary birth-inline" onClick={() => show(day === 4 ? 8 : 4)}>
              {w.see(t(DAY_BUDDHAS[day === 4 ? 8 : 4].name))}
            </button>
          </p>
        )}
      </section>

      <Part title={w.story}>
        <p>{t(d.story)}</p>
        <p>
          <strong>{w.look}</strong>: {t(d.look)}
        </p>
      </Part>

      <Part title={w.prayerTitle}>
        <h4>{w.first}</h4>
        <Chant text={NAMO} sound={w.namo} />
        <p>
          <strong>{w.means}</strong>: {w.namoMeans}
        </p>
        <h4>{w.short(d.rounds)}</h4>
        <Chant text={d.short.text} sound={d.short.sound} big />
        <p>
          <strong>{w.means}</strong>: {w.shortMeans}
        </p>
        {w.soundKey && <p className="small muted">{w.soundKey}</p>}
        <Fold title={w.full}>
          <p>{w.fullNote(d.rounds)}</p>
          <Chant text={d.full.text} sound={d.full.sound} />
          <p>
            <strong>{w.means}</strong>: {t(d.full.means)}
          </p>
        </Fold>
      </Part>

      {animal && chedi && place ? (
        <Part title={w.chediTitle(words.animalYear(animalName(animal, lang)))}>
          <PlaceButton id={chedi.place} go={go} lead={w.openPlace} />
          <p>{t(place.why)}</p>
          {chedi.nearer && <p>{t(chedi.nearer)}</p>}
          {!pickedAnimal && thaiAnimal !== newYearAnimal && (
            <p className="shelf-notice small">{w.songkran(longDate(person!.birth, lang), animalName(thaiAnimal!, lang), animalName(newYearAnimal!, lang), pick(placeById(BIRTH_CHEDIS[newYearAnimal!].place).names, lang))}</p>
          )}
        </Part>
      ) : (
        <Part title={words.chong.pickTitle}>
          <AnimalButtons value={null} onPick={setPickedAnimal} />
        </Part>
      )}
      <Fold title={w.allChedis}>
        <div className="birth-places">
          {BRANCHES.map((b) => (
            <PlaceButton key={b} id={BIRTH_CHEDIS[b].place} go={go} lead={words.animalYear(animalName(b, lang))} />
          ))}
        </div>
      </Fold>

      <p>
        <button type="button" className="btn secondary" onClick={() => go('chong')}>
          {w.toChong}
        </button>
      </p>
      <Fold title={words.sources}>
        <Sources sources={[...DAY_SOURCES, ...CHEDI_SOURCES]} />
      </Fold>
    </div>
  )
}
