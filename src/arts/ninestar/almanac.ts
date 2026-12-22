// The Japanese almanac day (暦注): the old-calendar date and 六曜, the lucky and unlucky days
// printed in Japanese calendars, the twelve day officers and the no-digging spells. Every page that
// prints a Japanese traditional date or a 六曜 reads it from here (HANDOVER, "Japanese lucky days").
//
// Everything is worked out in Japan's time (core/lunisolar, UTC+9). 六曜 and 不成就日 go by the lunar
// month; 天赦日, 一粒万倍日, 三隣亡 and 十二直 go by the solar month, and the whole day a solar term
// falls on already belongs to the new month, as printed almanacs count it.
//
// Rules: National Diet Library, 日本の暦 (ndl.go.jp/koyomi/chapter3/s3, s4 and s6), and 暦注計算 at
// こよみのページ (koyomi8.com/sub/rekicyuu.html), whose tables for 2025, 2026 and 2027 the tests match.
import { STEMS, BRANCHES } from '../../core/ganzhi/index.ts'
import { UTC9, dayNumber, sexagenaryDay } from '../../core/lunisolar/index.ts'
import { japaneseDayStar, type Star } from '../../core/luoshu/index.ts'
import { daysInMonth, type YMD } from '../../core/time/index.ts'

export const ROKUYO = ['大安', '赤口', '先勝', '友引', '先負', '仏滅'] as const
export type Rokuyo = (typeof ROKUYO)[number]

/** The single lucky and unlucky days, the most telling first: the day cells show the first three. */
export const MARKS = ['天赦日', '不成就日', '一粒万倍日', '己巳の日', '甲子の日', '鬼宿日', '三隣亡', '寅の日', '巳の日'] as const
export type Mark = (typeof MARKS)[number]

/** Spells of several days: the direction god away in heaven, and the spells when the ground is left alone. */
export type Spell = '天一天上' | '大犯土' | '小犯土' | '土用'

/** The twelve day officers (十二直), from the day whose branch is the solar month's own. */
export const CHOKU = ['建', '除', '満', '平', '定', '執', '破', '危', '成', '収', '開', '閉'] as const
export type Choku = (typeof CHOKU)[number]

export interface DayInfo {
  date: YMD
  star: Star
  rokuyo: Rokuyo
  ganzhi: string
  monthBranch: string
  /** The old-calendar date (旧暦). */
  lunar: { month: number; day: number; leap: boolean }
  marks: Mark[]
  spells: Spell[]
  choku: Choku
}

/** 一粒万倍日: the two day branches of each solar month. */
const ICHIRYU: Record<string, string> = { 寅: '丑午', 卯: '酉寅', 辰: '子卯', 巳: '卯辰', 午: '巳午', 未: '酉午', 申: '子未', 酉: '卯申', 戌: '午酉', 亥: '酉戌', 子: '亥子', 丑: '卯子' }
/** 不成就日: the days of lunar months 1 and 7, 2 and 8, and so on. */
const FUJOJU: number[][] = [[3, 11, 19, 27], [2, 10, 18, 26], [1, 9, 17, 25], [4, 12, 20, 28], [5, 13, 21, 29], [6, 14, 22, 30]]
const TENSHA: Record<string, string> = { 寅: '戊寅', 卯: '戊寅', 辰: '戊寅', 巳: '甲午', 午: '甲午', 未: '甲午', 申: '戊申', 酉: '戊申', 戌: '戊申', 亥: '甲子', 子: '甲子', 丑: '甲子' }
const SANRINBO: Record<string, string> = { 寅: '亥', 巳: '亥', 申: '亥', 亥: '亥', 卯: '寅', 午: '寅', 酉: '寅', 子: '寅', 辰: '午', 未: '午', 戌: '午', 丑: '午' }

/**
 * 土用, the 18 or so days before each new season: the term that ends it (立春, 立夏, 立秋, 立冬 as
 * core/lunisolar numbers them), the Sun's longitude at its start, and the day branches of its
 * 間日, the days off when the earth god is away and digging is allowed (koyomi8.com/sub/doyou.html).
 */
const DOYO = [
  { ends: 2, from: 297, off: '寅卯巳' },
  { ends: 8, from: 27, off: '巳午酉' },
  { ends: 14, from: 117, off: '卯辰申' },
  { ends: 20, from: 207, off: '未酉亥' },
]
const doyoCache = new Map<number, { start: number; end: number; off: string }[]>()
function doyo(year: number) {
  let v = doyoCache.get(year)
  if (!v) {
    const first = dayNumber(year, 1, 1)
    v = DOYO.map(({ ends, from, off }) => {
      const end = UTC9.terms(year).find((t) => t.index === ends && t.day >= first)!.day
      return { start: UTC9.sunDay(from, end - 25), end, off }
    })
    doyoCache.set(year, v)
  }
  return v
}

/** 鬼宿日: one day in 28, always a Friday. 1 January 2027 was one. */
const KISHUKU = dayNumber(2027, 1, 1)

export function dayInfo(d: YMD): DayInfo {
  const n = dayNumber(d.year, d.month, d.day)
  const i = sexagenaryDay(n)
  const br = BRANCHES[i % 12]
  const gz = `${STEMS[i % 10]}${br}`
  const { month: lm, day: ld, leap } = UTC9.lunarDate(d)
  const mb = UTC9.solarMonth(d).branch
  const on: Record<Mark, boolean> = {
    天赦日: TENSHA[mb] === gz,
    不成就日: FUJOJU[(lm - 1) % 6].includes(ld),
    一粒万倍日: ICHIRYU[mb].includes(br),
    己巳の日: gz === '己巳',
    甲子の日: gz === '甲子',
    鬼宿日: (n - KISHUKU) % 28 === 0,
    三隣亡: SANRINBO[mb] === br,
    寅の日: br === '寅',
    巳の日: br === '巳' && gz !== '己巳',
  }
  const spells: Spell[] = []
  if (i >= 29 && i <= 44) spells.push('天一天上') // 癸巳 to 戊申
  if (i >= 6 && i <= 12) spells.push('大犯土') // 庚午 to 丙子
  if (i >= 14 && i <= 20) spells.push('小犯土') // 戊寅 to 甲申
  if (doyo(d.year).some((x) => n >= x.start && n < x.end && !x.off.includes(br))) spells.push('土用')
  return {
    date: d,
    star: japaneseDayStar(d),
    rokuyo: ROKUYO[(lm + ld) % 6],
    ganzhi: gz,
    monthBranch: mb,
    lunar: { month: lm, day: ld, leap },
    marks: MARKS.filter((m) => on[m]),
    spells,
    choku: CHOKU[(BRANCHES.indexOf(br) - BRANCHES.indexOf(mb) + 12) % 12],
  }
}

export const nineStarMonth = (year: number, month: number): DayInfo[] =>
  Array.from({ length: daysInMonth(year, month) }, (_, i) => dayInfo({ year, month, day: i + 1 }))
