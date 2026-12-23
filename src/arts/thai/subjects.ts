// Thai astrology in the readings by subject (systems/subjects.ts, ROADMAP J37): what the art says about
// love, work, money, health and family.
import { pick } from '../../i18n/lang.ts'
import { DAY_PLANET_BODY } from './thai.ts'
import { thaiReading } from './reading.ts'
import { dignityScore, weigh } from './weigh.ts'
import { THAI_WORDS } from './words.ts'
import { easeOf, readingOf, section } from '../../systems/subjectRead.ts'
import type { ArtSubjects, Read } from '../../systems/subjectRead.ts'
import type { SubjectId } from '../../systems/subjects.types.ts'

const THAI_HOUSE: Partial<Record<SubjectId, number>> = { love: 7, work: 10, money: 2, family: 4 }
const THAI_HOUSE_TH: Record<number, string> = { 2: 'กดุมภะ', 4: 'พันธุ', 7: 'ปัตนิ', 10: 'กัมมะ' }
/** The places of the ทักษา wheel that stand for a subject; love is Venus, who stands for it in every chart. */
const THAI_TAKSA = { work: 'เดช', money: 'ศรี', health: 'อายุ', family: 'บริวาร' } as const

const read: Read = (x, s, w) => {
  const c = x.thai()
  if (!c) return null
  const r = readingOf(x, 'thai', () => thaiReading(c, x.lang))
  const t = pick(THAI_WORDS, x.lang)
  const houses = section(r, 'houses')
  const planets = section(r, 'planets')
  const h = THAI_HOUSE[s]
  const byHouse = c.houses && h ? c.houses[h - 1] : null
  const lord = byHouse ? byHouse.lord : s === 'love' ? 6 : c.taksa[THAI_TAKSA[s]]
  const body = DAY_PLANET_BODY[lord]
  const at = c.planets.findIndex((p) => p.key === body)
  // A strong owner in a house of effort (6 8 12) does well for more work: good and hard sides, as the reading says.
  const ease = byHouse && weigh(c.planets[at]) === 'earned' ? 'mixed' : easeOf(dignityScore(c.planets[at]))
  const p = t.plainBody[body]
  const say = [byHouse ? w.house(s, ease) : w.planet(s, ease)]
  const why: string[] = []
  if (byHouse) {
    if (byHouse.lordHouse !== h) say.push(w.tied(t.plainHouse[byHouse.lordHouse - 1]))
    const here = byHouse.bodies.find((b) => b !== body && !(s === 'love' && b === 'venus'))
    // A planet at its best says nothing useful of a house that needs care.
    if (here && ease !== 'care') say.push(w.sits(t.plainBody[here].label, t.plainBody[here].gift))
    why.push(houses.bullets![h! - 1])
  } else if (s !== 'love') why.push(w.why.taksa(THAI_TAKSA[s], t.dayPlanetName(lord)))
  why.push(planets.bullets![at])
  const day = t.plainDay[lord].name
  // The planet's gift says nothing of use about the body, so health keeps to plain habits.
  const todo = s === 'health' ? w.todo.health[ease] : s === 'money' && lord === c.taksa['ศรี'] ? w.askDay(day) : ease === 'care' ? w.watch(p.watch) : w.lean(p.gift)
  return { say, ease, todo, term: byHouse ? `ภพที่ ${h} ${THAI_HOUSE_TH[h!]}` : s === 'love' ? 'ดาวศุกร์' : `ทักษา ${THAI_TAKSA[s]}`, why }
}

export const thaiSubjects: ArtSubjects = { read }
