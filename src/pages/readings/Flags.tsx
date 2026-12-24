// Green flags and red flags on Readings (Po, 24 December 2026): three of each in short lines, with the
// art and the part of the chart each comes from, all of them art by art under a fold, and a picture to
// share. In Thai they are ข้อดี and เรื่องที่ต้องระวัง, since ธงเขียว and ธงแดง are dating slang.
import { useMemo, useState } from 'react'
import { ART_BASE } from '../../arts/base.ts'
import type { ArtId } from '../../arts/ids.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { pick, useLang, type Lang } from '../../i18n/lang.ts'
import { termLang } from '../../i18n/termLang.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { SharePicture } from '../../shared/picture/SharePicture.tsx'
import { useTradition } from '../../shared/tradition.ts'
import { useInSteps } from '../../shared/useInSteps.ts'
import { ART_ANSWERS } from '../../arts/answers.ts'
import { FLAGS_SHOWN, flagsInSteps, flagsOf } from '../../systems/flags.ts'
import type { ArtFlags, FlagLine } from '../../systems/flags.types.ts'
import { systemText } from '../../systems/systems.ts'
import { usePicturePeople } from '../small/picturePeople.ts'
import { READINGS_PAGE_WORDS as W } from './words.ts'
import './glance.css'

const SIDES = ['good', 'care'] as const

function FlagList({ side, lines, lang }: { side: 'good' | 'care'; lines: readonly (FlagLine & { art?: ArtId })[]; lang: Lang }) {
  const w = pick(W, lang).flags
  return (
    <ul className="flag-list">
      {lines.map((l) => (
        <li key={`${l.art}${l.from}${l.text}`} className={`flag ${side}`} data-ask-as="line">
          <span className="flag-mark" aria-hidden="true" data-no-ask>
            {side === 'good' ? '✓' : '!'}
          </span>
          <span className="flag-text">{l.text}</span>{' '}
          <small className="muted">
            {l.art && `${systemText(l.art, lang).name}: `}
            {w.from[l.from]}
            {l.term && (
              <>
                {' '}
                (<span lang={termLang(l.term, lang)}>{l.term}</span>)
              </>
            )}
          </small>
        </li>
      ))}
    </ul>
  )
}

function FlagsBody({ chart, arts }: { chart: ChartResult; arts: readonly ArtId[] }) {
  const [lang] = useLang()
  const w = pick(W, lang).flags
  const [own] = useTradition()
  const people = usePicturePeople()
  const [today] = useState(() => new Date())
  const key = arts.join(',')
  const work = useMemo(() => () => flagsInSteps(chart, key.split(',') as ArtId[], { today }, lang), [chart, key, today, lang])
  const each = useInSteps(work)
  if (!each) return null
  // The reader's own tradition speaks first.
  const first = (a: ArtFlags) => (own && ART_BASE[a.art].tradition === own ? 0 : 1)
  const all = flagsOf([...each].sort((a, b) => first(a) - first(b)))
  const shown = { good: all.good.slice(0, FLAGS_SHOWN), care: all.care.slice(0, FLAGS_SHOWN) }
  const more = SIDES.some((side) => all[side].length > shown[side].length)
  return (
    <div className="card flags" data-ask data-ask-in={w.title}>
      {SIDES.map((side) => (
        <section key={side}>
          <h4>{w[side]}</h4>
          <FlagList side={side} lines={shown[side]} lang={lang} />
        </section>
      ))}
      {more && (
        <Fold title={w.all}>
          {each.map((a) => (
            <section key={a.art}>
              <h4>{systemText(a.art, lang).name}</h4>
              {SIDES.map((side) => (
                <FlagList key={side} side={side} lines={a[side]} lang={lang} />
              ))}
            </section>
          ))}
        </Fold>
      )}
      {/* Only the lines: the planets and numbers behind them would give the birthday away. */}
      <SharePicture
        name="holy-moo-flags"
        label={w.share}
        people={people}
        card={() => ({
          over: w.pictureOver,
          title: w.title,
          lines: [],
          marked: [
            { head: w.good, tone: 'good', lines: shown.good.map((l) => l.text) },
            { head: w.care, tone: 'hard', lines: shown.care.map((l) => l.text) },
          ],
        })}
      />
      <AskAi title={w.title} />
    </div>
  )
}

/** Closed at first, and worked out once opened. Not there when none of the arts describes a person's nature. */
export function FlagsFold({ chart, arts }: { chart: ChartResult; arts: readonly ArtId[] }) {
  const [lang] = useLang()
  const w = pick(W, lang).flags
  if (!arts.some((a) => ART_ANSWERS[a]?.flags)) return null
  return (
    <Fold title={w.title} note={w.note} className="read-flags">
      <FlagsBody chart={chart} arts={arts} />
    </Fold>
  )
}
