// The elephant rhyme (ROADMAP J66): the lucky days, the days another rule speaks against, and the words
// that must never show (docs/world-2026/arts/thaimore/rules.md section 4, culture.md section 6).
import { describe, expect, it } from 'vitest'
import { findDays } from '../../calendar/gooddays/finder.ts'
import { purposeById } from '../../calendar/purposes.ts'
import { addDays, BANGKOK } from '../../core/time/index.ts'
import { LUCKY, moonRhyme, RHYME } from './moonRhyme.ts'
import { S } from './thai.ts'

const year = Array.from({ length: 365 }, (_, i) => addDays({ year: 2027, month: 1, day: 1 }, i))

describe('the elephant rhyme', () => {
  it('has a line for each of the 15 days, and a picture for ten of them', () => {
    expect(Object.keys(RHYME)).toHaveLength(15)
    expect(Object.entries(RHYME).filter(([, x]) => !x.picture).map(([d]) => +d)).toEqual([5, 7, 12, 14, 15])
    // The old words of days 2, 5, 7, 12, 14 and 15 are never given.
    expect(Object.entries(RHYME).filter(([, x]) => !x.old).map(([d]) => +d)).toEqual([2, 5, 7, 12, 14, 15])
    expect(LUCKY).toEqual([1, 3, 6, 11, 13])
  })
  it('gives 22 December 2026, waxing 13 of the first month', () => {
    const r = moonRhyme({ year: 2026, month: 12, day: 22 })
    expect(r).toMatchObject({ day: 13, lucky: true, old: 'ชัยะผาบชมพู', picture: { th: 'ชนะไปทั่วแผ่นดิน' } })
    expect(r.date.th).toContain('ขึ้น 13 ค่ำ')
  })
  it('reads the waxing and the waning day alike', () => {
    for (const d of year) expect(moonRhyme(d).picture).toEqual(RHYME[S.toThaiLunar(d).day].picture)
  })
  it('gives a lucky day’s advice only when nothing in the Thai art speaks against the day', () => {
    const days = findDays(['thai'], { purpose: purposeById('any')!, from: year[0], days: 365, person: null, place: BANGKOK })
    let quiet = 0
    let said = 0
    for (const d of days) {
      const clear = d.grade !== 'Avoid' && !d.arts[0].bans?.length
      const r = moonRhyme(d.date, clear)
      const bans = S.thaiDayRules(d.date).bans.length
      if (!r.lucky) expect(r.then, d.iso).toBeTruthy()
      else if (!clear || bans) {
        expect(r.then, d.iso).toBeUndefined()
        expect(r.picture).toBeTruthy()
        quiet++
      } else {
        expect(r.then).toBeTruthy()
        said++
      }
    }
    expect(quiet).toBeGreaterThan(0)
    expect(said).toBeGreaterThan(0)
  })
  it('gives every Buddhist holy day its own line, the 14th that ends a short month included', () => {
    const short = year.filter((d) => S.toThaiLunar(d).holyDay && S.toThaiLunar(d).day === 14)
    expect(short.length).toBeGreaterThan(0)
    for (const d of year.filter((x) => S.toThaiLunar(x).holyDay)) expect(moonRhyme(d).then!.en).toContain('Buddhist holy day')
    const plain = year.find((d) => S.toThaiLunar(d).day === 14 && !S.toThaiLunar(d).holyDay)!
    expect(moonRhyme(plain).then!.en).toBe('Go about your usual day.')
  })
  it('never frightens, and never promises tomorrow', () => {
    expect(JSON.stringify(RHYME)).not.toMatch(/ผี|ป่าช้า|ศัตรู|เคราะห์|แม่ม่าย|พรุ่งนี้|ghost|enem|widow|unlucky|tomorrow/i)
  })
})
