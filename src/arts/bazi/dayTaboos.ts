// Day rules of the Chinese almanac that can overrule its points: the month-breaking day (月破, the
// officer 破), "nothing else" (餘事勿取) and "nothing is suitable" (諸事不宜), and the days many
// families keep clear of for a wedding (歲破, 四離, 四絕, 三娘煞), which are warnings and not bans.
// Sources: 欽定協紀辨方書 卷10 for 月破 and 四離/四絕, 卷6 for how 四離/四絕 are counted; HANDOVER
// "Good days you can rely on" lists the rest.
import { Solar } from 'lunar-typescript'
import { ruleId, type Purpose } from '../../calendar/purposes.ts'
import type { Almanac } from '../../core/almanac/almanac.ts'
import { SIX_CLASH, pairKey, type Branch } from '../../core/ganzhi/index.ts'

/**
 * What 協紀辨方書 卷10 lets a 月破 day keep ("止不忌祭祀…入學解除沐浴求醫療病掃舍宇…破屋壞垣捕捉畋獵取魚"),
 * in the almanac library's words. Everything else is off, unless that day's own list names it.
 */
const BREAK_ALLOWS = new Set(['祭祀', '入学', '解除', '沐浴', '求医', '治病', '扫舍', '平治道涂', '破屋', '坏垣', '拆卸', '捕捉', '畋猎', '取渔'])

const SPLIT = new Set(['春分', '夏至', '秋分', '冬至'])
const SEVER = new Set(['立春', '立夏', '立秋', '立冬'])
/** Lunar days of 三娘煞. */
const SAN_NIANG = new Set([3, 7, 13, 18, 22, 27])

export interface WeddingWarnings {
  /** 歲破: the day's branch clashes the year's. */
  yearBreak: boolean
  /** 四離 the day before an equinox or solstice, 四絕 the day before a season begins. */
  eve: '四離' | '四絕' | null
  /** 三娘煞, a folk rule by the lunar day. */
  sanNiang: number | null
}

export interface DayRules {
  /** The almanac closes the day to this matter: 诸事不宜, with this matter not among the exceptions. */
  nothing: boolean
  /** 馀事勿取 and this matter is not on the day's list: what the list does name. */
  onlyListed: string[] | null
  /** 破 day: banned for this matter, or one of the few things it allows. */
  monthBreak: 'ban' | 'allowed' | null
  wedding: WeddingWarnings | null
}

const isWedding = (p: Purpose) => ['wedding', 'engagement'].includes(ruleId(p))

export function weddingWarnings(date: string): WeddingWarnings {
  const [y, m, d] = date.split('-').map(Number)
  const l = Solar.fromYmd(y, m, d).getLunar()
  const next = l.next(1).getJieQi()
  const lunarDay = l.getDay()
  return {
    yearBreak: SIX_CLASH.has(pairKey(l.getDayZhi() as Branch, l.getYearZhiByLiChun() as Branch)),
    eve: SPLIT.has(next) ? '四離' : SEVER.has(next) ? '四絕' : null,
    sanNiang: SAN_NIANG.has(lunarDay) ? lunarDay : null,
  }
}

export function dayRules(a: Almanac, purpose: Purpose): DayRules {
  const listed = purpose.terms.some((t) => a.yi.includes(t))
  const w = isWedding(purpose) ? weddingWarnings(a.date) : null
  return {
    nothing: a.yi.includes('诸事不宜') || (a.ji.includes('诸事不宜') && !listed),
    onlyListed: a.yi.includes('馀事勿取') && !listed ? a.yi.filter((x) => x !== '馀事勿取') : null,
    monthBreak: a.officer !== '破' ? null : listed || (purpose.terms.length > 0 && BREAK_ALLOWS.has(purpose.terms[0])) ? 'allowed' : 'ban',
    wedding: w && (w.yearBreak || w.eve || w.sanNiang) ? w : null,
  }
}
