// Other peoples' birthdays, careful ages and happy ages on the two birth pages (ROADMAP J105). What the
// reader's choice or the peoples they follow bring stands in the page; everything else waits in one closed fold,
// so a Thai reader's page grows by a line. The data is in src/sections/birth/customs.ts and ./world/.
import { YearNow } from '../../arts/japaneseDays.tsx'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { shortDate } from '../../i18n/dates.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import type { Both, Source } from '../../sections/content.types.ts'
import { BIRTHDAY_CUSTOMS, CAREFUL_AGES, HAPPY_AGES, LONG_LIFE_AGES, nextAge } from '../../sections/birth/customs.ts'
import type { BirthCustom, Born } from '../../sections/birth/customTypes.ts'
import { BIRTH_WORLD } from '../../sections/birth/handle.ts'
import { SMALL_ARTS } from '../../sections/small/registry.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { useFollowed } from '../../shared/lens/customs.ts'
import { isWide, shownOrigins, useLens } from '../../shared/lens/lens.ts'
import { cultureName } from '../../shared/lens/lensLabel.ts'
import { useWorld } from '../../shared/lens/useWorld.ts'
import { shownWith } from '../../systems/regions.ts'
import { Sources } from '../shelf/Shelf.tsx'
import { useFolds } from '../shelf/useFolds.ts'
import { WorldFold } from '../shelf/WorldFold.tsx'
import { PlaceButton } from './Buttons.tsx'
import { todayYmd } from './helpers.ts'
import { CUSTOM_WORDS } from './customWords.ts'

type Go = (tab: string) => void

/** Splits a list by the choice in "What to see": with everything chosen, only the followed peoples' stand out, as in the other topics. */
function useShown(list: readonly BirthCustom[]): { shown: BirthCustom[]; rest: BirthCustom[] } {
  const { lens } = useLens()
  const followed = useFollowed()
  const mine = isWide(lens) ? followed : shownOrigins(lens)
  const has = (x: BirthCustom) => shownWith(x).some((o) => mine.includes(o))
  return { shown: list.filter(has), rest: list.filter((x) => !has(x)) }
}

/** `named` prints whose it is; the ages have it in their titles. */
function Custom({ x, born, go, named }: { x: BirthCustom; born: Born | null; go: Go; named?: boolean }) {
  const [lang] = useLang()
  const w = useWords(CUSTOM_WORDS)
  const t = (v: Both) => pick(v, lang)
  const today = todayYmd()
  const mine = (born && x.find?.(born, today)) ?? []
  const own = born && x.own?.(born, today)
  return (
    <div className="birth-custom">
      <h4>{t(x.name)}</h4>
      {named && <p className="small muted">{x.origins.map((o) => cultureName(o, lang)).join(lang === 'th' ? ' ' : ', ')}</p>}
      {mine.length > 1 && <p>{w.either}</p>}
      {mine.map((i) => (
        <p key={i} className="birth-lead">
          {t(x.rows![i].on)}: {t(x.rows![i].is)}
        </p>
      ))}
      {own && <p className="birth-lead">{t(own)}</p>}
      <p>{t(x.says)}</p>
      {x.do && <p>{t(x.do)}</p>}
      {x.place && <PlaceButton id={x.place} go={go} />}
      {x.small && SMALL_ARTS.some((a) => a.id === x.small) && (
        <button type="button" className="btn secondary" onClick={() => go('short')}>
          {w.toCareful}
        </button>
      )}
      <Fold title={w.more}>
        {x.rows && (
          <dl className="birth-rows">
            {x.rows.map((r, i) => (
              <div key={r.on.en} className={mine.includes(i) ? 'mine' : undefined}>
                <dt>{t(r.on)}</dt>
                <dd>{t(r.is)}</dd>
              </div>
            ))}
          </dl>
        )}
        <p>{t(x.about)}</p>
        {x.term && <p className="small muted">{t(x.term)}</p>}
        <Sources sources={x.sources as Source[]} />
      </Fold>
    </div>
  )
}

function Rest({ list, born, go, id }: { list: BirthCustom[]; born: Born | null; go: Go; id: 'birthday' | 'ages' }) {
  const folds = useFolds()
  return (
    <WorldFold entries={list} peopleOf={(x) => x.origins} folds={folds} id={id}>
      {(entries) => entries.map((x) => <Custom key={x.id} x={x} born={born} go={go} named={id === 'birthday'} />)}
    </WorldFold>
  )
}

/** On Your birthday: what goes with the same day or month elsewhere. */
export function BirthdayElsewhere({ born, go }: { born: Born | null; go: Go }) {
  const w = useWords(CUSTOM_WORDS)
  const { shown, rest } = useShown([...BIRTHDAY_CUSTOMS, ...useWorld(BIRTH_WORLD).birthday])
  return (
    <section className="card birth-elsewhere">
      <h3>{w.birthdayTitle}</h3>
      <p className="small muted">{w.birthdayIntro}</p>
      {shown.map((x) => (
        <Custom key={x.id} x={x} born={born} go={go} named />
      ))}
      <Rest list={rest} born={born} go={go} id="birthday" />
    </section>
  )
}

/** On the ages page, under Thailand and Japan: the careful ages of everybody else. */
export function AgesElsewhere({ born, go }: { born: Born | null; go: Go }) {
  const w = useWords(CUSTOM_WORDS)
  const { lens } = useLens()
  const { shown, rest } = useShown([...CAREFUL_AGES, ...useWorld(BIRTH_WORLD).ages])
  const indian = !isWide(lens) && shownOrigins(lens).includes('indian')
  return (
    <section className="card birth-elsewhere">
      <h3>{w.agesRest}</h3>
      {shown.map((x) => (
        <Custom key={x.id} x={x} born={born} go={go} />
      ))}
      {indian && (
        <>
          <p>{w.saturn}</p>
          <button type="button" className="btn secondary" onClick={() => go('year')}>
            {w.toYear}
          </button>
        </>
      )}
      <Rest list={rest} born={born} go={go} id="ages" />
      <p className="small muted">{w.cantWait}</p>
    </section>
  )
}

/** At the bottom of the clash-year page: ages to celebrate (Po's choice of place, docs/world-expansion.md). */
export function HappyAges({ born, go }: { born: Born | null; go: Go }) {
  const [lang] = useLang()
  const w = useWords(CUSTOM_WORDS)
  const { shown, rest } = useShown([...HAPPY_AGES, ...useWorld(BIRTH_WORLD).happy])
  const next = born && nextAge(born.birth, todayYmd(), LONG_LIFE_AGES)
  return (
    <Fold title={w.happyTitle} note={w.happyNote} className="happy-ages">
      <div className="card birth-elsewhere">
        {next && <p className="birth-lead">{next.now ? w.isNow(next.age) : w.turns(next.age, shortDate(next.on, lang))}</p>}
        <p>{w.happyIntro}</p>
        {[...shown, ...rest].map((x) => (
          <Custom key={x.id} x={x} born={born} go={go} />
        ))}
      </div>
    </Fold>
  )
}

const RANK_SOURCES: Source[] = [
  { title: 'The 2027 Japanese luck calendar', by: 'RUSSH', url: 'https://www.russh.com/japanese-luck-calendar-2027/' },
  { title: 'Japanese luck calendar 2027', by: 'The Nod', url: 'https://thenodmag.com/content/japanese-luck-calendar-2027-birthday-ranking' },
]

/** The list of 366 birthdays people share as "Japanese": what it is, and the person's Nine Star year in its place. */
export function BirthdayRanking({ chart }: { chart: ChartResult | null }) {
  const w = useWords(CUSTOM_WORDS)
  return (
    <Fold title={w.rankTitle} className="birth-ranking">
      <div className="card birth-elsewhere">
        <p>{w.rank}</p>
        {chart && (
          <>
            <p>{w.rankOwn}</p>
            <YearNow chart={chart} today={todayYmd()} />
          </>
        )}
        <Sources sources={RANK_SOURCES} />
      </div>
    </Fold>
  )
}
