import { describe, expect, it } from 'vitest'
import { computeChart, type ChartInput } from '../../chart/engine/chart.ts'
import { plainProblems } from '../../reading/plainCheck.ts'
import { extrasIn, vedicExtras, vedicFromChart, vedicReading } from './reading.ts'
import { GRAHAS, NAKSHATRAS } from './vedic.ts'
import { NAK_PLAIN_TH } from './plainTexts.th.ts'
import { NAK_TEXT } from './texts.ts'
import { HOUSE_TEXT_TH, NAK_TEXT_TH, PLACEMENT_TONE_TH, SIGN_TEXT_TH } from './texts.th.ts'
import { EN } from './words.ts'
import { TH } from './words.th.ts'

/** Art words a Thai newcomer would not know; plain mode must not use them. */
const BANNED_TH = ['ลัคนา', 'ทศา', 'นวางศ์', 'ทศางศ์', 'ดิถี', 'ปักษ์', 'สาเฑสาตี', 'ราหู', 'เกตุ', 'ภพ', 'เกณฑ์', 'ตรีโกณ', 'เป็นอุจ', 'เป็นนิจ', 'พักร์', 'อัสตังคต', 'มนตร์', 'ฤกษ์', 'โยค', 'โทษ', 'เจ้าเรือน', 'ชโยติษ', 'อยนางศ์', 'คณะ']
const ENGLISH = /\b(the|and|your|you|is|in|of|to|with|from|for|house|sign|planet|lord|moon|sun|period|undefined)\b/i

const today = new Date('2026-12-15T05:00:00Z')
const input = (y: number, m: number, d: number, h: number | null, gender: 'male' | 'female', lat = 13.75, lon = 100.5, tz = 'Asia/Bangkok') =>
  ({ date: { year: y, month: m, day: d }, time: h === null ? null : { hour: h, minute: 20 }, timeZone: tz, latitude: lat, longitude: lon, gender, useTrueSolarTime: false, ziHourRule: 'next-day' }) as ChartInput

describe('Hindu astrology in Thai', () => {
  it('has every table filled for every key', () => {
    const twelve = [SIGN_TEXT_TH, HOUSE_TEXT_TH, PLACEMENT_TONE_TH, TH.signPlain, TH.areaPlain, TH.areaShort]
    expect(twelve.map((t) => t.length)).toEqual(Array(6).fill(12))
    expect([NAK_TEXT_TH.length, NAK_PLAIN_TH.length]).toEqual([NAKSHATRAS.length, NAKSHATRAS.length])
    for (let n = 0; n < 27; n++) {
      expect(NAK_TEXT_TH[n].gana).toBe(NAK_TEXT[n].gana)
      expect(TH.yogaGloss[n] && TH.yogaName(n)).toBeTruthy()
    }
    for (const p of GRAHAS) expect(TH.careerFields[p].length).toBeTruthy()
    for (const k of Object.keys(EN.karanaGloss)) expect(TH.karanaGloss[k] && TH.karanaName(k) !== k, k).toBeTruthy()
    for (const k of Object.keys(EN.karanaPlain)) expect(TH.karanaPlain[k], k).toBeTruthy()
    for (const k of Object.keys(EN.doshaPlain)) expect(TH.doshaPlain[k], k).toBeTruthy()
    for (let i = 0; i < 5; i++) expect(TH.tithiPlain[i]).toBeTruthy()
    for (let i = 0; i < 7; i++) expect(TH.varaText[i] && TH.vara(i) && TH.weekday(i)).toBeTruthy()
    for (let t = 1; t <= 30; t++) expect(TH.tithiName(t)).toBeTruthy()
  })

  it('reads many charts in Thai with plain Thai and no English left', () => {
    const yogas = new Set<string>()
    const statuses = new Set<string>()
    for (let y = 1945; y <= 2020; y += 5)
      for (const m of [2, 6, 10])
        for (const h of [null, 4, 13, 22]) {
          const i = input(y, m, ((y * 3 + m) % 27) + 1, h, (y + m) % 2 ? 'male' : 'female')
          const c = vedicFromChart(computeChart(i))
          const ex = extrasIn(vedicExtras(c, today), c, 'th')
          for (const yg of ex.yogas) yogas.add(yg.id.split('-')[0])
          for (const d of ex.doshas) statuses.add(`${d.id}:${d.status}`)
          const r = vedicReading(c, { gender: i.gender as 'male' | 'female', today, extras: ex }, 'th')
          expect(plainProblems(r, [], 'th')).toEqual([])
          for (const t of [r.plainHeadline!, ...r.sections.flatMap((s) => [s.plainTitle!, ...(s.plain ?? [])])])
            for (const b of BANNED_TH) expect(t.includes(b), `${b} in "${t}"`).toBe(false)
          const all = [r.headline, r.plainHeadline!, ...r.sections.flatMap((s) => [s.title, s.native ?? '', s.plainTitle!, ...s.paragraphs, ...(s.bullets ?? []), ...(s.plain ?? [])])]
          for (const t of all) expect(t, t).not.toMatch(ENGLISH)
          for (const t of all) expect(t, t).not.toMatch(/[A-Za-z]{3,}|undefined|NaN/)
        }
    expect(yogas.size).toBeGreaterThanOrEqual(5)
    expect(statuses.size).toBeGreaterThanOrEqual(6)
  }, 120000)
})
