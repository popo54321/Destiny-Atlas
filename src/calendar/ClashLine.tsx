// Whose birth years a day clashes with, under the Chinese almanac on Good days (J82): the animal and the
// years, as a tear-off calendar prints them, so that parents and guests can be checked too. Never counted.
import { Solar } from 'lunar-typescript'
import { ymdOf } from '../core/time/index.ts'
import { ClashWho } from '../arts/bazi/DayPage.tsx'
import { splitGanZhi } from '../core/ganzhi/index.ts'
import type { Lang } from '../i18n/lang.ts'

export default function ClashLine({ iso, lang }: { iso: string; lang: Lang }) {
  const { year, month, day } = ymdOf(iso)
  return (
    <p className="small gd-clash">
      <ClashWho day={splitGanZhi(Solar.fromYmd(year, month, day).getLunar().getDayInGanZhi())} year={year} lang={lang} />
    </p>
  )
}
