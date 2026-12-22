// The jewelled-elephant rhyme on Today and in the Calendar's day panel (ROADMAP J66): one closed row, a
// small picture in words for the day of the Thai moon. It has no part in the day's rating.
import type { ArtDay, YMD } from '../../calendar/gooddays/types.ts'
import { safeOr } from '../../core/text/index.ts'
import { pick, tr } from '../../i18n/lang.ts'
import { thatDay } from '../../i18n/thatDay.ts'
import { moonRhyme } from '../../arts/thaiRules.ts'
import './setout.css'
import { AskAi } from '../../shared/askai/AskAi.tsx'

const W = {
  en: { title: 'Today’s elephant rhyme', note: 'From an old rhyme for remembering good days (ไชยฤกษ์). It has no part in the day’s rating.' },
  th: { title: 'ช้างแก้ววันนี้', note: 'จากตำราไชยฤกษ์ คำกลอนเก่าที่ใช้จำวันดี ไม่เกี่ยวกับคะแนนของวัน' },
}

export default function MoonRhyme({ date, thai, today }: { date: YMD; /** The page's own Thai reading of the day. */ thai: ArtDay; today: boolean }) {
  const r = safeOr(() => moonRhyme(date, thai.grade !== 'Avoid' && !thai.bans?.length), null)
  if (!r) return null
  const about = (s: string) => (today ? s : thatDay(s))
  const w = pick(W)
  return (
    <details className="moon-rhyme" data-ask>
      <summary>
        <h3>
          <span aria-hidden="true">🐘</span> {about(w.title)}
        </h3>
      </summary>
      <p className="small muted">{tr(r.date)}</p>
      {r.picture && (
        <p>
          <b>{tr(r.picture)}</b>
        </p>
      )}
      {r.then && <p>{about(tr(r.then))}</p>}
      <p className="small muted">
        {r.old && `${r.old} · `}
        {w.note}
      </p>
      <AskAi title={about(w.title)} people={[]} />
    </details>
  )
}
