// The bracelet maker (ROADMAP J2): the bead maths for a wrist and bead size, the lucky colours mapped
// onto the stones' colours, and the colours to avoid left out.
import { describe, expect, it } from 'vitest'
import { computeChart, type ChartInput } from '../../chart/engine/chart.ts'
import { thaiPersonLuck } from '../../arts/thai/lucky.ts'
import { personLuck } from '../../lucky/forPerson.ts'
import { sw, type ArtLuck } from '../../lucky/lucky.ts'
import { STONES } from '../../sections/charms/data.ts'
import { STONE_COLOURS } from '../../sections/charms/types.ts'
import { BIRTH_STONES, PRECIOUS, SOFT, clash } from '../../sections/charms/braceletRules.ts'
import { WRIST_WAYS } from '../../sections/charms/braceletGuide.ts'
import { BEAD_HEX, SWATCH_COLOURS, alternatives, beadCounts, beadRing, birthPick, braceletSize, colourScore, leftOut, palette, pickStones, swatchColours, withSwaps, wristWay } from './bracelet.ts'

const luck = (art: ArtLuck['art'], rows: { occasion: string; colours: string[]; avoid?: boolean }[]): ArtLuck => ({
  art,
  title: { en: art, th: art },
  basis: { en: '', th: '' },
  rows: rows.map((r) => ({ occasion: { en: r.occasion, th: r.occasion }, colours: r.colours.map((c) => sw('#000000', c, c)), avoid: r.avoid })),
})

describe('bead maths', () => {
  it('adds 1 cm for a close fit and 2 cm for a loose one, then divides by the bead size', () => {
    // 16 cm + 1 = 17 cm = 170 mm; 170 ÷ 8 = 21.25, so 21 beads coming to 16.8 cm; cord 16.8 + 10.
    expect(braceletSize(16, 8, 'close')).toEqual({ wristCm: 16, targetCm: 17, beadMm: 8, beads: 21, lengthCm: 16.8, cordCm: 26.8 })
    // 16 + 2 = 18 cm; 180 ÷ 8 = 22.5, which rounds to 23 beads, 18.4 cm.
    expect(braceletSize(16, 8, 'loose')).toMatchObject({ targetCm: 18, beads: 23, lengthCm: 18.4, cordCm: 28.4 })
    expect(braceletSize(15.5, 6, 'close')).toMatchObject({ targetCm: 16.5, beads: 28, lengthCm: 16.8 })
  })

  it('matches the Perles & Co table for a 19 cm bracelet', () => {
    // A 17 cm wrist with 2 cm of room is 19 cm: 48, 32, 24 and 19 beads of 4, 6, 8 and 10 mm.
    expect([4, 6, 8, 10].map((mm) => braceletSize(17, mm, 'loose').beads)).toEqual([48, 32, 24, 19])
  })

  it('keeps the wrist between 10 and 30 cm', () => {
    expect(braceletSize(3, 8, 'close').wristCm).toBe(10)
    expect(braceletSize(55, 8, 'close').wristCm).toBe(30)
    expect(braceletSize(Number.NaN, 8, 'close').wristCm).toBe(10)
  })

  // J33: the main stone (the birth weekday's own) takes every other bead; before, all had equal turns.
  it('gives the main stone every other bead, the others taking turns between', () => {
    expect(beadRing(7, 3)).toEqual([0, 1, 0, 2, 0, 1, 0])
    expect(beadRing(4, 1)).toEqual([0, 0, 0, 0])
    expect(beadCounts(21, 3)).toEqual([11, 5, 5])
    expect(beadCounts(23, 3)).toEqual([12, 6, 5])
    expect(beadCounts(23, 2).reduce((a, b) => a + b)).toBe(23)
    expect(beadRing(10, 0)).toEqual([])
  })
})

describe('colours to stones', () => {
  it('maps the lucky colour names onto the stones’ colours', () => {
    expect(swatchColours('light blue')).toEqual(['blue'])
    expect(swatchColours('navy blue')).toEqual(['blue'])
    expect(swatchColours('gold')).toEqual(['yellow'])
    expect(swatchColours('Red')).toEqual(['red'])
    expect(swatchColours('white')).toEqual(['white', 'clear'])
    expect(swatchColours('grey')).toEqual(['grey']) // smoky quartz; before J33 a grey to avoid was lost
    expect(swatchColours('no such colour')).toEqual([])
  })

  it('knows every colour name the arts use', () => {
    const names = new Set<string>()
    // Many birth dates, so every element, planet, star and number comes up.
    for (let i = 0; i < 40; i++) {
      const input = { date: { year: 1960 + i, month: (i % 12) + 1, day: (i * 7) % 28 + 1 }, time: { hour: (i * 5) % 24, minute: 10 }, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender: i % 2 ? 'male' : 'female', useTrueSolarTime: false, ziHourRule: 'next-day' } as ChartInput
      for (const l of personLuck(computeChart(input))) for (const r of l.rows) for (const c of r.colours) names.add(c.name.en)
    }
    for (let p = 1 as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8; p <= 8; p++) for (const r of thaiPersonLuck(p).rows) for (const c of r.colours) names.add(c.name.en)
    expect(names.size).toBeGreaterThan(20)
    for (const n of names) expect(Object.keys(SWATCH_COLOURS), n).toContain(n)
    for (const c of STONE_COLOURS) expect(BEAD_HEX[c]).toMatch(/^#[0-9a-f]{6}$/)
  })

  it('counts the wish’s own rows double', () => {
    const p = palette([luck('vedic', [{ occasion: 'Money', colours: ['green'] }, { occasion: 'Every day', colours: ['red', 'green'] }])], 'money')
    expect(colourScore(p, 'green')).toBe(2) // it was 3, though the rule says double
    expect(colourScore(p, 'red')).toBe(1)
    expect(colourScore(p, 'blue')).toBe(0)
  })
})

describe('the avoid list', () => {
  const thaiAndChinese = [
    luck('thai', [
      { occasion: 'Work', colours: ['green'] },
      { occasion: 'Money', colours: ['pink'] },
      { occasion: 'Avoid', colours: ['light blue'], avoid: true },
    ]),
    luck('bazi', [
      { occasion: 'Every day', colours: ['black', 'navy blue'] },
      { occasion: 'Love and marriage', colours: ['red', 'pink'] },
    ]),
  ]

  it('leaves out a colour any tradition avoids, whatever the others say', () => {
    const p = palette(thaiAndChinese, null)
    expect(p.avoid.get('blue')).toEqual(['thai'])
    expect(p.lucky.get('blue')).toEqual(['bazi'])
    expect(colourScore(p, 'blue')).toBe(-1)
    const picks = pickStones(STONES, p, null)
    expect(picks.length).toBe(3)
    for (const x of picks) {
      expect(x.colour).not.toBe('blue')
      expect(x.stone.colours).toContain(x.colour)
    }
    // A blue and green stone can still be picked in green; an only-blue one never.
    // Blue sapphire is never a bead stone (J33), so it is not listed here.
    expect(leftOut(STONES, p).map((s) => s.id)).toEqual(['lapis-lazuli', 'aquamarine'])
  })

  it('picks stones that fit the wish first, each in a different colour, all from the stone list', () => {
    const picks = pickStones(STONES, palette(thaiAndChinese, 'love'), 'love')
    expect(picks[0].stone.wishes).toContain('love')
    expect(picks[0].colour).toBe('pink') // pink is lucky in both, and for love in the Chinese chart
    expect(new Set(picks.map((x) => x.colour)).size).toBe(picks.length)
    for (const x of picks) expect(STONES).toContain(x.stone)
  })

  it('never uses the Thai กาลกิณี colour for any birth day', () => {
    for (let p = 1 as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8; p <= 8; p++) {
      const l = thaiPersonLuck(p)
      const bad = l.rows.filter((r) => r.avoid).flatMap((r) => r.colours.flatMap((c) => swatchColours(c.name.en)))
      for (const wish of [null, 'money', 'love', 'calm'] as const) for (const x of pickStones(STONES, palette([l], wish), wish)) expect(bad).not.toContain(x.colour)
    }
  })

  it('goes by the wish alone when the traditions give no colours', () => {
    const picks = pickStones(STONES, palette([], 'study'), 'study')
    expect(picks.length).toBeGreaterThan(0)
    expect(picks[0].stone.wishes).toContain('study')
    expect(picks[0].arts).toEqual([])
  })
})

const DAYS = [1, 2, 3, 4, 5, 6, 7, 8] as const
const WISHES = [null, 'love', 'money', 'work', 'health', 'calm', 'protection', 'study', 'luck'] as const

describe('the stones a master would hand over (J33)', () => {
  it('puts the birth weekday’s own stone first for every birth day, and it is not one to avoid', () => {
    for (const d of DAYS)
      for (const wish of WISHES) {
        const p = palette([thaiPersonLuck(d)], wish)
        const picks = pickStones(STONES, p, wish, { birth: d })
        expect(BIRTH_STONES[d].stones, `${d} ${wish}`).toContain(picks[0].stone.id)
        expect(picks[0].role).toBe('birth')
        expect(picks[0].stone.colours).toContain(picks[0].colour)
        expect(p.avoid.has(picks[0].colour)).toBe(false)
        expect(picks.length, `${d} ${wish}`).toBe(3)
      }
  })

  it('never strings precious or soft stones, and different birth days get different bracelets', () => {
    const sets = new Set<string>()
    for (const d of DAYS)
      for (const wish of WISHES) {
        const picks = pickStones(STONES, palette([thaiPersonLuck(d)], wish), wish, { birth: d })
        for (const x of picks) {
          expect(Object.keys(PRECIOUS)).not.toContain(x.stone.id)
          expect(Object.keys(SOFT)).not.toContain(x.stone.id)
        }
        if (!wish) sets.add(picks.map((x) => x.stone.id).join())
      }
    expect(sets.size).toBe(8)
  })

  it('gives a Friday money bracelet its money colour, pink, and no grey, brown-grey or black stone', () => {
    const p = palette([thaiPersonLuck(6)], 'money')
    const picks = pickStones(STONES, p, 'money', { birth: 6 })
    expect(picks[0].stone.id).toBe('lapis-lazuli')
    expect(picks[1]).toMatchObject({ colour: 'pink', role: 'wishColour', wishArts: ['thai'] })
    expect(picks.map((x) => x.stone.id)).not.toContain('diamond')
    expect(p.avoid.get('grey')).toEqual(['thai'])
    expect(p.avoid.get('black')).toEqual(['thai'])
    // Smoky quartz comes in brown too, but it can be grey, so it stays out.
    expect(leftOut(STONES, p).map((s) => s.id)).toEqual(expect.arrayContaining(['smoky-quartz', 'black-obsidian', 'black-tourmaline']))
  })

  it('leaves the birth stone out when another chosen tradition avoids its colour', () => {
    const p = palette([thaiPersonLuck(6), luck('bazi', [{ occasion: 'Avoid', colours: ['navy blue'], avoid: true }])], null)
    expect(birthPick(STONES, p, null, 6)).toBeNull()
    expect(pickStones(STONES, p, null, { birth: 6 }).map((x) => x.colour)).not.toContain('blue')
    expect(birthPick(STONES, p, null, null)).toBeNull()
  })

  it('keeps the pairs Indian astrology bars apart, in the picks and in the swaps', () => {
    const c = (id: string, colour: 'red' | 'orange' | 'blue' | 'yellow' | 'purple' | 'white') => ({ id, colour })
    expect(clash(c('ruby', 'red'), c('blue-sapphire', 'blue'))).toBe(true)
    expect(clash(c('lapis-lazuli', 'blue'), c('garnet', 'red'))).toBe(true)
    expect(clash(c('garnet', 'orange'), c('moonstone', 'white'))).toBe(true)
    expect(clash(c('garnet', 'red'), c('moonstone', 'white'))).toBe(false)
    let barred = 0
    for (const d of DAYS)
      for (const wish of WISHES) {
        const p = palette([thaiPersonLuck(d)], wish)
        const any = pickStones(STONES, p, wish, { birth: d })
        if (any.some((x, i) => any.slice(i + 1).some((y) => clash({ id: x.stone.id, colour: x.colour }, { id: y.stone.id, colour: y.colour })))) barred++
        const picks = pickStones(STONES, p, wish, { birth: d, indian: true })
        const all = picks.flatMap((_, slot) => alternatives(STONES, p, wish, picks, slot, { birth: d, indian: true }).map((alt) => picks.map((x, i) => (i === slot ? alt : x))))
        for (const set of [picks, ...all]) set.forEach((x, i) => set.slice(i + 1).forEach((y) => expect(clash({ id: x.stone.id, colour: x.colour }, { id: y.stone.id, colour: y.colour }), `${x.stone.id} + ${y.stone.id}`).toBe(false)))
      }
    // Without the rule some bracelets do hold such a pair, so the rule does something.
    expect(barred).toBeGreaterThan(0)
  })

  it('swaps a stone for another that fits, and passes over a swap that does not', () => {
    const p = palette([thaiPersonLuck(6)], 'money')
    const picks = pickStones(STONES, p, 'money', { birth: 6 })
    const alts = alternatives(STONES, p, 'money', picks, 2, { birth: 6 })
    expect(alts.length).toBeGreaterThan(2)
    for (const x of alts) {
      expect(picks.map((y) => y.stone.id)).not.toContain(x.stone.id)
      expect(p.avoid.has(x.colour)).toBe(false)
      expect(Object.keys(PRECIOUS)).not.toContain(x.stone.id)
    }
    const swapped = withSwaps(STONES, p, 'money', picks, { 2: alts[0].stone.id })
    expect(swapped.map((x) => x.stone.id)).toEqual([picks[0].stone.id, picks[1].stone.id, alts[0].stone.id])
    expect(withSwaps(STONES, p, 'money', picks, { 1: 'diamond', 9: 'jade' })).toEqual(picks)
  })

  it('gives the wrist rule that fits the purpose', () => {
    const only = (...c: string[]) => WRIST_WAYS.filter((x) => c.includes(x.culture))
    expect(wristWay(WRIST_WAYS, 'money')).toMatchObject({ way: { culture: 'chinese' }, fits: true })
    // The Chinese source speaks of money bracelets and the Indian one of a thread: not an answer for love.
    expect(wristWay(WRIST_WAYS, 'love')).toMatchObject({ way: { culture: 'japanese' }, fits: true })
    expect(wristWay(only('chinese'), 'love')).toMatchObject({ way: { culture: 'chinese' }, fits: false })
    expect(wristWay(only('indian'), null)).toMatchObject({ way: { culture: 'indian' }, fits: false })
    expect(wristWay(only('thai'), 'money')).toMatchObject({ way: { culture: 'thai' }, fits: true })
  })
})
