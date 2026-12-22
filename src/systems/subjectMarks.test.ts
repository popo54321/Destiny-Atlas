// An art's mark ("Goes well", "Needs care") and its plain sentences must never point opposite ways
// (J37). The marks come from the arts' own scores (subjectTone.ts); this test reads the finished
// English sentences instead, with word patterns of its own, so one slip cannot hide the other.
import { describe, expect, it } from 'vitest'
import { computeChart } from '../chart/engine/chart.ts'
import type { ArtId } from '../arts/ids.ts'
import { subjectReader, SUBJECTS, type Ease } from './subjects.ts'

const ALL: ArtId[] = ['bazi', 'ziwei', 'flyingstars', 'ninestar', 'saju', 'thai', 'vedic', 'western', 'numerology']

const GOOD =
  /good support|well supported|well placed|strong point|backs? you up|tends? to go well|natural harmony|fairly settled|brings? out the best|warm and easy|easy to get on|kind and relaxed|kind and helpful|helpful and stable|(are|parents and seniors are|siblings and peers are) helpful|supportive and protective|help one another|source of security|bring joy|comes more easily|generally comfortable|comfortable home|warmth and gain|noticed and rewarded|home ground|good basic stamina|bounce back well|calm sign|no part of the body stands out|manage money well|well behaved|well mannered|signs? of building wealth|opportunity and good feeling|steady partner who|nurturing, supportive|good at running a home|at its best brings/i
const CARE =
  /asks? for (patience|care|a little|steady|regular)|asks? a lot|needs? (care|patience|softness|steadiness|effort|looking after|a reserve)|but need a reserve|loyalty needs|patience (helps|and)|need patience|stormy|friction|under some strain|strained|may (sometimes )?compete|competition|rivalry|come between|uneven|rise and fall(?! together)|comes and goes|go as fast|misunderstanding|disagreement|differences|distant(?! places)|are strict|(feel|be) intense|worry|tension builds|on empty|take care|watch (out|for|comfort)|slow down|conscious effort|real give and take|keep money matters clear|kind words matter|above board|avoid|changeable|a lesson|big changes|need firm|give each other room|build your skills and support first|flag a fiery streak|say it out loud/i
/** The theme after "when it comes to" names what the pillar is about, and is no verdict. */
const plain = (t: string) => t.replace(/(when it comes to|Its theme is) [^.]*/g, '')

export function pointsApart(ease: Ease, say: string[]): boolean {
  const text = say.map(plain).join(' ')
  return ease === 'easy' ? CARE.test(text) : ease === 'care' ? GOOD.test(text) : false
}

describe('marks and sentences', () => {
  it('knows an opposite pair when it sees one', () => {
    expect(pointsApart('easy', ['Love needs softness: with a strong-willed partner, give each other room and avoid power struggles.'])).toBe(true)
    expect(pointsApart('care', ['Relations with parents are kind and relaxed.'])).toBe(true)
    expect(pointsApart('mixed', ['Love needs softness.'])).toBe(false)
    expect(pointsApart('easy', ['This chart gives good support to money.'])).toBe(false)
  })

  // 300 births in ten parts: in one test they took 50 seconds of work, and ran past the time limit on a busy computer (ROADMAP J74).
  let marked = 0
  let births = 0
  it.each([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])('never point opposite ways, over 300 births, five subjects and all nine arts: part %i', (part) => {
    const apart: Record<string, number> = {}
    const examples: string[] = []
    for (let k = part * 30; k < part * 30 + 30; k++) {
      births++
      const t = new Date(Date.UTC(1950, 0, 3) + k * 81.83 * 86400000)
      const chart = computeChart({
        date: { year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate() },
        time: k % 8 ? { hour: (k * 7) % 24, minute: (k * 13) % 60 } : null,
        timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender: k % 2 ? 'male' : 'female', useTrueSolarTime: false, ziHourRule: 'next-day',
      })
      const read = subjectReader(chart, { today: new Date('2026-12-22T05:00:00Z') })
      for (const s of SUBJECTS)
        for (const a of read(s, ALL).arts) {
          if (!a.ease) continue
          marked++
          if (!pointsApart(a.ease, a.say)) continue
          apart[`${a.art} ${s}`] = (apart[`${a.art} ${s}`] ?? 0) + 1
          if (examples.length < 12) examples.push(`${a.art} ${s} ${a.ease}: ${a.say.join(' ')}`)
        }
    }
    expect(apart, examples.join('\n')).toEqual({})
  }, 120_000)
  it('read enough marks in those births to mean something', () => {
    expect(births).toBe(300)
    expect(marked).toBeGreaterThan(6000)
  })
})
