import { describe, expect, it } from 'vitest'
import { Solar } from 'lunar-typescript'
import { computeChart, lifeStage } from '../../chart/engine/chart.ts'
import { STEMS } from '../../core/ganzhi/index.ts'
import { dayPillar, koreanMonth, lunarDate, solarOfLunar } from './almanac.ts'
import { JIJANGGAN } from './korean.ts'
import { johuStems } from '../bazi/climate.ts'
import { sajuChart } from './chart.ts'
import { seun } from './daeun.ts'
import { samjaeBranches, shinsal12, SHINSAL12 } from './sinsal.ts'
import { nextSamjae, sajuReading, sajuText, yearWhy } from './reading.ts'
import { DAY_WORDS } from './dayWords.ts'
import { SHINSAL_TEXT, godText } from './texts.ts'
import { SHINSAL_TEXT as SHINSAL_TEXT_TH } from './words.th.ts'

const testPerson = computeChart({
  date: { year: 1994, month: 4, day: 15 },
  time: { hour: 9, minute: 31 },
  timeZone: 'Asia/Bangkok',
  longitude: 100.5,
  latitude: 13.75,
  gender: 'male',
  useTrueSolarTime: false,
  ziHourRule: 'next-day',
})
const today = new Date('2026-12-15T05:00:00Z')

describe('Korean almanac (KST lunar calendar)', () => {
  it('dates 설날 2027 on 7 February in Korea, a day after China', () => {
    // Source: kholidayz.com/year/2027/seollal ("2027년 설날은 2월 7일(일)입니다", holiday 6 to 9 February).
    // The new moon falls at 00:56 Korean time on 7 February, which is still 6 February in Beijing.
    expect(lunarDate(2027, 2, 7)).toMatchObject({ year: 2027, month: 1, day: 1, leap: false })
    expect(Solar.fromYmd(2027, 2, 6).getLunar().getDay()).toBe(1) // the Chinese calendar
    const feb = koreanMonth(2027, 2)
    expect(feb[5].holidays.map((h) => h.ko)).toContain('섣달그믐')
    expect(feb[6].holidays.map((h) => h.ko)).toContain('설날')
    expect(feb[7].holidays.map((h) => h.ko)).toContain('설날 연휴')
  })
  it('finds leap months and the big holidays', () => {
    expect(lunarDate(2023, 3, 22)).toMatchObject({ month: 2, day: 1, leap: true }) // 윤2월 2023
    expect(lunarDate(2025, 7, 25)).toMatchObject({ month: 6, day: 1, leap: true }) // 윤6월 2025
    expect(solarOfLunar(2026, 1, 1)).toEqual({ year: 2026, month: 2, day: 17 }) // 설날 2026
    expect(solarOfLunar(2026, 8, 15)).toEqual({ year: 2026, month: 9, day: 25 }) // 추석 2026
    expect(koreanMonth(2025, 4)[4].holidays.map((h) => h.ko)).toContain('한식') // 5 April 2025
    expect(koreanMonth(2026, 4)[5].holidays.map((h) => h.ko)).toContain('한식') // 6 April 2026
    expect(koreanMonth(2026, 12)[21].holidays.map((h) => h.ko)).toContain('동지') // 22 December 2026
  })
  it('gives 일진, 손 없는 날 and the 12직', () => {
    expect(dayPillar(1994, 4, 15)).toEqual({ stem: '辛', branch: '未' })
    expect(dayPillar(2000, 1, 1)).toEqual({ stem: '戊', branch: '午' })
    const dec = koreanMonth(2026, 12)
    for (const d of dec) {
      expect(d.ilJin.stem + d.ilJin.branch).toBe(Solar.fromYmd(2026, 12, d.date.day).getLunar().getDayInGanZhi())
      expect(d.sonEomneun).toBe([9, 0].includes(d.lunar.day % 10))
    }
    // 12직 agrees with lunar-typescript's 建除 through December 2026 (no term falls near midnight).
    const SIMP: Record<string, string> = { 建: '建', 除: '除', 滿: '满', 平: '平', 定: '定', 執: '执', 破: '破', 危: '危', 成: '成', 收: '收', 開: '开', 閉: '闭' }
    expect(dec.map((d) => SIMP[d.officer.hanja]).join('')).toBe(dec.map((d) => Solar.fromYmd(2026, 12, d.date.day).getLunar().getZhiXing()).join(''))
    // The officer repeats on the day of a 절 (대설, 7 December 2026).
    expect(dec[5].officer.ko).toBe(dec[6].officer.ko)
  })
})

describe('Korean school tables', () => {
  it('uses the 월률분야 hidden stems', () => {
    // Source: Daum cafe 2040 "12월령 인원사령": "辰월: 청명후 9일간 乙목, 3일간 癸수, 18일간 戊토", "午월: 망종후 10일간 丙화, 9일간 己토, 11일간 丁화".
    expect(JIJANGGAN['辰'].map((h) => `${h.role}${h.stem}${h.days}`)).toEqual(['여기乙9', '중기癸3', '정기戊18'])
    expect(JIJANGGAN['午'].map((h) => `${h.stem}${h.days}`)).toEqual(['丙10', '己9', '丁11'])
    expect(JIJANGGAN['亥'].map((h) => `${h.stem}${h.days}`)).toEqual(['戊7', '甲7', '壬16'])
    for (const b of Object.values(JIJANGGAN)) expect(b.reduce((a, h) => a + h.days, 0)).toBe(30)
  })
  it('places 장생 as in the Korean 12운성 table', () => {
    // Same source: "장생 亥 午 寅 酉 寅 酉 巳 子 申 卯" for 甲 to 癸.
    expect(STEMS.map((s) => (['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'] as const).find((b) => lifeStage(s, b) === '长生')).join('')).toBe('亥午寅酉寅酉巳子申卯')
  })
  it('counts the 12신살 from the 삼합 group', () => {
    // Source: tools.devcomma.com/calculators/geopsal: 겁살 인오술→亥, 사유축→寅, 신자진→巳, 해묘미→申; order 겁 재 천 지 년 월 망신 장성 반안 역마 육해 화개.
    expect(['戌', '酉', '子', '卯'].map((b) => (['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'] as const).find((t) => shinsal12(b as never, t) === '겁살'))).toEqual(['亥', '寅', '巳', '申'])
    expect(shinsal12('午', '卯')).toBe('연살')
    expect(shinsal12('子', '寅')).toBe('역마살')
    expect(shinsal12('酉', '丑')).toBe('화개살')
    expect(SHINSAL12.length).toBe(12)
  })
  it('gives 삼재 by year branch', () => {
    // Source: tools.devcomma.com/calculators/three-misfortunes: 호랑이·말·개 → 원숭이 닭 개; 원숭이·쥐·용 → 호랑이 토끼 용.
    expect(samjaeBranches('戌')).toEqual(['申', '酉', '戌'])
    expect(samjaeBranches('子')).toEqual(['寅', '卯', '辰'])
    expect(samjaeBranches('亥')).toEqual(['巳', '午', '未'])
  })
  it('reads 조후용신 from 窮通寶鑑', () => {
    // Source: the 用神提要 table excerpted from 窮通寶鑑 (Daum cafe sajuhost): 辛 in 辰 "壬，甲"; 甲 in 寅 "丙，癸"; 丙 in 午 "壬，庚".
    expect(johuStems('辛', '辰')).toEqual(['壬', '甲'])
    expect(johuStems('甲', '寅')).toEqual(['丙', '癸'])
    expect(johuStems('丙', '午')).toEqual(['壬', '庚'])
    expect(johuStems('癸', '申')).toEqual(['丁'])
  })
})

describe("Test's saju", () => {
  const c = sajuChart(testPerson)
  it('reuses the Bazi pillars', () => {
    expect(c.pillars.map((p) => p.stem + p.branch)).toEqual(['甲戌', '戊辰', '辛未', '癸巳'])
  })
  it('reads ten gods, stages and 12신살', () => {
    expect(c.pillars.map((p) => p.stemGod)).toEqual(['正财', '正印', null, '食神'])
    expect(c.pillars.map((p) => p.stage)).toEqual(['冠带', '墓', '衰', '死'])
    expect(c.pillars.map((p) => p.byYear)).toEqual(['화개살', '월살', '반안살', '망신살'])
    expect(c.pillars.map((p) => p.byDay)).toEqual(['천살', '반안살', '화개살', '역마살'])
    expect(c.saryeong?.stem).toBe('癸') // born 10 days after 청명: 乙 rules 9 days, then 癸 3 days
  })
  it('weighs strength and 용신', () => {
    expect(c.strength.ko).toBe('신강')
    expect([c.strength.deukryeong, c.strength.deukji, c.strength.deukse.yes]).toEqual([true, true, false])
    expect(c.yongsin).toMatchObject({ method: '억부', yongsin: 'Wood', huisin: 'Water', gisin: 'Metal', gusin: 'Earth', hansin: 'Fire', johu: ['壬', '甲'] })
  })
  it('finds relations, 신살 and 공망', () => {
    expect(c.relations.map((r) => r.ko).sort()).toEqual(['원진', '천간합', '충', '파', '형'].sort())
    const names = c.shinsal.map((s) => s.ko)
    expect(names).toEqual(expect.arrayContaining(['백호살', '귀문관살', '원진살', '현침살', '양인살']))
    expect(c.shinsal.find((s) => s.ko === '백호살')?.pillars).toEqual(['month'])
    expect(c.gongmang.byDay).toEqual(['戌', '亥'])
  })
  it('runs 대운 forwards from 대운수 7, with 삼재 in 2028 to 2030', () => {
    expect(c.daeun.forward).toBe(true)
    expect(c.daeun.daeunsu).toBe(7)
    expect(c.daeun.pillars.slice(0, 3).map((p) => `${p.stem}${p.branch}${p.ageMan}/${p.ageKorean}`)).toEqual(['己巳7/8', '庚午17/18', '辛未27/28'])
    expect(seun(c, 2028, 3).map((s) => s.samjae)).toEqual(['들삼재', '눌삼재', '날삼재'])
    expect(nextSamjae(c, 2026)).toEqual([{ year: 2028, kind: '들삼재' }, { year: 2029, kind: '눌삼재' }, { year: 2030, kind: '날삼재' }])
    expect(nextSamjae(c, 2029)[0]).toEqual({ year: 2028, kind: '들삼재' })
  })
  it('writes a full reading and copy text', () => {
    const r = sajuReading(c, today)
    expect(r.sections.map((s) => s.id)).toEqual(['birthday', 'shinsal', 'year', 'nextyear', 'when', 'years', 'daeun', 'love', 'work', 'money', 'health', 'character', 'relations', 'advice', 'pillars', 'balance', 'yongsin'])
    const all = JSON.stringify(r)
    expect(all).not.toMatch(/undefined|NaN|\[object/)
    expect(all).not.toMatch(/for women/)
    expect(r.sections.find((s) => s.id === 'year')?.title).toBe('This year: 2026')
    const t = sajuText(c, 'Test', today)
    expect(t).toContain('일주 신미(辛未)')
    expect(t).toContain('용신 (억부): 목(木)')
  })
})

describe('true solar time for a Seoul birth', () => {
  it('puts the Seoul sun about half an hour behind the clock', () => {
    const seoul = computeChart({ date: { year: 1990, month: 6, day: 13 }, time: { hour: 12, minute: 0 }, timeZone: 'Asia/Seoul', longitude: 126.98, latitude: 37.57, gender: 'female', useTrueSolarTime: true, ziHourRule: 'next-day' })
    // 4 minutes per degree: (126.98 - 135) × 4 = -32 minutes, and the equation of time is near zero in mid June.
    expect(seoul.solarCorrectionMinutes).toBeGreaterThanOrEqual(-33)
    expect(seoul.solarCorrectionMinutes).toBeLessThanOrEqual(-31)
    const c = sajuChart(seoul)
    expect(c.daeun.forward).toBe(false) // 庚午 year: a woman born in a yang year runs backwards (역행)
  })
})

describe('the useful element: strength first, climate only when the chart lacks it', () => {
  const at = (year: number, month: number, day: number, hour: number, minute: number) =>
    computeChart({ date: { year, month, day }, time: { hour, minute }, timeZone: 'Asia/Seoul', longitude: 126.98, latitude: 37.57, gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' })

  it('does not prescribe Water to a chart that is 70% Water', () => {
    // 1992-12-26 10:15 Seoul, 壬申 壬子 丙子 癸巳: a very weak fire in midwinter.
    const c = sajuChart(at(1992, 12, 26, 10, 15))
    expect(c.pillars.map((p) => p.stem + p.branch).sort()).toEqual(['壬子', '壬申', '癸巳', '丙子'].sort())
    expect(c.yongsin.method).toBe('억부')
    expect(c.yongsin.yongsin).toBe('Wood')
    // Water would feed the Wood, but there is far too much of it: it is an element to avoid, not a helper.
    expect(c.yongsin).toMatchObject({ huisin: 'Fire', gisin: 'Metal', gusin: 'Water', hansin: 'Earth' })
  })

  it('lets climate lead only for fire in winter or water in summer, and only when that is nearly absent', () => {
    let led = 0
    for (let i = 0; i < 300; i++) {
      const c = sajuChart(at(1940 + (i % 80), 1 + ((i * 5) % 12), 1 + ((i * 11) % 28), (i * 7) % 24, 20))
      const m = c.pillars.find((p) => p.key === 'month')!.branch
      const y = c.yongsin
      if (y.method !== '조후') {
        expect(y.yongsin).toBe(c.base.analysis.strength.favourable[0])
        continue
      }
      led++
      expect(y.yongsin).toBe('亥子丑'.includes(m) ? 'Fire' : 'Water')
      expect('亥子丑巳午未').toContain(m)
      expect(c.base.analysis.elements.find((e) => e.key === y.yongsin)!.percent).toBeLessThan(10)
    }
    expect(led).toBeGreaterThan(10)
  })
})

describe('what the year text and the calendar say', () => {
  it('names the element that makes 2027 hard, in both languages', () => {
    // 2027 丁未: 未 is Earth, his 구신.
    const c = sajuChart(testPerson)
    const [y] = seun(c, 2027, 1)
    expect(yearWhy(y, c.yongsin)).toMatchObject({ branch: { element: 'Earth', role: 'gu' }, bad: ['Earth'] })
    const next = (lang: 'en' | 'th') => sajuReading(c, new Date(2026, 11, 22), lang).sections.find((s) => s.id === 'nextyear')!
    expect(next('en').paragraphs.join(' ')).toContain('구신')
    expect(next('en').plain!.join(' ')).toContain('The hard part is earth energy (stability, routine and keeping promises), which works against you')
    expect(next('th').plain!.join(' ')).toContain('ที่ต้องระวังคือธาตุดิน')
    expect(next('th').paragraphs[0]).toContain('ปีมะแม (양띠')
  })
  it('has the public holidays of the year shown', () => {
    // Source: weekly.khan.co.kr/article/202604281408001: 노동절 and 제헌절 from 2026; 제헌절 left out from 2008.
    const h = (y: number, m: number, d: number) => koreanMonth(y, m)[d - 1].holidays.map((x) => `${x.ko}:${x.publicHoliday}`)
    expect(h(2026, 5, 1)).toEqual(['노동절:true'])
    expect(h(2025, 5, 1)).toEqual([])
    expect(h(2026, 7, 17)).toContain('제헌절:true')
    expect(h(2025, 7, 17)).toContain('제헌절:false')
    expect(h(2007, 7, 17)).toContain('제헌절:true')
  })
  it('gives back a public holiday lost to a weekend or to another holiday', () => {
    // 2027 from KASI's own file (astro.kasi.re.kr/file/1785891930084_1.txt); the others from kholidayz.com/year/2026 to /2030.
    const days = (y: number) => Array.from({ length: 12 }, (_, i) => koreanMonth(y, i + 1)).flat().filter((d) => d.holidays.some((x) => x.ko === '대체공휴일')).map((d) => `${d.date.month}/${d.date.day}`)
    expect([2025, 2026, 2027, 2028, 2029, 2030].map(days)).toEqual([
      [], ['3/2', '5/25', '8/17', '10/5'], ['2/9', '5/3', '7/19', '8/16', '10/4', '10/11', '12/27'], ['10/5'], ['5/7', '5/21', '9/24'], ['2/5', '5/6'],
    ])
  })
})

describe('the balance of good and hard years (audit E2)', () => {
  it('calls about as many years easy as demanding', () => {
    const years: Record<string, number> = { favourable: 0, mixed: 0, challenging: 0 }
    const stretches: Record<string, number> = { favourable: 0, mixed: 0, challenging: 0 }
    for (let k = 0; k < 120; k++) {
      const t = new Date(Date.UTC(1960, 0, 1) + k * 148.7 * 86400000)
      const c = sajuChart(computeChart({ ...testPerson.input, date: { year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate() }, time: { hour: (k * 7) % 24, minute: 10 }, gender: k % 2 ? 'male' : 'female' }))
      for (const y of seun(c, 2026, 12)) years[y.verdict]++
      for (const d of c.daeun.pillars) stretches[d.verdict]++
    }
    for (const n of [years, stretches]) {
      const all = n.favourable + n.mixed + n.challenging
      expect(Math.abs(n.favourable - n.challenging) / all).toBeLessThan(0.12)
    }
  })

  it('gives the money advice once', () => {
    // Companions are this chart's largest group, whose money line was also the second sentence.
    const c = sajuChart(computeChart({ ...testPerson.input, date: { year: 2000, month: 2, day: 29 }, time: null, timeZone: 'Asia/Tokyo', longitude: 139.7, latitude: 35.7, gender: 'female' }))
    const m = sajuReading(c, new Date('2026-12-22T05:00:00Z')).sections.find((s) => s.id === 'money')!
    expect(new Set(m.plain).size).toBe(m.plain!.length)
  })
})

describe('small wrong answers put right (J73)', () => {
  const seoul = (year: number, month: number, day: number, time: { hour: number; minute: number } | null, gender: 'male' | 'female') =>
    sajuChart(computeChart({ date: { year, month, day }, time, timeZone: 'Asia/Seoul', longitude: 126.98, latitude: 37.57, gender, useTrueSolarTime: true, ziHourRule: 'next-day' }))
  const plain = (c: ReturnType<typeof sajuChart>, id: string, on: string, lang: 'en' | 'th' = 'en') =>
    sajuReading(c, new Date(on), lang).sections.find((s) => s.id === id)!.plain!.join(' ')

  it('never saves big plans for a year with under three months to run', () => {
    const c = seoul(1990, 5, 5, { hour: 14, minute: 10 }, 'female')
    expect(plain(c, 'years', '2026-06-01T03:00:00Z')).toContain('2026')
    expect(plain(c, 'year', '2026-06-01T03:00:00Z')).not.toContain('ends on')
    for (const on of ['2026-12-22T03:00:00Z', '2027-02-03T03:00:00Z']) {
      expect(plain(c, 'years', on)).not.toContain('2026')
      expect(plain(c, 'year', on)).toContain('In the Korean count 2026 ends on 3 February 2027, so for new plans go by 2027.')
      expect(plain(c, 'year', on, 'th')).toContain('3 กุมภาพันธ์ 2570')
    }
    // The new Korean year has begun.
    expect(plain(c, 'year', '2027-02-05T03:00:00Z')).not.toContain('ends on')
  })

  it('judges heat and cold by the same weight with and without a birth hour', () => {
    // Fire is 7 points in both: 10% of a chart of 70 points, 7.8% of one of 90.
    for (const time of [null, { hour: 18, minute: 10 }])
      expect(seoul(1978, 12, 3, time, 'male').yongsin).toMatchObject({ method: '조후', yongsin: 'Fire' })
  })

  it('names the other animal to people born between 입춘 and lunar New Year, either way round', () => {
    const line = (c: ReturnType<typeof sajuChart>) => plain(c, 'pillars', '2026-12-22T03:00:00Z').match(/may call you (.+?)\./)?.[1]
    expect(line(seoul(1999, 2, 10, null, 'male'))).toBe('a tiger') // 설날 1999: 16 February
    expect(line(seoul(2023, 1, 26, null, 'male'))).toBe('a rabbit') // 설날 2023: 22 January
    expect(line(seoul(1990, 5, 5, null, 'male'))).toBeUndefined()
  })

  it('calls partnership central only for some charts', () => {
    const n = Array.from({ length: 200 }, (_, i) => plain(seoul(1950 + (i % 60), 1 + ((i * 5) % 12), 1 + ((i * 11) % 28), { hour: (i * 7) % 24, minute: 10 }, i % 2 ? 'male' : 'female'), 'love', '2026-12-22T03:00:00Z')).filter((t) => t.includes('central theme')).length
    expect(n).toBeGreaterThan(10)
    expect(n).toBeLessThan(100)
  })

  it('says nothing that threatens a family or accuses a partner', () => {
    expect(JSON.stringify([SHINSAL_TEXT, SHINSAL_TEXT_TH, DAY_WORDS.en.stars, DAY_WORDS.th.stars])).not.toMatch(/blood|accident|อุบัติเหตุ/)
    expect(godText('七杀', 'female')).not.toContain('lover')
  })
})
