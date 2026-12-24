import { describe, expect, it } from 'vitest'
import { Solar } from 'lunar-typescript'
import { analyseChart } from './analysis.ts'
import { kongWang } from './stars.ts'
import { mingGua } from './mingGua.ts'
import { palaces } from './palaces.ts'
import type { SimplePillar } from './pillars.ts'
import { splitGanZhi, yearPillar } from '../../core/ganzhi/index.ts'
import { assessPillar, flowYears } from './flow.ts'
import { chartPattern } from './pattern.ts'
import { stretchNow } from './luckNow.ts'
import { chineseLuck } from './lucky.ts'
import { baziReading } from './reading.ts'
import { computeChart, type ChartInput } from '../../chart/engine/chart.ts'

// Reference chart: 15 April 1994, 09:31, Bangkok, male. 甲戌 戊辰 辛未 癸巳.
// The Ten Gods percentages, strength and useful elements below match bazi.fengshuix.com.
const testPerson: SimplePillar[] = [
  { key: 'year', stem: '甲', branch: '戌' },
  { key: 'month', stem: '戊', branch: '辰' },
  { key: 'day', stem: '辛', branch: '未' },
  { key: 'hour', stem: '癸', branch: '巳' },
]

describe('chart analysis', () => {
  const a = analyseChart(testPerson, { gender: 'male', birthYear: 1994 })

  it('scores Ten Gods like the reference site', () => {
    const pct = Object.fromEntries(a.tenGods.map((g) => [g.key, g.percent]))
    expect(a.totalPoints).toBe(90)
    expect(pct).toMatchObject({ 正印: 32.22, 比肩: 14.44, 食神: 13.33, 正财: 11.11, 偏财: 7.78, 正官: 6.67, 偏印: 6.67, 七杀: 4.44, 劫财: 3.33, 伤官: 0 })
  })

  it('calls the Day Master strong with Wood and Water useful', () => {
    expect(a.strength.label).toBe('Strong')
    expect(a.strength.favourable).toEqual(['Wood', 'Water'])
    expect(a.strength.unfavourable).toEqual(['Earth', 'Metal', 'Fire'])
  })

  it('finds the Direct Resource pattern, clashes and stars', () => {
    expect(a.pattern.zh).toBe('正印格')
    expect(a.interactions.map((i) => i.zh)).toEqual(expect.arrayContaining(['六沖', '六破', '刑', '天干合']))
    const stars = a.stars.map((s) => `${s.zh}:${s.pillar}`)
    expect(stars).toEqual(expect.arrayContaining(['天乙貴人:day', '文昌:hour', '羊刃:year', '寡宿:day']))
    expect(a.kongWang.hits).toEqual([{ pillar: 'year', branch: '戌', by: 'day' }])
  })

  it('gives Ming Gua 6 Qian for a man born in 1994', () => {
    expect(a.mingGua).toMatchObject({ number: 6, group: 'West', direction: 'North-west' })
    expect(mingGua(2000, 'male').number).toBe(9)
    expect(mingGua(2000, 'female').number).toBe(6)
    expect(mingGua(1994, 'female').number).toBe(9)
    // 5 becomes 2 for men and 8 for women
    expect(mingGua(1987, 'male').number).toBe(4)
    expect(mingGua(1950, 'male').number).toBe(2)
    expect(mingGua(1945, 'female').number).toBe(8)
  })

  it('finds void branches by decade', () => {
    expect(kongWang('甲', '子')).toEqual(['戌', '亥'])
    expect(kongWang('辛', '未')).toEqual(['戌', '亥'])
    expect(kongWang('甲', '戌')).toEqual(['申', '酉'])
    expect(kongWang('癸', '亥')).toEqual(['子', '丑'])
  })

  it('palaces match lunar-typescript across many charts', () => {
    for (let y = 1950; y < 2030; y += 7)
      for (let mo = 1; mo <= 12; mo += 3)
        for (const h of [0, 5, 9, 13, 18, 22]) {
          const ec = Solar.fromYmdHms(y, mo, 17, h, 30, 0).getLunar().getEightChar()
          const gz = [ec.getYear(), ec.getMonth(), ec.getDay(), ec.getTime()]
          const p = (['year', 'month', 'day', 'hour'] as const).map((key, i) => ({ key, ...splitGanZhi(gz[i]) }))
          expect(palaces(p, () => '').map((x) => x.pillar)).toEqual([ec.getTaiYuan(), ec.getTaiXi(), ec.getMingGong(), ec.getShenGong()])
        }
  })

  it('rates yearly pillars against the chart', () => {
    expect(yearPillar(2026)).toEqual({ stem: '丙', branch: '午' })
    const ys = flowYears(2024, 2028, 1994, testPerson, a.strength)
    expect(ys).toHaveLength(5)
    // 2024 甲辰 clashes the year branch 戌
    expect(ys[0].relations.some((r) => r.type === 'clash')).toBe(true)
  })
})

const four = (s: string): SimplePillar[] => s.split(' ').map((gz, i) => ({ key: (['year', 'month', 'day', 'hour'] as const)[i], ...splitGanZhi(gz) }))
const born = (year: number, month: number, day: number, hour: number, minute: number) =>
  computeChart({ date: { year, month, day }, time: { hour, minute }, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' } as ChartInput)

describe('patterns, stars and stretches checked against the books', () => {
  it("names a month of one's own element by the 祿 and 刃 tables", () => {
    // 乙 in 寅: 三命通會 puts 乙's blade in 辰, so 寅 is a rival month.
    expect(chartPattern(four('甲子 丙寅 乙丑 丁亥'))).toMatchObject({ zh: '月劫格', own: 'jie' })
    expect(chartPattern(four('甲子 丁卯 甲子 甲子'))).toMatchObject({ zh: '羊刃格', own: 'ren' })
    expect(chartPattern(four('甲子 丙寅 甲子 甲子'))).toMatchObject({ zh: '建祿格', own: 'lu' })
    expect(chartPattern(four('甲子 戊辰 戊子 壬子'))).toMatchObject({ zh: '月劫格' })
  })

  it('gives Kui Gang to four days only, and Golden God to three hours of a 甲 day', () => {
    const has = (s: string, zh: string) => analyseChart(four(s)).stars.some((x) => x.zh === zh)
    for (const d of ['庚辰', '庚戌', '壬辰', '戊戌']) expect(has(`甲子 丙寅 ${d} 甲子`, '魁罡')).toBe(true)
    expect(has('甲子 丙寅 壬戌 甲子', '魁罡')).toBe(false)
    for (const h of ['乙丑', '己巳', '癸酉']) expect(has(`甲子 丙寅 甲子 ${h}`, '金神')).toBe(true)
    expect(has('甲子 丙寅 癸酉 壬子', '金神')).toBe(false)
    expect(has('甲子 丙寅 丙子 癸巳', '金神')).toBe(false)
  })

  it('counts a frame by the element it builds', () => {
    // 2026 completes 巳午未, a full Fire frame, and Fire is an element this chart should avoid.
    const f = assessPillar('丙', '午', testPerson, analyseChart(testPerson).strength)
    expect(f.relations.some((r) => r.type === 'directional' && r.note === 'Fire')).toBe(true)
    expect(f.score).toBeLessThan(-2.5)
    expect(f.verdict).toBe('challenging')
  })

  it('changes the ten-year stretch on its start date, in the reading too', () => {
    const c = born(1994, 4, 15, 9, 31)
    const { startDate, pillars } = c.luck
    const second = pillars[1]
    const day = new Date(second.startYear, startDate.month - 1, startDate.day)
    const eve = new Date(second.startYear, startDate.month - 1, startDate.day - 1)
    expect(stretchNow(c.luck, eve)).toBe(pillars[0])
    expect(stretchNow(c.luck, day)).toBe(second)
    expect(stretchNow(c.luck, new Date(startDate.year, startDate.month - 1, startDate.day - 1))).toBeUndefined()
    const said = (d: Date) => baziReading(c, d).sections.find((s) => s.id === 'luck')!.plain![0]
    expect(said(eve)).toContain(`${pillars[0].startYear} to ${second.startYear}`)
    expect(said(day)).toContain(`${second.startYear} to ${second.startYear + 10}`)
  })

  it('gives a true reason for a colour that is not for its occasion', () => {
    const s = analyseChart(testPerson).strength
    const career = chineseLuck('Metal', s, 'male').rows.find((r) => r.occasion.en.startsWith('Work'))!
    expect(career.why!.en).toBe('your element for work and rank (官) is Fire. Fire feeds the Earth you already have plenty of, so use Wood instead')
    for (const st of ['甲子 丙寅 乙丑 丁亥', '丁卯 丙午 癸卯 甲寅', '壬申 壬子 丙子 癸巳']) {
      const a = analyseChart(four(st))
      for (const r of chineseLuck('Wood', a.strength, 'female').rows) expect(r.why!.en).not.toContain('too much for your chart')
    }
  })

  it('says in plain words when a chart can be read two ways', () => {
    // 23 June 1987, 03:30: 丁卯 丙午 癸卯 甲寅, with 11% support.
    const c = born(1987, 6, 23, 3, 30)
    expect(c.pillars.map((p) => p.stem + p.branch).join(' ')).toBe('丁卯 丙午 癸卯 甲寅')
    const plain = (x: typeof c) => baziReading(x).sections.find((s) => s.id === 'balance')!.plain!.join(' ')
    expect(c.analysis.strength.label).toBe('Very weak')
    expect(plain(c)).toContain('in two ways')
    expect(plain(born(1994, 4, 15, 9, 31))).not.toContain('in two ways')
  })
})
