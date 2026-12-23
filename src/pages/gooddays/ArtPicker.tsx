import type { ArtId } from '../../arts/types.ts'
import { ART_NAMES } from '../../calendar/gooddays/types.ts'
import type { FamilyId } from '../../systems/groups.ts'
import { tr, type Lang, pick } from '../../i18n/lang.ts'
import ArtMethods from './ArtMethods.tsx'
import { GD_GROUPS, artInGroup, type Choice } from '../../calendar/gooddays/choices.ts'
import { GOODDAYS_PAGE_WORDS as W } from './words.ts'
import { Native } from '../../shared/Native.tsx'

/** The buttons for all cultures, one culture or one art, and what the choice weighs. */
export default function ArtPicker({ art, setArt, chosenGroup, arts, all, inLens, lang }: { art: Choice; setArt: (a: Choice) => void; chosenGroup: FamilyId | null; arts: ArtId[]; all: boolean; /** The arts in "What to see": the page reads no other. */ inLens: readonly ArtId[]; lang: Lang }) {
  const w = pick(W, lang)
  const groups = GD_GROUPS.map((g) => ({ ...g, gdArts: g.gdArts.filter((a) => inLens.includes(a)) }))
  return (
    <>
      <div className="gd-arts">
        <button className={`person-chip${art === 'all' ? ' active' : ''}`} onClick={() => setArt('all')}>
          {w.allCulturesTogether}
        </button>
      </div>
      <div className="gd-cultures">
        {groups.filter((g) => g.gdArts.length > 1).map((g) => (
          <div key={g.id} className={`gd-culture-row${chosenGroup === g.id || g.gdArts.includes(art as ArtId) ? ' active' : ''}`}>
            <button className={`person-chip${art === g.choice ? ' active' : ''}`} onClick={() => setArt(g.choice)}>
              {tr(g.name, lang)}
              {' '}
              <Native of={g.native} name={tr(g.name, lang)} /> · {w.all(g.gdArts.length)}
            </button>
            {g.gdArts.map((a) => (
              <button key={a} className={`person-chip sub${art === a ? ' active' : ''}`} onClick={() => setArt(a)}>
                {artInGroup(a, lang)} <Native of={ART_NAMES[a].native} name={artInGroup(a, lang)} />
              </button>
            ))}
          </div>
        ))}
        <div className="gd-culture-row">
          {groups.filter((g) => g.gdArts.length === 1).map((g) => (
            <button key={g.id} className={`person-chip${art === g.gdArts[0] ? ' active' : ''}`} onClick={() => setArt(g.gdArts[0])}>
              {tr(g.name, lang)} <Native of={g.native} name={tr(g.name, lang)} />
            </button>
          ))}
        </div>
      </div>
      {art === 'all' ? (
        <p className="small muted">
          {w.artsIntro}
        </p>
      ) : (
        <>
          {all && (
            <p className="small muted">
              {w.theArtsReadTogether(GD_GROUPS.find((x) => x.id === chosenGroup)?.name.en, (() => { const g = GD_GROUPS.find((x) => x.id === chosenGroup); return g ? tr(g.name, lang) : '' })())}
            </p>
          )}
          <ArtMethods arts={arts} lang={lang} />
        </>
      )}
    </>
  )
}
