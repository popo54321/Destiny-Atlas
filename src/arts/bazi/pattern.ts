// The chart pattern (格局), set by the month branch.
import { BRANCH_INFO, STEM_INFO, TEN_GOD_EN, tenGod, type TenGod } from '../../core/ganzhi/index.ts'
import type { SimplePillar } from './pillars.ts'
import { LU, YANGREN } from './stars.ts'

// ---------- Chart pattern (格局) ----------
// The month branch sets the pattern. A hidden stem of the month branch that is
// also revealed as a stem decides it (main qi first); otherwise the main qi does.

export type OwnPattern = 'lu' | 'ren' | 'jie'

/** What a pattern's texts are filed under: the ten god, or 'jie' for a rival month. */
export type PatternKey = TenGod | 'jie'
export const patternKey = (p: Pattern): PatternKey | null => (p.own === 'jie' ? 'jie' : p.own === 'ren' ? '劫财' : p.own === 'lu' ? '比肩' : p.tenGod)

export interface Pattern {
  zh: string
  en: string
  tenGod: TenGod | null
  revealed: boolean
  /** Set when the month's main stem is the Day Master's own element: 祿 (prosperity), 刃 (blade) or 劫 (rival). */
  own?: OwnPattern
  detail: string
}

const PATTERN_ZH: Record<TenGod, string> = {
  比肩: '建祿格', 劫财: '羊刃格', 食神: '食神格', 伤官: '傷官格', 偏财: '偏財格',
  正财: '正財格', 七杀: '七殺格', 正官: '正官格', 偏印: '偏印格', 正印: '正印格',
}

const OWN: Record<OwnPattern, [string, string]> = {
  lu: ['建祿格', 'Prosperity (Jian Lu) pattern'],
  ren: ['羊刃格', 'Sword (Yang Ren) pattern'],
  jie: ['月劫格', 'Rival month (Yue Jie) pattern'],
}

export function chartPattern(pillars: SimplePillar[]): Pattern {
  const day = pillars.find((p) => p.key === 'day')!
  const month = pillars.find((p) => p.key === 'month')!
  const dm = day.stem
  const others = pillars.filter((p) => p.key !== 'day').map((p) => p.stem)
  const hidden = BRANCH_INFO[month.branch].hidden
  const mainGod = tenGod(dm, hidden[0])
  if (mainGod === '比肩' || mainGod === '劫财') {
    // 祿 and 刃 come from the same tables as the stars. A blade month is for yang stems only, so 乙 in
    // 寅 is a rival month (月劫), as is an Earth stem in a storage month that is neither.
    const own: OwnPattern = LU[dm] === month.branch ? 'lu' : STEM_INFO[dm].polarity === 'Yang' && YANGREN[dm] === month.branch ? 'ren' : 'jie'
    const [zh, en] = OWN[own]
    return { zh, en, tenGod: mainGod, revealed: false, own, detail: `The month branch ${month.branch} holds the Day Master's own element, so the pattern is ${zh}.` }
  }
  const revealed = hidden.find((h) => others.includes(h) && !['比肩', '劫财'].includes(tenGod(dm, h)))
  const stem = revealed ?? hidden[0]
  const g = tenGod(dm, stem)
  return {
    zh: PATTERN_ZH[g],
    en: `${TEN_GOD_EN[g]} pattern`,
    tenGod: g,
    revealed: !!revealed,
    detail: revealed
      ? `${stem} in the month branch ${month.branch} is revealed as a stem, so the chart takes the ${TEN_GOD_EN[g]} pattern (${PATTERN_ZH[g]}).`
      : `No month-branch stem is revealed, so the main qi ${stem} gives the ${TEN_GOD_EN[g]} pattern (${PATTERN_ZH[g]}).`,
  }
}
