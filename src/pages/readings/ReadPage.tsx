// The Readings page, answer first (ROADMAP J20). From the top: whose chart, with an "Adjust" button
// when the page has a choice to make (which family or culture, for "Everything"); then each culture's
// card of main results, with each art's full reading one tap away; then lucky colours,
// life periods and the small arts (เลข ๗ ตัว, the Maya day), each folded up. With several cultures
// a row of links jumps to each; "Using your elements" sits under the Chinese card (ROADMAP J47).
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Chips } from '../../shared/answer/Chips.tsx'
import DateOnlyNote from '../../people/DateOnlyNote.tsx'
import { personLabel } from '../../people/people.ts'
import { usePersonChart } from '../../people/usePerson.ts'
import { FlagsFold } from './Flags.tsx'
import { LifeGlance } from './LifeGlance.tsx'
import SubjectView from './SubjectView.tsx'
import SystemsPage from './SystemsPage.tsx'
import FamilyPage from './FamilyPage.tsx'
import GroupPage from './GroupPage.tsx'
import { groupHeadId } from '../../reading/headIds.ts'
import { CULTURE_EXTRA, isWide, lensArts, lensCultures, useLens, wholeCultures, wholeFamily } from '../../shared/lens/lens.ts'
import { FAMILIES, familyArts, familyInfo, familyOf, groupInfo, groupOfArt, groupText, useGroupChoice, type FamilyId, type FamilyInfo, type GroupId } from '../../systems/groups.ts'
import { tr, pick, useLang } from '../../i18n/lang.ts'
import { ElementGuideCard } from '../../planner/ElementGuide.tsx'
import { luckyArts, personLuck } from '../../lucky/forPerson.ts'
import { LuckList } from '../../lucky/LuckView.tsx'
import { hasLifePeriods } from '../../lifeperiods/lifePeriods.ts'
import { systemText } from '../../systems/systems.ts'
import { shortDate } from '../../i18n/dates.ts'
import { thaiList } from '../../i18n/thai.ts'
import LifePeriodsView from '../../lifeperiods/LifePeriodsView.tsx'
import { AdjustRow, ChoiceList } from '../../shared/answer/AdjustRow.tsx'
import { Fold } from '../../shared/answer/Fold.tsx'
import type { ArtId } from '../../arts/ids.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import type { Lens, LensView } from '../../shared/lens/lens.ts'
import '../../chart/chart.css'
import '../../people/people.css'
import './readings.css'
import { SmallArtsBeside } from '../small/SmallArts.tsx'
import { READINGS_PAGE_WORDS as W } from './words.ts'
import type { SubjectId } from '../../systems/subjects.types.ts'
import { SUBJECT_WORDS } from '../../systems/subjectWords.ts'
import { clearReadingAsk, peekReadingAsk } from './handoff.ts'
import { goTo } from '../../core/ui/goTo.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'

const MORE_ID = 'read-more-about'

export default function ReadPage({ onEdit }: { onEdit: () => void }) {
  const result = usePersonChart()
  const { person, index } = result
  const [choice, choose, clearFocus] = useGroupChoice()
  // What another page asked for, for this visit.
  const [asked] = useState(peekReadingAsk)
  const [askedArt, setAskedArt] = useState(asked?.art ?? null)
  const focus = choice.focus ?? askedArt
  const onFocused = () => {
    clearFocus()
    setAskedArt(null)
  }
  const [lang] = useLang()
  const w = pick(W, lang)
  const name = person.form.name.trim() || undefined
  // The app-wide choice of what to see (ROADMAP J16). With everything chosen the page has its own
  // choice of family and culture, in the Adjust panel; otherwise it shows just the chosen family,
  // culture or art.
  const lens = useLens()
  const wide = isWide(lens.lens)
  const whole = wholeFamily(lens.lens)
  // The families with an art in the choice: with the first nine chosen, a later art's family stays out.
  const families = FAMILIES.filter((f) => familyArts(f).some(lens.has))
  const family: FamilyInfo | null = wide ? (choice.group ? familyOf(choice.group) : null) : whole ? familyInfo(whole) : null
  const [culture, setCulture] = useState<GroupId | 'all'>(() =>
    wide && choice.group && family && choice.group !== family.groups[0] && !choice.focus ? choice.group : 'all',
  )
  const shownCulture = family && culture !== 'all' && family.groups.includes(culture) ? culture : 'all'

  const pickFamily = (id: FamilyId | 'all') => {
    setCulture('all')
    choose(id === 'all' ? null : familyInfo(id).groups[0])
  }
  const pickCulture = (c: GroupId | 'all') => {
    setCulture(c)
    if (wide && family) choose(c === 'all' ? family.groups[0] : c)
  }
  // With everything chosen the page opens on the culture asked for; a choice of a few shows them all, so it goes to that one.
  useEffect(() => {
    if (peekReadingAsk() && !wide && asked && !asked.art) goTo(groupHeadId(asked.culture))
    clearReadingAsk()
  }, [asked, wide])
  const cultureName = (g: GroupId) => groupText(groupInfo(g), lang).name
  const showing = family ? (shownCulture === 'all' ? tr(family.name, lang) : cultureName(shownCulture)) : w.everything
  const hasChoice = wide || (family !== null && family.groups.length > 1)

  // The arts on the page: lucky colours, the element guide and life periods follow them too (ROADMAP J22).
  const arts = pageArts(lens, family, shownCulture)
  // The same arts read one by one, or subject by subject: love, work, money, health, family (ROADMAP J37).
  const [bySubject, setBySubject] = useState(false)
  const [subject, setSubject] = useState<SubjectId>('love')
  const how = pick(SUBJECT_WORDS, lang).page
  const cultures: readonly GroupId[] = family ? (shownCulture === 'all' ? family.groups : [shownCulture]) : lensCultures(lens.lens)

  // Read from the Chinese chart's elements, so it sits right under the card that names them (ROADMAP J47).
  const elements = result.view && (
    <Fold title={w.elementsTitle} note={w.elementsNote} className="read-elements">
      <ElementGuideCard person={result.view.views} lang={lang} ask />
    </Fold>
  )
  // The parts of a long page, to jump to: each culture shown, then "More about you".
  const jumps = [...cultures.map((g) => ({ id: groupHeadId(g), label: cultureName(g) })), { id: MORE_ID, label: w.moreAboutYou }]

  const who = (
    <>
      <b>{personLabel(person, index, lang)}</b> · {shortDate(person.form.date, lang)}
      {person.form.timeUnknown ? '' : ` ${person.form.time}`}{' '}
      <button className="link" onClick={onEdit}>
        {w.editDetails}
      </button>
    </>
  )

  if (result.unfilled)
    return (
      <div className="read-page">
        <div className="card">
          <p>{w.needsBirthDetails}</p>
          <button className="btn" onClick={onEdit}>
            {w.enterBirthDetails}
          </button>
        </div>
      </div>
    )

  return (
    <div className="read-page">
      <DateOnlyNote />
      {hasChoice ? (
        <AdjustRow
          className="read-adjust"
          title={w.adjustTitle}
          summary={
            <>
              <span className="read-who">{who}</span>
              <span className="read-showing muted">{w.showing(showing)}</span>
            </>
          }
        >
          {wide && (
            <ChoiceList
              label={w.familyLabel}
              options={[{ id: 'all' as const, label: w.everything }, ...families.map((f) => ({ id: f.id, label: tr(f.name, lang) }))]}
              value={family?.id ?? 'all'}
              onChange={pickFamily}
            />
          )}
          {family && family.groups.length > 1 && (
            <ChoiceList
              label={w.cultureLabel}
              options={[{ id: 'all' as const, label: w.all }, ...family.groups.map((g) => ({ id: g, label: cultureName(g) }))]}
              value={shownCulture}
              onChange={pickCulture}
            />
          )}
        </AdjustRow>
      ) : (
        <p className="small read-who read-adjust">{who}</p>
      )}
      {result.error && (
        <div className="card error">
          {result.error}{' '}
          <button className="link" onClick={onEdit}>
            {w.fixTheBirthDetails}
          </button>
        </div>
      )}

      {result.chart && (
        <div className="read-how" role="group" aria-label={how.how}>
          <Chips options={[{ id: false, label: how.byArt }, { id: true, label: how.bySubject }]} value={bySubject} onChange={(on) => {
            setSubject('love')
            setBySubject(on)
          }} />
        </div>
      )}
      {result.chart && bySubject && (
        <SubjectView
          chart={result.chart}
          person={result.view?.views ?? null}
          arts={arts}
          name={name}
          personId={person.id}
          start={subject}
          onArts={() => {
            setBySubject(false)
            window.scrollTo?.({ top: 0 })
          }}
        />
      )}

      {/* Pictures and short lines first, for someone with no background; the full text stays below (Po, 24 December 2026). */}
      {result.chart && !bySubject && (
        <>
          <LifeGlance
            chart={result.chart}
            arts={arts}
            name={name}
            personId={person.id}
            onSubject={(id) => {
              setSubject(id)
              setBySubject(true)
              window.scrollTo?.({ top: 0 })
            }}
          />
          <FlagsFold key={person.id} chart={result.chart} arts={arts} />
        </>
      )}

      {result.chart && !bySubject && cultures.length > 1 && (
        <nav className="read-jump" aria-label={w.jumpTo}>
          <span className="small muted">{w.jumpTo}</span>
          {jumps.map((j) => (
            <button key={j.id} type="button" className="link" onClick={() => goTo(j.id)}>
              {j.label}
            </button>
          ))}
        </nav>
      )}

      {result.chart && !bySubject && wide && family === null && (
        <>
          {families.map((f) => (
            <FamilyPage key={f.id} family={f} only="all" arts={lens.arts} chart={result.chart!} name={name} personId={person.id} elements={elements} />
          ))}
          <Fold title={w.howEachArtWorks} note={w.howEachArtWorksNote} className="read-systems">
            <SystemsPage
              onPick={(id) => {
                choose(groupOfArt(id), id)
                window.scrollTo?.({ top: 0 })
              }}
              onPickGroup={(g) => {
                choose(g)
                setCulture(g)
                window.scrollTo?.({ top: 0 })
              }}
            />
          </Fold>
        </>
      )}
      {result.chart && !bySubject && wide && family && choice.group && (
        <FamilyPage key={family.id} family={family} only={shownCulture} arts={lens.arts} chart={result.chart} name={name} personId={person.id} focus={focus} onFocused={onFocused} elements={elements} />
      )}
      {result.chart && !bySubject && !wide && <LensReadings lens={lens.lens} arts={lens.arts} culture={shownCulture} chart={result.chart} name={name} personId={person.id} focus={focus} onFocused={onFocused} elements={elements} />}

      {result.chart && !bySubject && (
        <section className="read-more" aria-label={w.moreAboutYou}>
          <h3 id={MORE_ID} tabIndex={-1}>
            {w.moreAboutYou}
          </h3>
          <Fold title={w.luckyTitle} className="read-lucky">
            <Lucky chart={result.chart} arts={arts} />
          </Fold>
          {hasLifePeriods(arts) && (
            <Fold title={w.lifePeriods} className="read-periods">
              <LifePeriodsView chart={result.chart} arts={arts} />
            </Fold>
          )}
          {/* Small arts (ROADMAP J44, J98): the seven numbers with Thai, the Maya day too with everything. */}
          <SmallArtsBeside question="birth" cultures={cultures} everything={wide && family === null} me={{ birth: result.chart.input.date, chart: result.chart }} prefix="read" />
        </section>
      )}
    </div>
  )
}

/** The arts the page reads: the page's own family and culture, else the choice of what to see with its extra readings. */
function pageArts(lens: LensView, family: FamilyInfo | null, culture: GroupId | 'all'): ArtId[] {
  if (family) return familyArts(family).filter((a) => lens.has(a)).filter((a) => culture === 'all' || groupOfArt(a) === culture)
  const extra = lens.lens.startsWith('culture:') || lens.lens.startsWith('mix:') ? wholeCultures(lens.lens).flatMap((c) => CULTURE_EXTRA[c] ?? []) : []
  return [...new Set([...lens.arts, ...extra])]
}

/** Lucky colours and numbers, art by art, worked out only once the fold is opened. */
function Lucky({ chart, arts }: { chart: ChartResult; arts: readonly ArtId[] }) {
  const [lang] = useLang()
  const w = pick(W, lang)
  const key = arts.join(',')
  const list = useMemo(() => personLuck(chart, key.split(',') as ArtId[]), [chart, key])
  // The arts shown that have no such colours, by name.
  const without = arts.filter((a) => !luckyArts(arts).includes(a)).map((a) => systemText(a, lang).name)
  return (
    <div className="lucky-page" data-ask data-ask-in={w.luckyTitle}>
      {list.length > 0 && <p className="small muted">{w.luckyNote(list.length)}</p>}
      <LuckList list={list} chart={chart} ask />
      {without.length > 0 && <p className="small muted">{w.noLuckyIn(lang === 'th' ? thaiList(without) : without.join(', '), without.length === 1)}</p>}
      {list.length > 1 && <AskAi whole="all" title={w.luckyTitle} />}
    </div>
  )
}

/** What every reading below is given, whichever cultures show. */
interface ReadingProps {
  chart: ChartResult
  name?: string
  personId: string
  /** An art to open and scroll to once. */
  focus: ArtId | null
  onFocused: () => void
  elements: ReactNode
}

/** The readings for a chosen family, culture or single art. */
function LensReadings({ lens, arts, culture, ...rest }: ReadingProps & { lens: Lens; arts: ArtId[]; culture: GroupId | 'all' }) {
  const fam = wholeFamily(lens)
  if (fam) {
    const f = familyInfo(fam)
    return <FamilyPage key={f.id} family={f} only={culture} {...rest} />
  }
  // One culture, or each culture of a mix such as Thai and Western.
  return lensCultures(lens).map((one) => <CultureReadings key={`${lens}:${one}`} lens={lens} one={one} arts={arts} {...rest} />)
}

function CultureReadings({ lens, one, arts, ...rest }: ReadingProps & { lens: Lens; one: GroupId; arts: ArtId[] }) {
  const own = arts.filter((a) => groupOfArt(a) === one)
  // An art read in this culture's way too, though it sits with another (numerology under Thai). A mix
  // that holds that art itself shows it once, under its own culture.
  const inChoice = lensArts(lens)
  const extra = lens.startsWith('art:') ? [] : (CULTURE_EXTRA[one] ?? []).filter((a) => !inChoice.includes(a))
  return <GroupPage group={groupInfo(one)} only={own} extra={extra} {...rest} />
}
