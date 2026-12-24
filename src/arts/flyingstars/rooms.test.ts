// @vitest-environment happy-dom
// Your rooms on the plan, a condo's two readings, and homes saved before either existed (J42).
import { afterEach, describe, expect, it } from 'vitest'
import { plainProblems } from '../../reading/plainCheck.ts'
import type { Star } from '../../core/luoshu/index.ts'
import { FLIGHT, kuaProfile, yearOverlay, type Palace } from './flyingstars.ts'
import { loadHomes, saveHomes, type Home } from './home.ts'
import { ROOM_KINDS, type RoomPlan } from './home.types.ts'
import { flyingStarsReading, flyingStarsText } from './reading.ts'
import { VASTU, kimonView, placedRooms, roomFacts, roomGrade, toggleRoom, twoFronts, vastuView } from './rooms.ts'
import { ROOM_WORDS } from './roomWords.ts'

const KEY = 'bazi.flyingstars.homes.v1'
const today = new Date('2026-12-22T05:00:00Z')
const kua = kuaProfile(1994, 'male')
const EVERY: RoomPlan = Object.fromEntries(FLIGHT.map((p) => [p, [...ROOM_KINDS]]))
const BANNED = ['Gua', 'Kua', 'period', 'qi', 'sector', 'sectors', 'formation', 'star', 'stars', 'natal', 'palace', 'element', 'facing star', 'mountain star']
const BANNED_TH = ['ดาว', 'ยุค', 'กัว', 'ไท้ส่วย', 'ชี่', 'ธาตุ', 'แปดทิศ', 'จุดอ่อน', 'หายนะ', 'ความตาย']

afterEach(() => localStorage.clear())

describe('saved homes', () => {
  it('opens a home saved before J42 exactly as it was, and reads it the same', () => {
    const old = [{ id: 'a', name: 'Old house', facing: 40, period: 8, year: 2010 }, { id: 'b', name: 'Office', facing: 180, period: 9 }]
    localStorage.setItem(KEY, JSON.stringify({ test: old }))
    expect(loadHomes('test')).toEqual(old)
    const ids = flyingStarsReading({ kua, homes: loadHomes('test'), today }).sections.map((s) => s.id)
    expect(ids.some((x) => x.endsWith('-rooms') || x.endsWith('-condo'))).toBe(false)
    expect(flyingStarsText({ kua, homes: loadHomes('test'), today })).not.toMatch(/Rooms:|condo/)
  })

  it('keeps the rooms, the condo and its entrance with the home, and drops what it cannot read', () => {
    const home: Home = { id: 'c', name: 'Condo', facing: 90, period: 9, kind: 'condo', entrance: 200, rooms: { S: ['bedroom', 'desk'] } }
    saveHomes('test', [home])
    expect(loadHomes('test')).toEqual([home])
    localStorage.setItem(KEY, JSON.stringify({ test: [{ ...home, kind: 'boat', entrance: 'x', rooms: { S: ['bedroom', 'pool'], Q: ['desk'], N: 'desk' } }] }))
    expect(loadHomes('test')).toEqual([{ id: 'c', name: 'Condo', facing: 90, period: 9, rooms: { S: ['bedroom'] } }])
  })
})

describe('the plan', () => {
  it('puts a room in, takes it out, and allows several in one part and one in several', () => {
    let p = toggleRoom(undefined, 'S', 'desk')
    p = toggleRoom(p, 'S', 'bedroom')
    p = toggleRoom(p, 'N', 'bedroom')
    expect(p).toEqual({ S: ['bedroom', 'desk'], N: ['bedroom'] })
    expect(placedRooms(p)).toHaveLength(3)
    expect(toggleRoom(toggleRoom(toggleRoom(p, 'S', 'desk'), 'S', 'bedroom'), 'N', 'bedroom')).toEqual({})
  })

  it('grades a room by what its part is good for', () => {
    expect(roomGrade('bedroom', 'rest')).toBe('good')
    expect(roomGrade('bedroom', 'money')).toBe('fine')
    expect(roomGrade('desk', 'money')).toBe('good')
    expect(roomGrade('toilet', 'weak')).toBe('good')
    expect(roomGrade('kitchen', 'centre')).toBe('care')
  })

  it('says to leave the year’s worst square alone until 4 February, and never turns the bed west or the desk to the Grand Duke', () => {
    const { five, taiSui } = yearOverlay(2026).afflictions
    for (let y = 1950; y < 2010; y++) {
      const facts = roomFacts({ id: 'x', name: 'Home', facing: 40, period: 8, rooms: EVERY }, kuaProfile(y, y % 2 ? 'male' : 'female'), today)
      expect(facts.filter((f) => f.year === 'five').every((f) => f.at === five)).toBe(true)
      for (const f of facts.filter((x) => x.kind === 'bedroom')) expect(f.turn).not.toContain('W')
      for (const f of facts.filter((x) => x.kind === 'desk')) expect(f.turn).not.toContain(taiSui.palace)
      expect(facts.filter((f) => f.kind === 'bedroom' || f.kind === 'desk').every((f) => f.turn.length === 2)).toBe(true)
    }
    const f = roomFacts({ id: 'x', name: 'Home', facing: 40, period: 8, rooms: { [five]: ['bedroom'] } }, kua, today)[0]
    expect(ROOM_WORDS.en.year(f)).toContain('Until 4 February 2027')
    expect(ROOM_WORDS.th.year(f)).toContain('4 กุมภาพันธ์ 2570')
  })

  it('gives every room in every part something free to do, before any object', () => {
    for (let facing = 0; facing < 360; facing += 15)
      for (const f of roomFacts({ id: 'x', name: 'Home', facing, period: 8, rooms: EVERY }, kua, today))
        for (const lang of ['en', 'th'] as const) {
          const w = ROOM_WORDS[lang]
          const all = [w.says(f), ...w.todo(f, true), ...w.todo(f, false), w.year(f) ?? '', w.vastu(f.kind, vastuView(f.kind, f.at)), w.roomAt(f.kind, f.at)]
          const k = kimonView(f.kind, f.at)
          if (k) all.push(w.kimon(f.kind, f.at, k))
          expect(w.todo(f, false).length).toBeGreaterThan(0)
          for (const t of all) {
            expect(t).not.toMatch(/undefined|NaN|death|disaster|a storage/)
            if (lang === 'th') expect(t).not.toMatch(/[A-Za-z—]|จุดอ่อน|แน่ๆ|หายนะ/)
          }
          for (const t of w.todo(f, true)) expect(t).not.toMatch(/buy|metal|ซื้อ|โลหะ/)
        }
  })
})

describe('Vastu and the Japanese north-east', () => {
  it('puts the kitchen south-east, the main bedroom south-west and prayer north-east, as the sources agree', () => {
    expect([VASTU.kitchen.best, VASTU.bedroom.best, VASTU.shelf.best]).toEqual([['SE'], ['SW'], ['NE']])
    for (const k of ROOM_KINDS) expect(VASTU[k].best.some((p) => VASTU[k].care.includes(p)), k).toBe(false)
  })
  it('keeps the door, kitchen and toilet out of the north-east and south-west only', () => {
    const care = (FLIGHT as Palace[]).flatMap((p) => ROOM_KINDS.filter((k) => kimonView(k, p) === 'care').map((k) => `${k} ${p}`))
    expect(care.sort()).toEqual(['door NE', 'door SW', 'kitchen NE', 'kitchen SW', 'toilet NE', 'toilet SW'])
    expect(kimonView('bedroom', 'NE')).toBe('fine')
  })
})

describe('a condo read two ways', () => {
  const condo: Home = { id: 'c', name: 'Condo', facing: 90, period: 9, kind: 'condo' }
  it('waits for the entrance, and is only for condos', () => {
    expect(twoFronts(condo, kua, today)).toBeNull()
    expect(twoFronts({ ...condo, kind: undefined, entrance: 200 }, kua, today)).toBeNull()
  })
  it('gives one answer when both sides give the same chart', () => {
    expect(twoFronts({ ...condo, entrance: 91 }, kua, today)!.same).toBe(true)
    expect(twoFronts({ ...condo, entrance: 200 }, kua, today)!.same).toBe(false)
  })
  it('reads the balcony as the front, and names only parts both agree on', () => {
    const t = twoFronts({ ...condo, entrance: 200 }, kua, today)!
    const alone = twoFronts({ ...condo, facing: 200, entrance: 90 }, kua, today)!
    expect(t.balcony).toEqual(alone.building)
    expect(t.sleep).toEqual(alone.sleep)
  })
})

describe('the reading', () => {
  it('stays plain in both languages for any condo and any rooms', () => {
    for (let i = 0; i < 160; i++) {
      const rooms: RoomPlan = i % 3 ? Object.fromEntries(FLIGHT.filter((_, j) => (i + j) % 3 === 0).map((p, j) => [p, ROOM_KINDS.filter((_, n) => (n + i + j) % 4 === 0)]).filter(([, k]) => k.length)) : EVERY
      const home: Home = { id: 'x', name: i % 2 ? 'บ้าน' : 'Home', facing: (i * 37) % 360, period: ((i % 9) + 1) as Star, kind: 'condo', entrance: (i * 71 + 11) % 360, rooms }
      const mine = (lang: 'en' | 'th') => {
        const r = flyingStarsReading({ kua: kuaProfile(1950 + (i % 60), i % 2 ? 'male' : 'female'), homes: [{ ...home, name: lang === 'th' ? 'บ้าน' : 'Home' }], today }, lang)
        expect(plainProblems(r, lang === 'en' ? BANNED : [], lang)).toEqual([])
        return r.sections.filter((s) => s.id === 'home-x-rooms' || s.id === 'home-x-condo')
      }
      expect(mine('en')).toHaveLength(2)
      for (const s of mine('th')) for (const t of [s.title, ...s.paragraphs, ...(s.bullets ?? []), ...s.plain!]) {
        expect(t).not.toMatch(/[A-Za-z]/)
        for (const b of BANNED_TH) expect(t.includes(b), `${b} in ${t}`).toBe(false)
      }
    }
  })
  it('tells the AI export about the rooms and the entrance', () => {
    const t = flyingStarsText({ kua, homes: [{ id: 'c', name: 'Condo', facing: 90, period: 9, kind: 'condo', entrance: 200, rooms: { S: ['bedroom'], NE: ['toilet'] } }], today })
    expect(t).toContain('Rooms: bedroom south, toilet north-east')
    expect(t).toContain('main entrance faces')
  })
})
