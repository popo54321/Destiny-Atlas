// The sixty portraits (ROADMAP J87): all there, true to the facts they are built from, no two alike,
// and the Korean order of the reading.
import { describe, expect, it } from 'vitest'
import { computeChart, lifeStage, type ChartInput } from '../../chart/engine/chart.ts'
import { tenGod, type Branch, type Stem } from '../../core/ganzhi/index.ts'
import { sajuChart } from './chart.ts'
import { markerStars, starsInDay } from './day.ts'
import { DAY_WORDS } from './dayWords.ts'
import { STAGE_KO, TEN_GOD_KO, mainQi } from './korean.ts'
import { SIXTY } from './portraits.ts'
import type { Portrait } from './portraits.types.ts'
import { sajuReading } from './reading.ts'

const chart = (date: ChartInput['date'], time: ChartInput['time'], gender: ChartInput['gender'] = 'female') =>
  sajuChart(computeChart({ date, time, timeZone: 'Asia/Seoul', longitude: 127, latitude: 37.5, gender, useTrueSolarTime: true, ziHourRule: 'next-day' }))
const today = new Date('2026-12-22T05:00:00Z')
const LANGS = ['en', 'th'] as const
const parts = (p: Portrait) => [p.see, p.home, p.gift, p.watch, p.tryIt]
/** Runs of n words (letters in Thai, which has no spaces between words). */
const runs = (p: Portrait, lang: 'en' | 'th') => {
  const [n, glue] = lang === 'en' ? ([5, ' '] as const) : ([22, ''] as const)
  return new Set(parts(p).flatMap((t) => {
    const xs = lang === 'en' ? t.toLowerCase().replace(/[^a-z’ ]/g, '').split(/\s+/) : [...t.replace(/\s/g, '')]
    return xs.slice(0, Math.max(0, xs.length - n + 1)).map((_, i) => xs.slice(i, i + n).join(glue))
  }))
}

describe('the sixty birth days of Saju', () => {
  it('has a portrait and a name of its own for every day, in both languages', () => {
    expect(SIXTY[0]).toBe('甲子')
    expect(new Set(SIXTY).size).toBe(60)
    for (const lang of LANGS) {
      const d = DAY_WORDS[lang]
      expect(Object.keys(d.portraits)).toEqual(SIXTY)
      for (const gz of SIXTY) for (const t of parts(d.portraits[gz])) expect(t.trim(), gz).toBeTruthy()
      expect(new Set(SIXTY.map((gz) => d.name(gz[0] as Stem, gz[1] as Branch))).size).toBe(60)
    }
    expect(DAY_WORDS.en.name('辛', '未')).toBe('Sinmi')
    expect(DAY_WORDS.en.name('庚', '午')).toBe('Gyeongo')
    expect(DAY_WORDS.th.name('辛', '未')).toBe('ชินมี')
  })

  it('never says the same thing about two days', () => {
    for (const lang of LANGS) {
      const said = new Map<string, string>()
      const twice: string[] = []
      for (const gz of SIXTY)
        for (const r of runs(DAY_WORDS[lang].portraits[gz], lang)) {
          if (said.has(r)) twice.push(`${said.get(r)} ${gz}: ${r}`)
          said.set(r, gz)
        }
      expect(twice).toEqual([])
    }
  })

  it('is short, and threatens nobody', () => {
    const bad = { en: /\b(ill|illness|sick|disease|die|dies|death|dead|divorce|widow|affair|unfaithful|accident|pillar|stem|branch|element|yin|yang)\b/i, th: /ป่วย|เจ็บไข้|โรค|ตาย|หย่า|ม่าย|นอกใจ|อุบัติเหตุ|เคราะห์|[A-Za-z]/ }
    for (const lang of LANGS)
      for (const gz of SIXTY) {
        const d = DAY_WORDS[lang]
        const text = d.portrait(d.portraits[gz])
        expect(text.join(' '), gz).not.toMatch(bad[lang])
        if (lang === 'en') {
          const words = text.join(' ').split(/\s+/).length
          expect(words, gz).toBeGreaterThan(50)
          expect(words, gz).toBeLessThan(90)
        }
      }
  })

  it('stands on the facts of the research table (docs/world-2026/core/korean.md, rule 4)', () => {
    const facts = (gz: string) => {
      const [s, b] = [gz[0] as Stem, gz[1] as Branch]
      return `${TEN_GOD_KO[tenGod(s, mainQi(b))].ko} ${STAGE_KO[lifeStage(s, b)].ko}`
    }
    expect(['甲子', '辛未', '丁亥', '甲申', '戊午', '壬戌'].map(facts)).toEqual(['정인 목욕', '편인 쇠', '정관 태', '편관 절', '정인 제왕', '편관 관대'])
  })
})

describe('the Korean order of the reading', () => {
  it('opens with the birth day and folds what it shares with Bazi', () => {
    const r = sajuReading(chart({ year: 1990, month: 5, day: 5 }, { hour: 14, minute: 10 }), today)
    expect(r.sections[0].plainTitle).toBe('Your birth day: Gyeongo, the metal horse')
    expect(r.sections.map((s) => s.id)).toEqual(['birthday', 'shinsal', 'year', 'nextyear', 'when', 'years', 'daeun', 'love', 'work', 'money', 'health', 'character', 'relations', 'advice', 'pillars', 'balance', 'yongsin'])
    expect(r.sections.filter((s) => s.fold).map((s) => s.id)).toEqual(['pillars', 'balance', 'yongsin'])
  })

  it('says so when the Korean count moves the day, and when there is no birth time', () => {
    const note = (c: ReturnType<typeof chart>) => sajuReading(c, today).sections[0].note!
    expect(note(chart({ year: 1990, month: 5, day: 6 }, { hour: 0, minute: 20 }))).toContain('23:50 on 5 May')
    expect(note(chart({ year: 1990, month: 5, day: 6 }, { hour: 9, minute: 20 }))).not.toContain('Korea counts')
    expect(note(chart({ year: 1990, month: 5, day: 6 }, null))).toContain('close to midnight')
  })

  it('knows the stars in the day itself, as in the research table', () => {
    const NAME: Record<string, string> = { 천을귀인: '천을', 문창귀인: '문창', 양인살: '양인', 백호살: '백호', 괴강살: '괴강', 홍염살: '홍염' }
    const seen: Record<string, string> = {}
    for (let i = 0; i < 60; i++) {
      const at = new Date(Date.UTC(1991, 0, 1 + i))
      const c = chart({ year: 1991, month: at.getUTCMonth() + 1, day: at.getUTCDate() }, null)
      const found = starsInDay(c)
      if (found.length) seen[c.dm + c.pillars.find((p) => p.key === 'day')!.branch] = found.map((x) => NAME[x]).sort().join(' ')
    }
    expect(seen).toEqual({
      丙寅: '홍염', 戊辰: '백호 홍염', 丁丑: '백호', 庚辰: '괴강', 丙戌: '백호', 丁亥: '천을', 壬辰: '괴강', 癸巳: '천을', 甲午: '홍염', 乙未: '백호',
      丙申: '문창', 丁酉: '문창 천을', 戊戌: '괴강', 壬寅: '문창', 癸卯: '문창 천을', 甲辰: '백호', 丙午: '양인', 丁未: '양인 홍염', 戊申: '문창', 己酉: '문창',
      庚戌: '괴강 홍염', 壬子: '양인 홍염', 癸丑: '백호 양인', 戊午: '양인', 己未: '양인', 辛酉: '홍염', 壬戌: '괴강 백호',
    })
  })

  it('tells marker stars both ways, strongest first, and never mentions one the chart lacks', () => {
    for (let i = 0; i < 80; i++) {
      const c = chart({ year: 1950 + i, month: 1 + (i % 12), day: 1 + ((i * 7) % 28) }, i % 6 ? { hour: (i * 5) % 24, minute: 10 } : null, i % 2 ? 'male' : 'female')
      const at = markerStars(c).map((s) => ['strong', 'work', 'light'].indexOf(s.at))
      expect(at).toEqual([...at].sort())
      for (const lang of LANGS) {
        const r = sajuReading(c, today, lang)
        const text = r.sections.find((s) => s.id === 'shinsal')!.plain!.join(' ')
        const has = new Set(markerStars(c).map((s) => s.ko))
        for (const [ko, s] of Object.entries(DAY_WORDS[lang].stars)) if (!has.has(ko)) expect(text).not.toContain(lang === 'en' ? `the ${s.name}` : s.name === 'ดาวเสน่ห์' ? 'ดาวเสน่ห์ ' : s.name)
      }
    }
  })
})
