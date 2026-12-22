// The stove, a bed for two, resting luck, what is outside, condos and rented rooms (J86,
// docs/world-2026/core/ziwei-fengshui.md, rules 6, 7 and 10).
import { describe, expect, it } from 'vitest'
import { plainProblems } from '../../reading/plainCheck.ts'
import { FLIGHT, kuaProfile, mansions, mountainByZh, natalChart, yearOverlay, type KuaProfile, type Palace, type Star } from './flyingstars.ts'
import { freshBeds, hasFive, homeAdvice, homeChart, readSectors, type Home } from './home.ts'
import { OUTSIDE_KINDS } from './home.types.ts'
import { bedForTwo, cleanOutside, outsideFacts, outsideWish, restingLuck, stoveFacts, toggleOutside } from './place.ts'
import { PLACE_WORDS } from './placeWords.ts'
import { cellKind } from './plainView.ts'
import { flyingStarsReading, flyingStarsText } from './reading.ts'
import { roomFacts, twoFronts } from './rooms.ts'
import { ROOM_WORDS } from './roomWords.ts'

const today = new Date('2026-12-22T05:00:00Z')
const me = kuaProfile(1994, 'male')
const GUAS = [1, 2, 3, 4, 6, 7, 8, 9] as Star[]
const person = (kua: Star): KuaProfile => ({ ...me, kua, dirs: mansions(kua) })
const home = (h: Partial<Home>): Home => ({ id: 'h', name: 'Home', facing: 180, period: 8, ...h })
const LANGS = ['en', 'th'] as const

describe('one bedroom', () => {
  it('never names a part with a 5, and a part with a 5 never says it is good for rest', () => {
    for (const now of [9, 1] as Star[])
      for (const period of [6, 7, 8, 9, 1] as Star[])
        for (let facing = 0; facing < 360; facing += 5) {
          const sectors = readSectors(natalChart(period, facing), now)
          for (const s of sectors) if (hasFive(s) && s.palace !== 'C') {
            expect(['rest', 'both']).not.toContain(cellKind(s, s.palace))
            expect(s.suits.join()).not.toContain('bedroom')
          }
          for (const kua of GUAS) {
            const a = homeAdvice(sectors, person(kua), yearOverlay(now === 9 ? 2026 : 2045).afflictions, now)
            for (const p of [a.sleep, a.sleepAlt]) if (p) expect(hasFive(sectors.find((s) => s.palace === p)!), `period ${period}, ${facing}°`).toBe(false)
          }
        }
  })

  it('calls the bedroom it names a good place, on the plan too', () => {
    // Read before J86: the only star for rest shared its part with a 5, and the page sent people there.
    const h = home({ facing: 210, period: 7 })
    const a = homeAdvice(readSectors(homeChart(h), 9), me, yearOverlay(2026).afflictions, 9)
    expect(a.sleep).not.toBe('SE')
    const facts = roomFacts({ ...h, rooms: { SE: ['bedroom'], [a.sleep]: ['bedroom'] } }, me, today)
    expect(facts.find((f) => f.at === 'SE')).toMatchObject({ cell: 'uneasy', grade: 'fine', better: a.sleep })
    expect(facts.find((f) => f.at === a.sleep)).toMatchObject({ grade: 'good', better: null })
  })
})

describe('the stove', () => {
  it('matches the published table for all eight numbers', () => {
    const table: Record<number, [string, string]> = {
      1: ['SW NE NW W', 'SE E S N'], 3: ['W NW NE SW', 'S N SE E'], 4: ['NE SW W NW', 'N S E SE'], 9: ['NW W SW NE', 'E SE N S'],
      2: ['N SE S E', 'NE W NW SW'], 6: ['S E N SE', 'W NE SW NW'], 7: ['E S SE N', 'NW SW NE W'], 8: ['SE N E S', 'SW NW W NE'],
    }
    for (const kua of GUAS) {
      const k = person(kua)
      const [stand, face] = table[kua].map((x) => x.split(' '))
      expect(FLIGHT.filter((p) => p !== 'C' && stoveFacts(k, p).good).sort()).toEqual([...stand].sort())
      expect([...stoveFacts(k, 'N').knobs].sort()).toEqual([...face].sort())
      expect(stoveFacts(k, 'N').knobs[0]).toBe(face[0])
    }
  })

  it('reads differently for people of opposite groups, puts safety first, and never says a stove harms anyone', () => {
    const at = (kua: Star, h: Partial<Home> = {}) => roomFacts(home({ ...h, rooms: { N: ['kitchen'] } }), person(kua), today)[0]
    expect(at(6).stove!.good).toBe(true)
    expect(at(9).stove!.good).toBe(false)
    for (const lang of LANGS) {
      const w = ROOM_WORDS[lang]
      expect(w.says(at(6))).not.toBe(w.says(at(9)))
      expect(w.todo(at(6), false)[0]).toMatch(/gas|แก๊ส/)
      for (const kua of GUAS) for (const p of FLIGHT) {
        const f = roomFacts(home({ rooms: { [p]: ['kitchen'] } }), person(kua), today)[0]
        expect([w.says(f), ...w.todo(f, true)].join(' ')).not.toMatch(/undefined|harm|illness|\blose\b|ป่วย|เสียเงิน/)
      }
    }
  })

  it('gives a renter nothing about moving or replacing the stove', () => {
    const f = roomFacts(home({ rent: true, rooms: { N: ['kitchen'] } }), me, today)[0]
    expect(ROOM_WORDS.en.todo(f, false).join(' ')).not.toMatch(/new one|knobs|fix drips/)
    expect(ROOM_WORDS.th.todo(f, false).join(' ')).not.toMatch(/เปลี่ยนเตา|ปุ่มเตา|ซ่อม/)
  })
})

describe('a bed for two', () => {
  it('finds a way for every pair: good for both, or good for one and never the worst two for the other', () => {
    for (const a of GUAS) for (const b of GUAS) {
      const [x, y] = [person(a), person(b)]
      const t = bedForTwo(x, y)
      const good = (k: KuaProfile) => [k.dirs.shengQi, k.dirs.tianYi, k.dirs.yanNian, k.dirs.fuWei].includes(t.turn)
      expect(t.turn).not.toBe('W')
      for (const k of [x, y]) expect([k.dirs.jueMing, k.dirs.wuGui]).not.toContain(t.turn)
      expect([good(x), good(y)]).toEqual([t.goodFor !== 'other', t.goodFor !== 'me'])
      // The same bed gets the same answer whoever is reading, unless the two are exactly even.
      if (t.goodFor === 'both') expect(bedForTwo(y, x).goodFor).toBe('both')
    }
  })

  it('names the other person, and follows their saved details', () => {
    const h = home({ rooms: { S: ['bedroom'] }, beds: { S: { id: 'q', name: 'Qi', kua: 1 } } })
    const f = roomFacts(h, me, today)[0]
    expect(f.turn).toHaveLength(1)
    expect(ROOM_WORDS.en.todo(f, false)[0]).toContain('Qi')
    expect(freshBeds([h], [{ id: 'q', name: 'Qiqi', kua: 4 }])[0].beds).toEqual({ S: { id: 'q', name: 'Qiqi', kua: 4 } })
    expect(freshBeds([h], [])[0].beds).toEqual({})
  })
})

describe('luck resting in the middle', () => {
  it('is locked for the published period 8 homes, 2024 to 2043, and says until when', () => {
    const at = (zh: string) => restingLuck(natalChart(8, mountainByZh(zh).centre), 9, 2026)
    for (const zh of ['戌', '乾', '亥']) expect(at(zh)).toMatchObject([{ kind: 'money', until: 2043 }])
    for (const zh of ['辰', '巽', '巳']) expect(at(zh)).toMatchObject([{ kind: 'people', until: 2043 }])
    for (const zh of ['子', '午', '卯', '酉']) expect(at(zh)).toEqual([])
  })
  it('is in the reading, in both languages, with no order to move', () => {
    for (const lang of LANGS) {
      const now = flyingStarsReading({ kua: me, homes: [home({ facing: 315, year: 2015 })], today }, lang).sections.find((s) => s.id === 'home-h-resting')!
      expect(now.plain).toHaveLength(1)
      expect(now.plain![0]).toContain(lang === 'en' ? '2043' : '2586')
      expect(now.plain![0]).not.toMatch(/move|ย้าย/)
    }
  })
})

describe('what is outside', () => {
  const c = natalChart(9, 0)
  it('wants the money side open and the people side solid, and reads north and south by the 20 years', () => {
    const { open, high } = outsideWish(c, 9)
    const read = (at: Palace, kind: 'open' | 'water' | 'high', now: Star = 9) => outsideFacts(natalChart(9, 0), { [at]: kind }, now)[0]
    if (open && open !== high) expect([read(open, 'open').home, read(open, 'high').home]).toEqual(['moneyOpen', 'moneyHigh'])
    if (high && open !== high) expect([read(high, 'high').home, read(high, 'water').home]).toEqual(['peopleHigh', 'peopleOpen'])
    expect([read('N', 'water').area, read('S', 'water').area, read('S', 'high').area, read('E', 'water').area]).toEqual(['waterGood', 'waterLess', 'highGood', null])
    expect([read('N', 'water', 1).area, read('S', 'water', 1).area]).toEqual(['waterLess', 'waterGood'])
  })
  it('saves only what it can read, and a second press takes a side back', () => {
    expect(cleanOutside({ N: 'water', S: 'pool', C: 'open', X: 'high' })).toEqual({ N: 'water' })
    expect(cleanOutside('x')).toBeUndefined()
    expect(toggleOutside(toggleOutside(undefined, 'N', 'open'), 'N', 'high')).toEqual({ N: 'high' })
    expect(toggleOutside({ N: 'high' }, 'N', 'high')).toEqual({})
  })
  it('has something plain to say for every side of every home, and never scares anyone', () => {
    for (const period of [7, 8, 9] as Star[]) for (let facing = 0; facing < 360; facing += 15) for (const kind of OUTSIDE_KINDS) {
      const outside = Object.fromEntries(FLIGHT.filter((p) => p !== 'C').map((p) => [p, kind]))
      for (const lang of LANGS) {
        const r = flyingStarsReading({ kua: me, homes: [home({ name: lang === 'th' ? 'บ้าน' : 'Home', period, facing, outside })], today }, lang)
        const s = r.sections.find((x) => x.id === 'home-h-outside')!
        expect(s.bullets).toHaveLength(8)
        expect(plainProblems(r, lang === 'en' ? ['star', 'stars', 'period', 'sector', 'palace'] : [], lang)).toEqual([])
        const all = [...s.plain!, ...s.bullets!, ...s.paragraphs].join(' ')
        expect(all).not.toMatch(/undefined|NaN|death|disaster|buy|ซื้อ|หายนะ/)
        if (lang === 'th') expect(all).not.toMatch(/[A-Za-z—]|ดาว|ยุค/)
      }
    }
  })
})

describe('condos and rented rooms', () => {
  const condo = home({ kind: 'condo', period: 9, facing: 90, entrance: 200, door: 300 })
  it('shows three sides, and goes by the door only when the balcony stays shut and the door is known', () => {
    const t = twoFronts(condo, me, today)!
    expect([t.by, !!t.building, !!t.door]).toEqual(['balcony', true, true])
    expect(homeChart(condo).facing.palace).toBe('E')
    const shut = { ...condo, shut: true as const }
    expect(homeChart(shut).facing.palace).toBe('NW')
    expect(twoFronts(shut, me, today)).toMatchObject({ by: 'door', balcony: t.balcony, door: t.door })
    expect(homeChart({ ...shut, door: undefined }).facing.palace).toBe('E')
    expect(homeChart({ ...shut, kind: undefined }).facing.palace).toBe('E')
    for (const lang of LANGS) expect(ROOM_WORDS[lang].frontsWhy(twoFronts(shut, me, today)!)).toMatch(/your own door\.|ประตูห้อง$/)
  })
  it('names only parts every side agrees on', () => {
    const [three, two] = [twoFronts(condo, me, today)!, twoFronts({ ...condo, door: undefined }, me, today)!]
    for (const k of ['sleep', 'work', 'quiet'] as const) for (const p of three[k]) expect(two[k]).toContain(p)
  })
  it('tells the AI about all of it', () => {
    const t = flyingStarsText({ kua: me, homes: [{ ...condo, shut: true, rent: true, studio: true, rooms: { S: ['bedroom'] }, beds: { S: { id: 'q', name: 'Qi', kua: 1 } }, outside: { N: 'water' } }], today })
    for (const x of ['own door, as the balcony stays shut', 'Rented:', 'studio', 'shared with Qi, Ming Gua 1', 'Outside: north water']) expect(t).toContain(x)
  })
  it('keeps the Thai free of English letters', () => {
    const w = PLACE_WORDS.th
    for (const x of [...w.studioList, w.studioIntro, w.roomNumber, w.condoMeasure, w.doorLabel, w.doorMissing, w.stoveNote, w.outsideNote, w.outsideHow]) expect(x).not.toMatch(/[A-Za-z—]/)
  })
})
