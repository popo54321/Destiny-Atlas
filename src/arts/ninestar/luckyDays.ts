// The next strong days of the Japanese almanac for a new wallet, a lottery ticket or opening a shop
// (docs/world-2026/core/japanese.md sections 6 and 8, ROADMAP J91). No words, no React.
//
// A strong day is a 天赦日, a 己巳の日, or a date on which two lucky days meet, 大安 counted
// (media.jreast.co.jp/articles/3355 and news.mynavi.jp/article/20220617-2370636/ advise picking dates
// where they meet). A 不成就日 or 仏滅 is said to undo it, so such a date is left out; only a 天赦日
// stays in the list, with the disagreement said. Which day suits what: the same two pages and
// hugkum.sho.jp/417145. All opened 22 December 2026.
import { addDays, type YMD } from '../../core/time/index.ts'
import { dayInfo, type DayInfo, type Mark } from './almanac.ts'

export type LuckySign = '大安' | Extract<Mark, '天赦日' | '一粒万倍日' | '己巳の日' | '甲子の日' | '鬼宿日' | '寅の日' | '巳の日'>
const SIGNS: readonly LuckySign[] = ['天赦日', '己巳の日', '一粒万倍日', '甲子の日', '寅の日', '巳の日', '鬼宿日', '大安']
/** The signs that suit a new shop or any other start; the two snake days are for money. */
const STARTS: readonly LuckySign[] = ['天赦日', '一粒万倍日', '甲子の日', '寅の日', '鬼宿日', '大安']

/** What the same date has against it. */
export type Against = '不成就日' | '仏滅' | '赤口' | '三隣亡'

export interface LuckyDay {
  date: YMD
  /** Strongest first. */
  signs: LuckySign[]
  against: Against[]
  shop: boolean
}

export function luckyDay(d: DayInfo): LuckyDay | null {
  const has = (x: string) => d.rokuyo === x || (d.marks as string[]).includes(x)
  const signs = SIGNS.filter(has)
  const against = (['不成就日', '仏滅', '赤口', '三隣亡'] as const).filter(has)
  const undone = against.includes('不成就日') || against.includes('仏滅')
  if (!signs.includes('天赦日') && (undone || (signs.length < 2 && !signs.includes('己巳の日')))) return null
  return { date: d.date, signs, against, shop: signs.some((x) => STARTS.includes(x)) }
}

/** The next `count` strong days, today included. */
export function nextLuckyDays(from: YMD, count: number): LuckyDay[] {
  const out: LuckyDay[] = []
  for (let i = 0; i < 400 && out.length < count; i++) {
    const x = luckyDay(dayInfo(addDays(from, i)))
    if (x) out.push(x)
  }
  return out
}
