// Rows of the "Your day" card that have work of their own: today's holy day, and the colours.
import { useEffect, useState, type ReactNode } from 'react'
import { useWords } from '../../core/text/t.ts'
import { pick, tr, useLang } from '../../i18n/lang.ts'
import { useFollowed } from '../../shared/lens/customs.ts'
import { Swatches } from '../../lucky/Swatches.tsx'
import { LuckList } from '../../lucky/LuckView.tsx'
import { tableCard } from '../../lucky/tableCard.ts'
import { LUCK_VIEW_WORDS } from '../../lucky/viewWords.ts'
import { SharePicture } from '../../shared/picture/SharePicture.tsx'
import type { DayAsk } from './dayAnswer.ts'
import type { DayLucky } from './dayCard.ts'
import { ymdOf, type YMD } from '../../core/time/index.ts'
import { sayOn, type When } from '../../i18n/thatDay.ts'
import { YOUR_DAY_WORDS } from './yourDayWords.ts'

export function Row({ icon, label, children, cls }: { icon: string; label: string; children: ReactNode; cls?: string }) {
  return (
    <div className={`yd-row${cls ? ` ${cls}` : ''}`}>
      <dt>
        <span aria-hidden="true">{icon}</span> {label}
      </dt>
      <dd>{children}</dd>
    </div>
  )
}

/** Today's festival or holy day, for the cultures in the choice; its data loads after the card. */
export function HolyToday({ iso, when, lens }: { iso: string; when: When; lens: DayAsk['lens']['lens'] }) {
  const w = useWords(YOUR_DAY_WORDS)
  const followed = useFollowed()
  const [on, setOn] = useState<{ festivals: { id: string; name: { en: string; th?: string } }[]; wanPhra: boolean } | null>(null)
  useEffect(() => {
    let live = true
    import('./holyToday.ts').then((m) => m.holyTodayWhenReady(ymdOf(iso), lens)).then(
      (is) => live && setOn(is),
      () => {}, // offline before it was ever loaded: the card does without it
    )
    return () => {
      live = false
    }
  }, [iso, lens, followed])
  if (!on || (!on.festivals.length && !on.wanPhra)) return null
  return (
    <Row icon="🪷" label={sayOn(when, w.todayIs)}>
      {on.festivals.map((f) => (
        <a key={f.id} href="#festivals" className="yd-link">
          {tr(f.name)}
        </a>
      ))}
      {on.wanPhra && <span className="yd-line">{w.wanPhra}</span>}
    </Row>
  )
}

/** The colours to wear and to leave out. `from` names the art they come from, when several are read. */
export function ColourRows({ lucky, date, when, from, open, setOpen }: { lucky: DayLucky; date: YMD; when: When; from: ReactNode; /** Every matter's colour is shown. */ open: boolean; setOpen: (open: boolean) => void }) {
  const [lang] = useLang()
  const w = useWords(YOUR_DAY_WORDS)
  return (
    <>
      {lucky.wear.length > 0 && (
        <Row icon="🎨" label={w.wear}>
          {lucky.wear.map((r) => (
            <Swatches key={r.occasion.en} colours={r.colours} className="yd-line luck-swatches yd-colour">
              {lucky.wear.length > 1 ? <span className="yd-from">{tr(r.occasion, lang)}</span> : from}
            </Swatches>
          ))}
          {lucky.wear.length > 1 && from}
          {lucky.all && (
            <button type="button" className="btn secondary yd-colours-btn" aria-expanded={open} onClick={() => setOpen(!open)} data-no-ask>
              {open ? w.fewerColours : w.allColours}
            </button>
          )}
        </Row>
      )}
      {/* Every matter's colour, opened here and not on another page: it is what many Thai readers come for (Po, 23 December 2026). */}
      {lucky.all && open && (
        <div className="yd-wide yd-colours">
          <dt>{w.allColours}</dt>
          <dd>
            <LuckList list={[sayOn(when, lucky.all)]} />
            {lucky.all.table && <SharePicture name="holy-moo-colours" label={pick(LUCK_VIEW_WORDS, lang).share} card={() => tableCard(lucky.all!.table!.rows, date, lang)} />}
          </dd>
        </div>
      )}
      {lucky.skip.length > 0 && (
        <Row icon="🚫" label={w.skip}>
          <Swatches colours={lucky.skip} />
        </Row>
      )}
    </>
  )
}
