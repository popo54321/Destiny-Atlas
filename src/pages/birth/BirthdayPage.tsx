// Your birthday (ROADMAP J29): the Buddha image of the weekday of birth, its story, the prayer and
// how many times to say it, the day's colour, and the chedi of the birth year. Works from a birth
// date alone. The data is in src/sections/birth/birthday.ts and chedis.ts.
import { useState } from 'react'
import type { YMD } from '../../core/time/date.ts'
import { BRANCHES, type Branch } from '../../core/ganzhi/index.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import type { TabProps } from '../../sections/types.ts'
import type { Both } from '../../sections/content.types.ts'
import { BIRTH_DAYS, DAY_BUDDHAS, type BirthDay } from '../../sections/birth/birthday.ts'
import { BIRTH_CHEDIS } from '../../sections/birth/chedis.ts'
import { animalOfYear, certificateYearOf, chineseYearOf, songkranYearOf, thaiYearOf } from '../../sections/birth/chong.ts'
import { CHEDI_SOURCES, DAY_SOURCES } from '../../sections/birth/sources.ts'
import { AdjustRow } from '../../shared/answer/AdjustRow.tsx'
import { Fold } from '../../shared/answer/Fold.tsx'
import { ChantSizeButtons, ChantText } from '../chants/ChantText.tsx'
import { openChant } from '../chants/handoff.ts'
import { NAMO } from '../../sections/chants/everyday.ts'
import { Part, ShelfIntro, Sources } from '../shelf/Shelf.tsx'
import { AnimalButtons, PlaceButton } from './Buttons.tsx'
import { animalName, longDate, useBirthPerson, weekdayOf } from './helpers.ts'
import { placeById } from './place.ts'
import { BIRTH_WORDS } from './words.ts'
import { LADY_SOURCES } from '../../sections/festivals/songkranLady.ts'
import { LadyOfBirth } from './SongkranLady.tsx'
import { YEAR_BUDDHA_SOURCES } from '../../sections/birth/yearBuddha.ts'
import { YearBuddha } from './YearBuddha.tsx'
import { BirthdayElsewhere, BirthdayRanking } from './Customs.tsx'
import { CUSTOM_WORDS } from './customWords.ts'
import { shownOrigins, useLens } from '../../shared/lens/lens.ts'
import { thaiBirth } from './lady.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import './birth.css'

/** For a birth near the turn of the year: which other animal another way of counting gives, and its chedi. */
function OtherAnimals({ birth, thaiDay }: { birth: YMD; thaiDay: YMD }) {
  const [lang] = useLang()
  const w = useWords(BIRTH_WORDS).day
  const own = animalOfYear(thaiYearOf(thaiDay))
  const other = (year: number) => {
    const a = animalOfYear(year)
    return a === own ? null : ([animalName(a, lang), pick(placeById(BIRTH_CHEDIS[a].place).names, lang)] as const)
  }
  const chinese = other(chineseYearOf(birth))
  const paper = other(certificateYearOf(birth))
  const north = other(songkranYearOf(birth))
  const lines = [chinese && w.byNewYear(...chinese), paper && w.byCertificate(paper[0]), north && w.byNorth(...north)].filter(Boolean)
  if (!lines.length) return null
  return (
    <div className="shelf-notice small">
      <p>{w.byAstrologers(longDate(birth, lang), animalName(own, lang))}</p>
      {lines.map((x) => (
        <p key={x}>{x}</p>
      ))}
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
  const { lens } = useLens()
  const [pickedDay, setPickedDay] = useState<BirthDay | null>(null)
  const [pickedAnimal, setPickedAnimal] = useState<Branch | null>(null)
  const ownDay = (person?.views.thaiPlanet ?? (person ? weekdayOf(person.birth) + 1 : null)) as BirthDay | null
  const day = pickedDay ?? ownDay
  const thaiAnimal = person && animalOfYear(thaiYearOf(person.thaiDay))
  const animal = pickedAnimal ?? thaiAnimal
  // Somebody who didn't choose Thailand finds their own people's customs first (docs/world-2026/sections/fit.md).
  const elsewhereFirst = !shownOrigins(lens).includes('thai')
  const elsewhere = <BirthdayElsewhere born={person && !pickedDay && !pickedAnimal ? person : null} go={go} />
  const show = (d: BirthDay) => {
    setPickedDay(d)
    window.scrollTo({ top: 0 })
  }

  const intro = (
    <ShelfIntro pose="lotus" cowAlt={w.cowAlt} title={w.title} notice={w.notice}>
      <p>{w.intro}</p>
      {elsewhereFirst && <p className="small muted lens-only">{pick(CUSTOM_WORDS, lang).thaiPart}</p>}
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
        <LadyOfBirth birth={null} />
        {elsewhere}
        <BirthdayRanking chart={null} />
      </div>
    )

  const d = DAY_BUDDHAS[day]
  const mineDay = !!person && !pickedDay
  const timeKnown = !!person?.views.timeKnown
  // The Thai day starts at 06:00: a birth before that belongs to the day before.
  const beforeDawn = mineDay && timeKnown && (day === 8 ? 4 : day) !== weekdayOf(person!.birth) + 1
  const wednesday = day === 4 || day === 8
  // A weekday or animal picked by hand is not the person's own, so their birth date stays out.
  const people = mineDay ? undefined : []
  const askPart = mineDay ? 'person' : 'nobody'
  const summary = animal ? w.summary(t(d.name), words.animalYear(animalName(animal, lang))) : t(d.name)
  const chedi = animal && BIRTH_CHEDIS[animal]
  const place = chedi && placeById(chedi.place)

  return (
    <div className="shelf-page birth-page" data-ask data-ask-in={`${w.title} · ${summary}`}>
      {intro}
      <AdjustRow className="shelf-adjust" title={words.adjust} summary={summary}>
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

      {elsewhereFirst && elsewhere}
      <section className="card birth-answer" style={{ borderColor: d.colour.hex }} data-ask>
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
        <AskAi title={w.born(t(d.name))} people={people} />
      </section>

      <Part title={w.story} ask="nobody">
        <p>{t(d.story)}</p>
        <p>
          <strong>{w.look}</strong>: {t(d.look)}
        </p>
      </Part>

      <Part title={w.prayerTitle} ask={askPart}>
        <ChantSizeButtons />
        <h4>{w.first}</h4>
        <ChantText text={NAMO.text} />
        <p>
          <strong>{w.means}</strong>: {t(NAMO.means)}
        </p>
        <h4>{w.short(d.rounds)}</h4>
        <ChantText text={d.short.text} sound={d.short.sound} />
        <p>
          <strong>{w.means}</strong>: {w.shortMeans}
        </p>
        {w.soundKey && <p className="small muted">{w.soundKey}</p>}
        <Fold title={w.full} eager>
          <p>{w.fullNote(d.rounds)}</p>
          <ChantText text={d.full.text} sound={d.full.sound} />
          <p>
            <strong>{w.means}</strong>: {t(d.full.means)}
          </p>
        </Fold>
        <div className="btn-row">
          <button type="button" className="btn secondary" onClick={() => openChant(go, 'itipiso')}>
            {w.toItipiso}
          </button>
          <button type="button" className="btn secondary" onClick={() => go('chants')}>
            {w.toChants}
          </button>
        </div>
      </Part>

      {animal && chedi && place ? (
        <Part title={w.chediTitle(words.animalYear(animalName(animal, lang)))} ask={person && !pickedAnimal ? 'person' : 'nobody'}>
          <PlaceButton id={chedi.place} go={go} hint={w.openPlace} />
          <p>{t(place.why)}</p>
          {chedi.nearer && <p>{t(chedi.nearer)}</p>}
          {!pickedAnimal && person && <OtherAnimals birth={person.birth} thaiDay={person.thaiDay} />}
        </Part>
      ) : (
        <Part title={words.chong.pickTitle}>
          <AnimalButtons value={null} onPick={setPickedAnimal} />
        </Part>
      )}
      <LadyOfBirth birth={mineDay ? thaiBirth(person!.views, person!.birth) : null} />
      <YearBuddha birth={person?.birth ?? null} picked={pickedAnimal} />
      <BirthdayRanking chart={person && !pickedDay && !pickedAnimal ? person.views.chart : null} />
      {!elsewhereFirst && elsewhere}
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
      <AskAi whole="page" title={w.title} people={people} />
      <Fold title={words.sources}>
        <Sources sources={[...DAY_SOURCES, ...CHEDI_SOURCES, ...LADY_SOURCES, ...YEAR_BUDDHA_SOURCES]} />
      </Fold>
    </div>
  )
}
