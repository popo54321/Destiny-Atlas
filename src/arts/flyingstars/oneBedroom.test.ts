// A home gets one bedroom and one workroom, whichever part of the page names them (J70,
// docs/world-2026/core/ziwei-fengshui.md, W3).
import { describe, expect, it } from 'vitest'
import { houseAnswer } from '../../sections/compass/reading.ts'
import { kuaProfile, natalChart, yearOverlay, type Palace, type Star } from './flyingstars.ts'
import { hasFive, homeAdvice, readSectors, type Home } from './home.ts'
import { flyingStarsReading } from './reading.ts'
import { roomFacts } from './rooms.ts'
import { PALACE_EN } from './texts.ts'

const today = new Date('2026-12-22T05:00:00Z')
const year = yearOverlay(2026).afflictions
/** One birth year for each of the eight Gua numbers. */
const people = [...new Map(Array.from({ length: 18 }, (_, i) => kuaProfile(1980 + i, i % 2 ? 'male' : 'female')).map((k) => [k.kua, k])).values()]
const P = PALACE_EN

describe('one bedroom and one workroom', () => {
  it('has every Gua number', () => expect(people).toHaveLength(8))

  it('the layout names the bedroom and the workroom of the three answers, for every facing, period and person', () => {
    let moved = 0
    for (const period of [6, 7, 8, 9, 1] as Star[])
      for (let facing = 0; facing < 360; facing += 15) {
        const sectors = readSectors(natalChart(period, facing), 9)
        const starAt = sectors.find((s) => s.palace !== 'C' && s.mountainState === 'prosperous')
        for (const kua of people) {
          const home: Home = { id: 'h', name: 'Home', facing, period }
          const a = homeAdvice(sectors, kua, year, 9)
          const [work, sleep] = flyingStarsReading({ kua, homes: [home], today }).sections.find((s) => s.id === 'home-h-layout')!.plain!
          const at = `period ${period}, ${facing}°, Gua ${kua.kua}: ${sleep}`
          const best = [`the ${P[a.sleep]} is best for a bedroom`, `the ${P[a.sleep]} is the best bedroom`, `the ${P[a.sleep]} is the better bedroom`].filter((t) => sleep.includes(t))
          expect(best, at).toHaveLength(1)
          expect(sleep, at).not.toContain('personally')
          if (starAt && starAt.palace !== a.sleep) {
            moved++
            expect(hasFive(starAt), at).toBe(true)
          }
          expect(work).toMatch(new RegExp(`keep the ${P[a.work]} busy|the ${P[a.work]} is the best place to work`, 'i'))
        }
      }
    expect(moved).toBeGreaterThan(0)
  }, 60_000)

  it('sends the man of 1994 in a home of 1995 facing south to the west, on every page', () => {
    const kua = kuaProfile(1994, 'male')
    const home: Home = { id: 'h', name: 'Home', facing: 180, period: 7, year: 1995, rooms: { NE: ['bedroom'] } }
    const r = flyingStarsReading({ kua, homes: [home], today })
    const of = (id: string) => r.sections.find((s) => s.id === `home-h-${id}`)!
    expect(of('now').plain![0]).toBe('Sleep in the west of the home.')
    expect(of('layout').plain![1]).toBe('The north-east has the best luck for rest, but trouble sits there too, so the west is the better bedroom.')
    expect(of('layout').paragraphs.join(' ')).toContain('use the west for the bedroom')
    // A bedroom already in the north-east is not called one of the best, and the west is offered.
    expect(roomFacts(home, kua, today)[0]).toMatchObject({ grade: 'fine', better: 'W' })
    // The compass page, with nobody chosen, does not call one part the best bedroom and a room to leave empty.
    const c = houseAnswer(180, 7, 'en', null, 1995, today)
    expect(c.rest).toHaveLength(1)
    expect(c.quiet).not.toContain(c.rest[0] as Palace)
  })
})
