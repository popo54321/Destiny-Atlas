// Birth, ten years and year read together, the year's own boxes and moving stars, and areas with their
// trines (J84, docs/world-2026/core/ziwei-fengshui.md, rules 3 to 5).
import { describe, expect, it } from 'vitest'
import { computeChart } from '../../chart/engine/chart.ts'
import { BRANCHES, type Branch, type Stem } from '../../core/ganzhi/index.ts'
import { areaText, readArea } from './areas.ts'
import { AREA_EN, PAIR_TONE } from './areaWords.ts'
import { AREA_TH } from './areaWords.th.ts'
import { PALACE_NAMES, palaceOf, ziweiChart, type ZiweiChart } from './chart.ts'
import { periodFor } from './flow.ts'
import { decadeOverlaps, decadeStem, halfOf, judgeYear, movingStars, overlaps, wordTone, yearArea, yearAreas, yearBox } from './layers.ts'
import { LAYER_EN } from './layerWords.ts'
import { LAYER_TH } from './layerWords.th.ts'
import { meetLines, yearAreaFacts, ziweiReading } from './reading.ts'
import { EN } from './words.ts'
import { TH } from './words.th.ts'

const today = new Date('2026-12-22T05:00:00Z')
const born = (year: number, month: number, day: number, hour: number, minute: number, gender: 'male' | 'female'): ZiweiChart =>
  ziweiChart(computeChart({ date: { year, month, day }, time: { hour, minute }, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender, useTrueSolarTime: false, ziHourRule: 'next-day' }))!
const testPerson = born(1994, 4, 15, 9, 31, 'male')
const w1965 = born(1965, 8, 20, 23, 40, 'female')
const w2001 = born(2001, 6, 10, 14, 5, 'female')
const met = (c: ZiweiChart, y: number) => overlaps(c, periodFor(c, y)).map((o) => `${o.id} ${c.palaces[o.pos].name}`)
const many = (n: number) => Array.from({ length: n }, (_, i) => {
  const t = new Date(Date.UTC(1950, 0, 1) + i * 73 * 86400000)
  return born(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate(), (i * 7) % 24, (i * 13) % 60, i % 2 ? 'male' : 'female')
})

describe('birth, ten years and year', () => {
  it('finds where they meet, for the research’s own cases', () => {
    expect(met(testPerson, 2027)).toEqual(['doubleLu 交友', 'doubleJi 疾厄'])
    expect(met(testPerson, 2026)).toEqual(['jiOnLu 遷移'])
    for (let y = 2023; y <= 2032; y++) expect(met(w2001, y), String(y)).toContain('jiOnJi 官祿')
    // The thing she is luckiest in is the thing under strain for ten years.
    const stem = decadeStem(w1965, periodFor(w1965, 2026))!
    expect(decadeOverlaps(w1965, stem).map((o) => `${o.id} ${w1965.palaces[o.pos].name}`)).toEqual(['jiOnLu 官祿'])
  })
  it('opens next year with the double luck and the double snag', () => {
    const next = ziweiReading(testPerson, today).sections.find((s) => s.id === 'nextyear')!
    expect(next.plain![1]).toContain('good luck comes twice in friends, colleagues')
    expect(next.plain![1]).toContain('snag comes twice in health and energy')
  })
  it('gives every line of the table its word, and none of them more than about 40% of years', () => {
    const n: Record<string, number> = {}
    let all = 0
    for (const c of many(300)) for (let y = 2026; y < 2036; y++) {
      const v = judgeYear(c, periodFor(c, y))
      n[v.word] = (n[v.word] ?? 0) + 1
      all++
      const want = { 大吉: 'good', 吉: 'good', 小吉: 'good', 平運: 'mixed', 小凶: 'hard', 凶: 'hard', 大凶: 'hard' }[v.term]
      expect(wordTone(v.word)).toBe(want)
      expect(v.year === 'hard' && wordTone(v.word) === 'good').toBe(false)
    }
    expect(Object.keys(n).sort()).toEqual(Object.keys(LAYER_EN.word).sort())
    for (const [k, x] of Object.entries(n)) expect(x / all, k).toBeLessThan(0.41)
  })
  it('never shows the old names for a hard year', () => {
    for (const c of many(120)) for (const lang of ['en', 'th'] as const) expect(JSON.stringify(ziweiReading(c, today, lang))).not.toContain('凶')
  })
  it('has no ten-year layer in childhood', () => {
    const baby = born(2025, 6, 1, 14, 0, 'female')
    const per = periodFor(baby, 2026)
    expect(per.decade?.childhood).toBe(true)
    expect(judgeYear(baby, per).ten).toBeNull()
    expect(overlaps(baby, per).some((o) => o.id.startsWith('double'))).toBe(false)
  })
  it('names a half only when the stars are of one side', () => {
    // 1994: 天機 (south) alone in 父母; 紫微 (both) with 破軍 in 福德.
    expect(halfOf(testPerson, palaceOf(testPerson, '父母').pos)).toBe('second')
    expect(halfOf(testPerson, palaceOf(testPerson, '福德').pos)).toBeNull()
  })
  it('never says one area twice, or luck and a snag of it in two lines', () => {
    for (const c of many(200)) for (let y = 2026; y < 2030; y++) {
      const per = periodFor(c, y)
      const lines = meetLines(c, per, EN)
      expect(lines.length).toBeGreaterThan(0)
      for (const n of PALACE_NAMES) {
        const area = n === '命宮' ? 'your own plans' : EN.plainArea[n].area
        const re = new RegExp(`(twice in|lucky with|about|both in|comes through|carefully with) ${area}[,.:]`)
        // The snag's own line may follow the one on the luck it holds up from across.
        expect(lines.filter((l) => re.test(l)).length, `${y} ${lines.join(' | ')}`).toBeLessThanOrEqual(1)
      }
      expect(meetLines(c, per, TH).join(' ')).not.toMatch(/[A-Za-z]|เรื่องเรื่อง|ปีนี้/)
    }
  })
})

describe('the year’s own twelve boxes', () => {
  it('counts anticlockwise from the year’s branch', () => {
    const per = periodFor(testPerson, 2027)
    expect(BRANCHES[yearBox(per, '命宮')]).toBe('未')
    expect(BRANCHES[yearBox(per, '兄弟')]).toBe('午')
    expect(BRANCHES[yearBox(per, '夫妻')]).toBe('巳')
  })
  it('places the moving stars as iztro 2.7.1 does, for all sixty years', () => {
    const names = ['流祿', '流羊', '流陀', '流魁', '流鉞', '流昌', '流曲', '流馬', '流鸞', '流喜'] as const
    expect(Object.keys(IZTRO)).toHaveLength(60)
    for (const [gz, want] of Object.entries(IZTRO)) {
      const at = movingStars(gz[0] as Stem, gz[1] as Branch)
      expect(names.map((s) => BRANCHES[at[s]]).join(''), gz).toBe(want)
    }
  })
  it('never calls an area good when the year’s snag is on it, or hard when its luck is', () => {
    const seen = new Set<string>()
    for (const c of many(200)) for (let y = 2026; y < 2030; y++) {
      const per = periodFor(c, y)
      for (const a of yearAreas(c, per)) {
        seen.add(a.mark)
        const natal = palaceOf(c, a.name).pos
        if (per.yearHua[3].pos === natal) expect(a.mark).not.toMatch(/^(good|fairly|quiet)$/)
        if (per.yearHua[0].pos === natal) expect(a.mark).not.toMatch(/^(care|slow|quiet)$/)
        if (a.mark === 'mixed') expect(a.good.length && a.bad.length).toBeTruthy()
        if (a.mark === 'good') expect(a.good.length).toBeGreaterThan(0)
        if (a.mark === 'care') expect(a.bad.length).toBeGreaterThan(0)
        if (a.name === '疾厄') expect(a.bad.filter((f) => f !== 'rest')).toEqual([])
        for (const w of [EN, TH]) expect(yearAreaFacts(a, w)).not.toMatch(/undefined/)
      }
    }
    expect([...seen].sort()).toEqual(['care', 'fairly', 'good', 'mixed', 'quiet', 'slow'])
  })
  it('gives love, work and money a line for this year and for next', () => {
    const s = ziweiReading(testPerson, today).sections.find((x) => x.id === 'yearareas')!
    expect(s.plain).toHaveLength(3)
    for (const [i, start] of ['In love', 'At work', 'With money'].entries()) expect(s.plain![i]).toMatch(new RegExp(`^${start}, this year .+\\. Next year .+\\.$`))
    expect(s.bullets).toHaveLength(24)
    expect(yearArea(testPerson, periodFor(testPerson, 2026), '財帛').mark).toBe('good')
  })
})

describe('areas with the boxes that reach them', () => {
  it('has a two-star text for every pair, in both languages, for love, work and money', () => {
    const pairs = Object.keys(EN.pair)
    expect(pairs).toHaveLength(24)
    for (const p of pairs) {
      expect(PAIR_TONE[p], p).toBeDefined()
      for (const a of ['夫妻', '官祿', '財帛'] as const) {
        expect(AREA_EN.pair[p]?.[a], `${p} ${a}`).toMatch(/\.$/)
        expect(AREA_TH.pair[p]?.[a], `${p} ${a}`).toMatch(/^[ก-๛ ]+$/)
      }
    }
    const texts = pairs.flatMap((p) => Object.values(AREA_EN.pair[p]))
    expect(new Set(texts).size).toBe(texts.length)
  })
  it('joins 武曲 and 七殺 in love into one answer', () => {
    expect(readArea(testPerson, palaceOf(testPerson, '夫妻'), EN).like).toBe('You are drawn to capable, strong-minded people, so agree early who decides what.')
  })
  it('reads every box of many charts, and keeps health to rest and habits', () => {
    for (const c of many(200)) for (const n of PALACE_NAMES) {
      const p = palaceOf(c, n)
      for (const w of [EN, TH]) expect(areaText(c, p, w)).not.toMatch(/undefined/)
      if (n === '疾厄') expect(readArea(c, p, EN).weigh).toBe('')
    }
  })
  it('does not say one thing three times over love, work and money', () => {
    for (const c of many(200)) {
      const plain = ziweiReading(c, today).sections.find((s) => s.id === 'areas')!.plain!
      const said = plain.flatMap((t) => [...Object.values(AREA_EN.help), ...Object.values(AREA_EN.snag)].filter((x) => t.includes(` is ${x}`)))
      expect(new Set(said).size, plain.join('\n')).toBe(said.length)
    }
  })
  it('has every layer word in Thai letters', () => {
    for (const n of PALACE_NAMES) expect(LAYER_TH.careDo[n]).toMatch(/^[ก-๛ ]+$/)
    for (const x of [LAYER_TH.word, LAYER_TH.wordShort, LAYER_TH.mark, LAYER_TH.lead, LAYER_TH.fact]) for (const t of Object.values(x)) expect(t).toMatch(/^[ก-๛ ]+$/)
  })
})

/** iztro 2.7.1, horoscope().yearly.stars, one year of each pair from 1984 to 2043, in the order of the test. */
const IZTRO: Record<string, string> = {
  '甲子': '寅卯丑丑未巳酉寅卯酉',
  '乙丑': '卯辰寅子申午申亥寅申',
  '丙寅': '巳午辰亥酉申午申丑未',
  '丁卯': '午未巳亥酉酉巳巳子午',
  '戊辰': '巳午辰丑未申午寅亥巳',
  '己巳': '午未巳子申酉巳亥戌辰',
  '庚午': '申酉未丑未亥卯申酉卯',
  '辛未': '酉戌申午寅子寅巳申寅',
  '壬申': '亥子戌卯巳寅子寅未丑',
  '癸酉': '子丑亥卯巳卯亥亥午子',
  '甲戌': '寅卯丑丑未巳酉申巳亥',
  '乙亥': '卯辰寅子申午申巳辰戌',
  '丙子': '巳午辰亥酉申午寅卯酉',
  '丁丑': '午未巳亥酉酉巳亥寅申',
  '戊寅': '巳午辰丑未申午申丑未',
  '己卯': '午未巳子申酉巳巳子午',
  '庚辰': '申酉未丑未亥卯寅亥巳',
  '辛巳': '酉戌申午寅子寅亥戌辰',
  '壬午': '亥子戌卯巳寅子申酉卯',
  '癸未': '子丑亥卯巳卯亥巳申寅',
  '甲申': '寅卯丑丑未巳酉寅未丑',
  '乙酉': '卯辰寅子申午申亥午子',
  '丙戌': '巳午辰亥酉申午申巳亥',
  '丁亥': '午未巳亥酉酉巳巳辰戌',
  '戊子': '巳午辰丑未申午寅卯酉',
  '己丑': '午未巳子申酉巳亥寅申',
  '庚寅': '申酉未丑未亥卯申丑未',
  '辛卯': '酉戌申午寅子寅巳子午',
  '壬辰': '亥子戌卯巳寅子寅亥巳',
  '癸巳': '子丑亥卯巳卯亥亥戌辰',
  '甲午': '寅卯丑丑未巳酉申酉卯',
  '乙未': '卯辰寅子申午申巳申寅',
  '丙申': '巳午辰亥酉申午寅未丑',
  '丁酉': '午未巳亥酉酉巳亥午子',
  '戊戌': '巳午辰丑未申午申巳亥',
  '己亥': '午未巳子申酉巳巳辰戌',
  '庚子': '申酉未丑未亥卯寅卯酉',
  '辛丑': '酉戌申午寅子寅亥寅申',
  '壬寅': '亥子戌卯巳寅子申丑未',
  '癸卯': '子丑亥卯巳卯亥巳子午',
  '甲辰': '寅卯丑丑未巳酉寅亥巳',
  '乙巳': '卯辰寅子申午申亥戌辰',
  '丙午': '巳午辰亥酉申午申酉卯',
  '丁未': '午未巳亥酉酉巳巳申寅',
  '戊申': '巳午辰丑未申午寅未丑',
  '己酉': '午未巳子申酉巳亥午子',
  '庚戌': '申酉未丑未亥卯申巳亥',
  '辛亥': '酉戌申午寅子寅巳辰戌',
  '壬子': '亥子戌卯巳寅子寅卯酉',
  '癸丑': '子丑亥卯巳卯亥亥寅申',
  '甲寅': '寅卯丑丑未巳酉申丑未',
  '乙卯': '卯辰寅子申午申巳子午',
  '丙辰': '巳午辰亥酉申午寅亥巳',
  '丁巳': '午未巳亥酉酉巳亥戌辰',
  '戊午': '巳午辰丑未申午申酉卯',
  '己未': '午未巳子申酉巳巳申寅',
  '庚申': '申酉未丑未亥卯寅未丑',
  '辛酉': '酉戌申午寅子寅亥午子',
  '壬戌': '亥子戌卯巳寅子申巳亥',
  '癸亥': '子丑亥卯巳卯亥巳辰戌',
}
