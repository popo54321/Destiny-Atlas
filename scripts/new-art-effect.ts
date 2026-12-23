// What a later art does to the combined answers (ROADMAP J59): every day of 2027 for three people, with and
// without it. "Changed" is a different headline; "split" is how often the traditions disagree. Run it after
// each new art that joins the combined answer: node scripts/new-art-effect.ts mahabote
import { ARTS, FIRST_NINE } from '../src/arts/registry.ts'
import { loadArts } from '../src/arts/load.ts'
import type { ArtId } from '../src/arts/ids.ts'
import { computeChart, type ChartInput } from '../src/chart/engine/chart.ts'
import { purposeById } from '../src/calendar/purposes.ts'
import { dayAgree, run } from '../src/calendar/gooddays/agree.ts'
import { gdPerson, type GdPerson } from '../src/calendar/gooddays/person.ts'
import type { ArtDay, DayCtx } from '../src/calendar/gooddays/types.ts'
import { BANGKOK, addDays, isoOf } from '../src/core/time/index.ts'

const art = (process.argv[2] ?? 'mahabote') as ArtId
await loadArts([art])
if (!ARTS[art].goodDays) throw new Error(`${art} chooses no days`)

const input = (year: number, month: number, day: number, hour: number, minute: number, timeZone: string, latitude: number, longitude: number, gender: ChartInput['gender']): ChartInput => ({ date: { year, month, day }, time: { hour, minute }, timeZone, latitude, longitude, gender, useTrueSolarTime: true, ziHourRule: 'next-day' })
const PEOPLE: GdPerson[] = [
  gdPerson(computeChart(input(1994, 4, 15, 9, 31, 'Asia/Bangkok', 13.75, 100.5, 'male')), 'A'),
  gdPerson(computeChart(input(1987, 11, 3, 22, 10, 'Europe/London', 51.5, -0.13, 'female')), 'B'),
  gdPerson(computeChart(input(1972, 8, 20, 5, 45, 'Asia/Tokyo', 35.68, 139.69, 'male')), 'C'),
]
const CHOICES: [string, readonly ArtId[]][] = [
  ['First nine', FIRST_NINE],
  ['Thai and Bazi', ['thai', 'bazi']],
  ['Thai', ['thai']],
  ['Western and numerology', ['western', 'numerology']],
]
const percent = (n: number, of: number) => `${Math.round((100 * n) / of)}%`

console.log('Chosen before | Purpose | Changed | Split before | Split after | Good to care or back')
for (const [name, arts] of CHOICES)
  for (const id of ['any', 'wedding', 'move', 'business', 'travel', 'job']) {
    const n = { days: 0, changed: 0, before: 0, after: 0, jump: 0 }
    for (const person of PEOPLE)
      for (let date = { year: 2027, month: 1, day: 1 }; date.year === 2027; date = addDays(date, 1)) {
        const ctx: DayCtx = { date, iso: isoOf(date), weekday: new Date(Date.UTC(date.year, date.month - 1, date.day)).getUTCDay(), purpose: purposeById(id)!, person, place: BANGKOK, daytimeOnly: true }
        const head = (ids: readonly ArtId[]) => dayAgree(ctx, ids.map((a) => run(a, ctx, ctx.purpose)).filter((a): a is ArtDay => !!a)).head
        const [a, b] = [head(arts), head([...arts, art])].map((r) => (r.raw === 'split' ? 'split' : r.verdict))
        n.days++
        if (a !== b) n.changed++
        if (a === 'split') n.before++
        if (b === 'split') n.after++
        const good = (v: unknown) => v === 'good' || v === 'veryGood'
        if ((good(a) && b === 'avoid') || (good(b) && a === 'avoid')) n.jump++
      }
    console.log([name, id, percent(n.changed, n.days), percent(n.before, n.days), percent(n.after, n.days), `${((100 * n.jump) / n.days).toFixed(1)}%`].join(' | '))
  }
