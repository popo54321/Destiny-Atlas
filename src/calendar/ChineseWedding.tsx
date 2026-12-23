// What Chinese families also look at for a wedding, on the Good days page (J82): the months chosen by the
// bride's birth animal, and whether a day clashes with a parent's animal. Told only: no day is counted,
// marked or left out for either.
import { useState } from 'react'
import { Solar } from 'lunar-typescript'
import { ymdOf } from '../core/time/index.ts'
import { BRIDE_MONTHS, brideMonths } from '../arts/bazi/brideMonths.ts'
import { BAZI_WORDS } from '../arts/bazi/words.ts'
import { BRANCHES, SIX_CLASH, pairKey, type Branch } from '../core/ganzhi/index.ts'
import { shortDate } from '../i18n/dates.ts'
import { pick, type Lang } from '../i18n/lang.ts'
import { CHINESE_WEDDING_WORDS } from './chineseWeddingWords.ts'

export interface Bride {
  name: string
  animal: Branch
}

const branchOf = (iso: string) => {
  const { year, month, day } = ymdOf(iso)
  return Solar.fromYmd(year, month, day).getLunar().getDayZhi()
}

export default function ChineseWedding({ brides, from, days, lang }: { /** The women the days are read for. */ brides: Bride[]; /** The first day searched. */ from: string; /** The good days found. */ days: string[]; lang: Lang }) {
  const w = pick(CHINESE_WEDDING_WORDS, lang)
  const animals = BAZI_WORDS[lang].animal
  const [parents, setParents] = useState<Branch[]>([])
  const toggle = (b: Branch) => setParents(parents.includes(b) ? parents.filter((x) => x !== b) : [...parents, b])
  return (
    <>
      <h4>{w.monthTitle}</h4>
      <p>{w.monthWhat}</p>
      <ul>
        {brides.length
          ? brides.map((b) => (
              <li key={b.name}>
                {w.bride(b.name, animals[b.animal], brideMonths(b.animal, from).map((m) => w.month(m.month, shortDate(m.from, lang), shortDate(m.to, lang))))}
              </li>
            ))
          : BRIDE_MONTHS.map((x) => <li key={x.months[0]}>{w.pair(x.animals.map((a) => animals[a]), x.months)}</li>)}
      </ul>
      <h4>{w.parentTitle}</h4>
      <p>{w.parentHelp}</p>
      <div className="gd-animals" data-no-ask>
        {BRANCHES.map((b) => (
          <button key={b} type="button" className={`person-chip${parents.includes(b) ? ' active' : ''}`} aria-pressed={parents.includes(b)} onClick={() => toggle(b)}>
            {animals[b]}
          </button>
        ))}
      </div>
      <div role="status">
        {parents.map((b) => {
          const hit = days.filter((iso) => SIX_CLASH.has(pairKey(branchOf(iso), b)))
          return <p key={b}>{hit.length ? w.clash(animals[b], hit.map((iso) => shortDate(iso, lang))) : w.clear(animals[b])}</p>
        })}
      </div>
    </>
  )
}
