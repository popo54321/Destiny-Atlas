// สมพงศ์ปีเกิด (ROADMAP J66): the six groups and 21 pairs against the sources (docs/world-2026/arts/
// thaimore/rules.md, section 2), the days the animal changes, and that no score ever moves.
import { describe, expect, it } from 'vitest'
import { BRANCHES, SIX_CLASH, SIX_COMBINE, pairKey } from '../../core/ganzhi/index.ts'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import { DEFAULT_FORM, formToInput } from '../../chart/formState.ts'
import { compare, matchText } from '../../match/match.ts'
import { matchAdvice } from '../../match/advice.ts'
import { PURPOSES } from '../../match/types.ts'
import { ANIMAL_TH, ANIMAL_YEAR_EN } from './animals.ts'
import { animalPair, birthYears, GROUPS, pairOf, PAIRS } from './birthYears.ts'
import { S, thaiChart } from './thai.ts'

const an = (en: string) => BRANCHES[ANIMAL_YEAR_EN.indexOf(en)]
const born = (date: string, gender: 'male' | 'female' = 'female') => gdPerson(computeChart(formToInput({ ...DEFAULT_FORM, name: date, date, time: '10:00', gender })))
const ymd = (s: string) => {
  const [year, month, day] = s.split('-').map(Number)
  return { year, month, day }
}
const by = (a: string, b: string, lang: 'en' | 'th' = 'en') => birthYears({ animal: S.yearAnimal(ymd(a)).th, birth: ymd(a) }, { animal: S.yearAnimal(ymd(b)).th, birth: ymd(b) }, lang)

describe('the groups and the pairs', () => {
  it('puts the twelve animals in the books’ groups', () => {
    const want: Record<string, string> = { Rat: 'Dm', Dragon: 'Dm', Horse: 'Df', Goat: 'Df', Ox: 'Hm', Snake: 'Hm', Rabbit: 'Hf', Pig: 'Hf', Monkey: 'Ym', Rooster: 'Ym', Tiger: 'Yf', Dog: 'Yf' }
    ANIMAL_YEAR_EN.forEach((x, i) => expect(GROUPS[i], x).toBe(want[x]))
    // The library's own order of the animals is the same.
    for (let y = 2020; y < 2032; y++) expect(ANIMAL_TH[(y - 4) % 12]).toBe(S.yearAnimal({ year: y, month: 6, day: 1 }).th)
  })
  it('has 21 lines and gives each of the 144 pairs one, whichever comes first', () => {
    expect(Object.keys(PAIRS)).toHaveLength(21)
    expect(new Set(Object.values(PAIRS).map((x) => x.th)).size).toBe(21)
    const used = new Set<string>()
    for (const x of BRANCHES)
      for (const y of BRANCHES) {
        used.add(pairOf(x, y))
        expect(PAIRS[pairOf(x, y)]).toBeTruthy()
        expect(pairOf(x, y)).toBe(pairOf(y, x))
      }
    expect(used.size).toBe(21)
  })
  it('gives the published pairs', () => {
    expect(pairOf(an('Rat'), an('Horse'))).toBe('Dm-Df') // very good in the Khmer book and the Thai list
    expect(pairOf(an('Rat'), an('Rabbit'))).toBe('Dm-Hf') // the pair the books split on
    expect(animalPair(an('Rat'), an('Rabbit'), 'en').line).toContain('One book calls this the best pair of all')
    expect(pairOf(an('Dog'), an('Rabbit'))).toBe('Yf-Hf')
  })
  it('knows the pairs the Chinese books call a clash or a harmony', () => {
    for (const x of BRANCHES)
      for (const y of BRANCHES) {
        const c = animalPair(x, y, 'en').chinese
        expect(c).toBe(SIX_CLASH.has(pairKey(x, y)) ? 'clash' : SIX_COMBINE.has(pairKey(x, y)) ? 'harmony' : null)
      }
    expect(animalPair(an('Rat'), an('Horse'), 'en').chinese).toBe('clash')
    expect(animalPair(an('Rat'), an('Ox'), 'en').chinese).toBe('harmony')
  })
})

describe('when the animal changes', () => {
  it('follows the first waxing day of month 5', () => {
    expect(S.yearAnimal({ year: 2026, month: 3, day: 18 }).th).toBe('มะเส็ง')
    expect(S.yearAnimal({ year: 2026, month: 3, day: 19 }).th).toBe('มะเมีย')
    expect(S.yearAnimal({ year: 2026, month: 4, day: 14 }).th).toBe('มะเมีย') // the palace's notice for 2569
  })
  it('adds the other ways of counting only when they give another line', () => {
    // 1 June: all three ways agree.
    expect(by('1990-06-01', '1992-06-01').others).toEqual([])
    // 18 March 2026 is still the Snake by the Thai chart and by 13 April, and the Horse by Chinese New Year.
    const y = by('2026-03-18', '1992-06-01')
    expect(y.pair).toBe('Snake and Monkey')
    expect(y.others).toHaveLength(1)
    expect(y.others[0]).toMatch(/^If you count from Chinese New Year, it is Horse and Monkey\. The old books/)
    // 10 April 2026: the Horse by the chart, still the Snake by 13 April.
    const z = by('2026-04-10', '1992-06-01', 'th')
    expect(z.pair).toBe('ปีมะเมียกับปีวอก')
    expect(z.others).toHaveLength(1)
    expect(z.others[0]).toContain('ถ้านับปีตั้งแต่ 13 เมษายน จะเป็นปีมะเส็งกับปีวอก')
    // 5 January: all three still count the year before.
    expect(by('2026-01-05', '1992-06-01').others).toEqual([])
    // Never more than two.
    for (let m = 1; m <= 4; m++) for (let d = 1; d <= 28; d += 3) expect(by(`1987-0${m}-${String(d).padStart(2, '0')}`, `1990-0${m}-15`).others.length).toBeLessThanOrEqual(2)
  })
})

describe('on the Compatibility page', () => {
  const a = born('1994-04-15')
  const b = born('1987-08-02', 'male')
  it('is there for a couple and for no other bond, and moves no score', () => {
    for (const p of PURPOSES) {
      const m = compare(a, b, p, undefined, 'en', null, ['thai'])
      expect(!!m.arts[0].years, p).toBe(p === 'love')
      if (p !== 'love') continue
      const bare = { ...m.arts[0], years: undefined }
      const pts = bare.points.reduce((s, x) => s + x.weight, 50)
      expect(m.arts[0].score).toBe(Math.max(0, Math.min(100, Math.round(pts))))
      expect(JSON.stringify([bare, m.strengths, m.cautions, m.together, matchAdvice(m, a, b, 'en')])).not.toMatch(/old books|birth years/i)
    }
  })
  it('takes the animals from the Thai chart, and works for two men or two women', () => {
    const y = compare(a, b, 'love', undefined, 'th', null, ['thai']).arts[0].years!
    expect(y.pair).toBe(`ปี${thaiChart(a.chart).animal}กับปี${thaiChart(b.chart).animal}`)
    expect(y.pair).toBe('ปีจอกับปีเถาะ')
    const same = compare(a, born('1987-08-02', 'female'), 'love', undefined, 'th', null, ['thai']).arts[0].years!
    expect(same).toEqual(y)
  })
  it('goes into the text for an AI chat, with "not counted"', () => {
    const m = compare(a, b, 'love', undefined, 'en', null, ['thai'])
    expect(matchText(m, a, b)).toMatch(/- Birth years: Dog and Rabbit\. The old books say .* Not counted in the score\./)
  })
  it('never frightens, judges or promises', () => {
    for (const x of Object.values(PAIRS)) {
      expect(x.th).not.toMatch(/เลิก|พลัดพราก|ตาย|หึง|ชาย|หญิง|ยักษ์|ทน|ให้อภัย|ตลอดไป/)
      expect(x.en).not.toMatch(/bad match|divorce|part ways|jealous|\bmale|female|giant|forgive|put up|will last/i)
    }
  })
})
