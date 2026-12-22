// The day star (日家九星) and the 60-day count, for the daily Lo Shu board. No React.
import { A } from '../../astro/ephemeris.ts'
import { dateAtOffset, type YMD } from '../time/index.ts'
import { wrap, type Star } from './board.ts'

const jdn = (d: YMD) => Math.floor(Date.UTC(d.year, d.month - 1, d.day) / 86400000) + 2440588

function jstJdn(date: Date) {
  const t = dateAtOffset(date.getTime(), 9)
  return jdn({ year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate() })
}
function nearestJiazi(j: number) {
  const off = (((j + 49) % 60) + 60) % 60
  return off <= 30 ? j - off : j - off + 60
}
const switchCache = new Map<number, { jdn: number; yang: boolean }[]>()
function switches(year: number) {
  let s = switchCache.get(year)
  if (!s) {
    const seasons = A.Seasons(year)
    s = [
      { jdn: nearestJiazi(jstJdn(seasons.jun_solstice.date)), yang: false },
      { jdn: nearestJiazi(jstJdn(seasons.dec_solstice.date)), yang: true },
    ]
    switchCache.set(year, s)
  }
  return s
}

/**
 * The day star as Chinese feng shui counts it (日家紫白), for Flying Stars. Nine Star Ki has its own
 * rule for the long gaps (`japaneseDayStar`): no Chinese source we opened gives one.
 * Rising from 1 after the 甲子 day nearest the winter solstice, falling from 9 after the one nearest the summer solstice.
 */
export function dayStar(d: YMD): Star {
  const j = jdn(d)
  const pts = [...switches(d.year - 1), ...switches(d.year), ...switches(d.year + 1)].filter((p) => p.jdn <= j)
  const p = pts.reduce((a, b) => (b.jdn > a.jdn ? b : a))
  const n = j - p.jdn
  return p.yang ? wrap(1 + n) : wrap(9 - n)
}

/** The 甲子 day a solstice turns the count at: the one on or before a 甲子 to 癸巳 solstice, the next one from 甲午 on. */
function turningJiazi(j: number) {
  const off = (((j + 49) % 60) + 60) % 60
  return off < 30 ? j - off : j - off + 60
}
interface Turn {
  jdn: number
  yang: boolean
  star: Star
}
const turnCache = new Map<number, Turn[]>()
/**
 * The days the Japanese count turns, by the solstices of a year. Two switches are 180 or 240 days
 * apart. At the end of a gap of 240, the turn comes 30 days early, on the 甲午 day: up from 7 in winter,
 * down from 3 in summer, so that star falls on two days running and the count meets 1 or 9 on the
 * 甲子 day by itself.
 */
function turns(year: number): Turn[] {
  let t = turnCache.get(year)
  if (!t) {
    const before = turningJiazi(jstJdn(A.Seasons(year - 1).dec_solstice.date))
    const seasons = A.Seasons(year)
    const summer = turningJiazi(jstJdn(seasons.jun_solstice.date))
    const winter = turningJiazi(jstJdn(seasons.dec_solstice.date))
    t = [
      summer - before > 180 ? { jdn: summer - 30, yang: false, star: 3 } : { jdn: summer, yang: false, star: 9 },
      winter - summer > 180 ? { jdn: winter - 30, yang: true, star: 7 } : { jdn: winter, yang: true, star: 1 },
    ]
    turnCache.set(year, t)
  }
  return t
}

/**
 * The day star of Japanese almanacs (日家九星), with the leap (閏) they put in every 11 or 12 years.
 * Rule: koyomi8.com/doc/mlwa/201912170.html and curanzsounds.com/kyusei/rules, which agree. Some
 * teachers put the leap of June 2020 in winter 2019, and a few leaps before 1952 half a year away.
 */
export function japaneseDayStar(d: YMD): Star {
  const j = jdn(d)
  const p = [...turns(d.year - 1), ...turns(d.year)].filter((x) => x.jdn <= j).pop()!
  return wrap(p.star + (p.yang ? j - p.jdn : p.jdn - j))
}
