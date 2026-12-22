// What the nine visiting stars of a year or a month bring to each part of a home, in plain words
// first, with the star itself as a small note. With a home's chart, what they meet there counts too.
import type { Star } from '../../core/luoshu/index.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import type { NatalChart, Overlay, Palace } from './flyingstars.ts'
import { visitKinds } from './home.ts'
import { PLAIN_FS_VIEW } from './plainView.ts'
import { STAR_FS } from './texts.ts'
import { FLYINGSTARS_WORDS } from './words.ts'

const ORDER: Palace[] = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW', 'C']

export function VisitList({ overlay, now, chart = null }: { overlay: Overlay; now: Star; chart?: NatalChart | null }) {
  const [lang] = useLang()
  const pv = PLAIN_FS_VIEW[lang]
  const P = pick(FLYINGSTARS_WORDS, lang).palace
  const kind = overlay.solarMonth ? 'month' : 'year'
  return (
    <ul className="fs-visits small">
      {ORDER.map((p) => {
        const star = overlay.board[p]
        const notes = visitKinds(chart, p, star, now, overlay.afflictions, kind).map((k) => pv.visit[k](kind))
        return (
          <li key={p}>
            <b>{p === 'C' ? pv.centre : P[p]}</b>: {notes.join(lang === 'th' ? ' · ' : '; ')}{' '}
            <span className="fs-term">
              {kind === 'year' ? pv.yearStar(star) : pv.monthStar(star)} <span className="cn">{STAR_FS[star].zh.slice(0, 2)}</span>
            </span>
          </li>
        )
      })}
    </ul>
  )
}
