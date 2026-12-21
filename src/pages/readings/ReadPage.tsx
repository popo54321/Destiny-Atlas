// The Readings page, answer first (ROADMAP J20). From the top: whose chart, with an "Adjust" button
// when the page has a choice to make (which family or culture, for "Everything"); then each culture's
// card of main results, with each art's full reading one tap away; then lucky colours, the element
// guide and life periods, each folded up.
import { useMemo, useState } from 'react'
import { personLabel } from '../../people/people.ts'
import { usePersonChart } from '../../people/usePerson.ts'
import SystemsPage from './SystemsPage.tsx'
import FamilyPage from './FamilyPage.tsx'
import GroupPage from './GroupPage.tsx'
import { CULTURE_EXTRA, lensCulture, lensFamily, useLens } from '../../shared/lens/lens.ts'
import { FAMILIES, familyInfo, familyOf, groupInfo, groupOfArt, groupText, useGroupChoice, type FamilyId, type FamilyInfo, type GroupId } from '../../systems/groups.ts'
import { GROUP_THEME } from '../../systems/themes.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import { tr, getLang, pick, useLang } from '../../i18n/lang.ts'
import { ElementGuideCard } from '../../planner/ElementGuide.tsx'
import { personLuck } from '../../lucky/forPerson.ts'
import { LuckList } from '../../lucky/LuckView.tsx'
import LifePeriodsView from '../../lifeperiods/LifePeriodsView.tsx'
import { AdjustRow, ChoiceList } from '../../shared/answer/AdjustRow.tsx'
import { Fold } from '../../shared/answer/Fold.tsx'
import type { ArtId } from '../../arts/ids.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import type { Lens } from '../../shared/lens/lens.ts'
import '../../chart/chart.css'
import '../../people/people.css'
import './readings.css'
import { READINGS_PAGE_WORDS as W } from './words.ts'

export default function ReadPage({ onEdit }: { onEdit: () => void }) {
  const result = usePersonChart()
  const { person, index } = result
  const [choice, choose, clearFocus] = useGroupChoice()
  const [lang] = useLang()
  const w = pick(W, lang)
  const name = person.form.name.trim() || undefined
  // The app-wide choice of what to see (ROADMAP J16). With everything chosen the page has its own
  // choice of family and culture, in the Adjust panel; otherwise it shows just the chosen family,
  // culture or art.
  const lens = useLens()
  const wide = lens.lens === 'all'
  const lensFam = lensFamily(lens.lens)
  const family: FamilyInfo | null = wide ? (choice.group ? familyOf(choice.group) : null) : lens.lens.startsWith('family:') && lensFam ? familyInfo(lensFam) : null
  const [culture, setCulture] = useState<GroupId | 'all'>(() =>
    wide && choice.group && family && choice.group !== family.groups[0] && !choice.focus ? choice.group : 'all',
  )
  const shownCulture = family && culture !== 'all' && family.groups.includes(culture) ? culture : 'all'
  const themeFamily = family ?? (lensFam ? familyInfo(lensFam) : null)
  usePageArt(themeFamily ? GROUP_THEME[shownCulture === 'all' ? themeFamily.groups[0] : shownCulture] : null)

  const pickFamily = (id: FamilyId | 'all') => {
    setCulture('all')
    choose(id === 'all' ? null : familyInfo(id).groups[0])
  }
  const pickCulture = (c: GroupId | 'all') => {
    setCulture(c)
    if (wide && family) choose(c === 'all' ? family.groups[0] : c)
  }
  const cultureName = (g: GroupId) => groupText(groupInfo(g), lang).name
  const showing = family ? (shownCulture === 'all' ? tr(family.name, lang) : cultureName(shownCulture)) : w.everything
  const hasChoice = wide || (family !== null && family.groups.length > 1)

  const who = (
    <>
      <b>{personLabel(person, index, getLang())}</b> · {person.form.date}
      {person.form.timeUnknown ? '' : ` ${person.form.time}`}{' '}
      <button className="link" onClick={onEdit}>
        {w.editDetails}
      </button>
    </>
  )

  return (
    <div className="read-page">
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
              options={[{ id: 'all' as const, label: w.everything }, ...FAMILIES.map((f) => ({ id: f.id, label: tr(f.name, lang) }))]}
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

      {result.chart && wide && family === null && (
        <>
          {FAMILIES.map((f) => (
            <FamilyPage key={f.id} family={f} group={f.groups[0]} only="all" chart={result.chart!} name={name} personId={person.id} />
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
      {result.chart && wide && family && choice.group && (
        <FamilyPage key={family.id} family={family} group={choice.group} only={shownCulture} chart={result.chart} name={name} personId={person.id} focus={choice.focus} onFocused={clearFocus} />
      )}
      {result.chart && !wide && <LensReadings lens={lens.lens} arts={lens.arts} culture={shownCulture} chart={result.chart} name={name} personId={person.id} />}

      {result.chart && (
        <section className="read-more" aria-label={w.moreAboutYou}>
          <h3>{w.moreAboutYou}</h3>
          <Fold title={w.luckyTitle} className="read-lucky">
            <Lucky chart={result.chart} note={w.luckyNote} />
          </Fold>
          {result.view && (
            <Fold title={w.elementsTitle} className="read-elements">
              <ElementGuideCard person={result.view.views} lang={lang} />
            </Fold>
          )}
          <Fold title={w.lifePeriods} className="read-periods">
            <LifePeriodsView chart={result.chart} />
          </Fold>
        </section>
      )}
    </div>
  )
}

/** Lucky colours and numbers, art by art, worked out only once the fold is opened. */
function Lucky({ chart, note }: { chart: ChartResult; note: string }) {
  const list = useMemo(() => personLuck(chart), [chart])
  return (
    <div className="lucky-page">
      <p className="small muted">{note}</p>
      <LuckList list={list} />
    </div>
  )
}

/** The readings for a chosen family, culture or single art. */
function LensReadings({ lens, arts, culture, chart, name, personId }: { lens: Lens; arts: ArtId[]; culture: GroupId | 'all'; chart: ChartResult; name?: string; personId: string }) {
  const fam = lensFamily(lens)
  if (lens.startsWith('family:') && fam) {
    const f = familyInfo(fam)
    return <FamilyPage key={f.id} family={f} group={f.groups[0]} only={culture} chart={chart} name={name} personId={personId} />
  }
  const one = lensCulture(lens)!
  const own = arts.filter((a) => groupOfArt(a) === one)
  // An art read in this culture's way too, though it sits with another (numerology under Thai).
  const extra = lens.startsWith('culture:') ? (CULTURE_EXTRA[one] ?? []) : []
  return <GroupPage key={lens} group={groupInfo(one)} only={own} extra={extra} chart={chart} name={name} personId={personId} />
}
