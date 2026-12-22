// When love, money, work, study and a move come up, and the people in the chart (ROADMAP J83).
import { describe, expect, it } from 'vitest'
import { computeChart, type ChartInput } from '../../chart/engine/chart.ts'
import { baziReading } from './reading.ts'
import { plainProblems } from '../../reading/plainCheck.ts'
import { PEOPLE, peopleOf } from './people.ts'
import { firstYear, whenAll, whenOf, yearsAhead } from './when.ts'
import { starBranches } from './stars.ts'

const born = (year: number, month: number, day: number, time: [number, number] | null, gender: 'male' | 'female') =>
  computeChart({ date: { year, month, day }, time: time && { hour: time[0], minute: time[1] }, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender, useTrueSolarTime: false, ziHourRule: 'next-day' } as ChartInput)
const today = new Date('2026-12-22T05:00:00Z')
const A = born(1994, 4, 15, [9, 31], 'male')
const pillarsOf = (c: ReturnType<typeof born>) => c.pillars.map((p) => ({ key: p.key, stem: p.stem, branch: p.branch }))

/** 300 births from 1950 on, one in nine with no time. */
function* sample() {
  for (let i = 0; i < 300; i++) {
    const t = new Date(Date.UTC(1950, 0, 1) + i * 79.3 * 86_400_000)
    yield born(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate(), i % 9 ? [(i * 7) % 24, (i * 13) % 60] : null, i % 2 ? 'male' : 'female')
  }
}

describe('when', () => {
  it('gives the research’s years for love: 2035 the strongest, 2031 and 2034 an open door', () => {
    const w = whenOf(A, 'love', yearsAhead(A, 2027))
    expect(w.show.map((y) => [y.year, y.level])).toEqual([[2035, 'strong'], [2031, 'open'], [2034, 'open']])
    expect(w.show[0].signs).toEqual(['partner', 'home'])
    expect(w.show[1].signs).toEqual(['joy'])
    expect(w.all.find((y) => y.year === 2037)?.signs).toEqual(['joy'])
  })
  it('has 紅鸞 and 天喜 as the research lists them', () => {
    const of = (year: number) => pillarsOf(born(year, 6, 1, [12, 0], 'male'))
    // 1984 is a Rat year, and the animals follow in order.
    expect(Array.from({ length: 12 }, (_, i) => starBranches('紅鸞', of(1984 + i))[0]).join('')).toBe('卯寅丑子亥戌酉申未午巳辰')
    expect(starBranches('天喜', of(1984))).toEqual(['酉'])
  })
  it('starts with next year when this one is nearly over', () => {
    expect(firstYear(today)).toBe(2027)
    expect(firstYear(new Date('2026-06-01T05:00:00Z'))).toBe(2026)
    expect(firstYear(new Date('2027-01-20T05:00:00Z'))).toBe(2027)
  })
  it('never calls a year that needs care a strong one, and shows one only when nothing else is there', () => {
    for (const c of sample())
      for (const w of whenAll(c, today)) {
        for (const y of w.all) expect(y.level === 'slow').toBe(y.verdict === 'challenging')
        if (w.show.length > 1) expect(w.show.some((y) => y.level === 'slow')).toBe(false)
      }
  })
  it('gives someone under 18 study only', () => {
    expect(whenAll(born(2012, 3, 3, [8, 0], 'female'), today).map((w) => w.subject)).toEqual(['study'])
  })
})

describe('the people in the chart', () => {
  it('finds each one’s place and star', () => {
    const p = Object.fromEntries(peopleOf(A, today).map((x) => [x.key, x]))
    // 甲戌 戊辰 辛未 癸巳: 辰 and 戌 clash, so everyone at the month is argued with; the hour's 丙 stands for a man's children.
    expect([p.mother.star!.god, p.mother.tone, p.mother.peace]).toEqual(['正印', 'costs', 'clash'])
    expect([p.father.star!.stem, p.father.star!.hidden, p.father.tone]).toEqual(['乙', true, 'helps'])
    expect([p.partner.star!.god, p.partner.star!.pillar, p.partner.tone]).toEqual(['正财', 'year', 'helps'])
    expect([p.children.star!.god, p.children.place]).toEqual(['正官', 'hour'])
  })
  it('leaves a partner and children out for someone under 18', () => {
    expect(peopleOf(born(2012, 3, 3, [8, 0], 'female'), today).map((p) => p.key)).toEqual(PEOPLE.slice(0, 3))
  })
})

describe('what people read', () => {
  // Never that someone is ill, dies, leaves or is missing, never a number of children, never "don't marry" or a promise.
  const NEVER_EN = /\b(ill|illness|sick|die[sd]?|death|dead|widow\w*|divorc\w*|leave you|leaves you|lose|loss|missing|barren|infertil\w*|sons?|daughters?|pregnan\w*|bab(y|ies)|\d+ children|don’t marry|you will (meet|marry|have|get)|guarantee\w*)\b/i
  const NEVER_TH = /ป่วย|ตาย|เสียชีวิต|จากไป|หย่า|เลิกกัน|เป็นหม้าย|สูญเสีย|ไม่มีลูก|มีลูก \d|ลูกชาย|ลูกสาว|ท้อง|ตั้งครรภ์|อย่าแต่ง|แน่นอน|แน่ๆ/
  it('stays plain and kind over 300 charts in both languages', () => {
    const bad: string[] = []
    for (const c of sample())
      for (const lang of ['en', 'th'] as const) {
        const r = baziReading(c, today, lang)
        bad.push(...plainProblems(r, [], lang))
        for (const s of r.sections.filter((x) => x.id === 'when' || x.id === 'family')) {
          expect(s.rows!.length).toBeGreaterThan(0)
          for (const t of [...s.plain!, ...s.rows!.map((x) => x.text), s.note!]) if ((lang === 'en' ? NEVER_EN : NEVER_TH).test(t)) bad.push(t)
        }
      }
    expect(bad.slice(0, 10)).toEqual([])
  }, 60_000)
})
