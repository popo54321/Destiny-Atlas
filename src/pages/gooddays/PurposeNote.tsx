import type { ArtId } from '../../arts/ids.ts'
import { purposeById, type Purpose } from '../../calendar/purposes.ts'
import { activityWord } from '../../core/almanac/almanac.ts'
import type { Lang } from '../../i18n/lang.ts'
import { thaiList } from '../../i18n/thai.ts'

/** What the chosen purpose is judged by: the almanac's own words for it, and the broader purpose other arts fall back on. */
export default function PurposeNote({ purpose, lang, arts }: { purpose: Purpose; lang: Lang; arts: readonly ArtId[] }) {
  const base = purpose.base ? purposeById(purpose.base) : undefined
  // Only the Chinese almanac looks these words up, so they show only when it is read (ROADMAP J22).
  const terms = arts.includes('bazi') ? purpose.terms : []
  if (!terms.length && !base && !purpose.note) return null
  if (lang === 'th')
    return (
      <p className="small muted">
        {purpose.note && <>{purpose.note.th} </>}
        {terms.length > 0 && (
          <>
            ปฏิทินจีนดูว่าวันนั้นขึ้นว่าเหมาะกับ{thaiList(terms.map((t) => activityWord(t, lang)))}หรือไม่ <span className="gd-term-inline">{terms.join(' ')}</span>{' '}
          </>
        )}
        {base && <>ศาสตร์ที่ไม่มีหลักของตัวเองสำหรับเรื่องนี้ จะใช้หลักของเรื่อง “{base.th}”</>}
      </p>
    )
  return (
    <p className="small muted">
      {purpose.note && <>{purpose.note.en} </>}
      {terms.length > 0 && (
        <>
          The Chinese almanac looks for days it marks good for {terms.map((t) => activityWord(t).toLowerCase()).join(', ')}.{' '}
          <span className="gd-term-inline">{terms.join(' ')}</span>{' '}
        </>
      )}
      {base && <>Arts with no rule of their own for it use their rules for {base.en.toLowerCase()}.</>}
    </p>
  )
}
