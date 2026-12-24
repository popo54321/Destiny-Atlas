// Renders every group page, the All systems page and every themed calendar to
// HTML, to be sure nothing throws. localStorage is a simple in-memory stand-in.
import { describe, expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import '../../arts/everyArt.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import CalendarPage from '../calendar/CalendarPage.tsx'
import GroupPage from './GroupPage.tsx'
import { GROUPS } from '../../systems/groups.ts'
import SystemsPage from './SystemsPage.tsx'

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

describe('group pages render', () => {
  for (const g of GROUPS) {
    it(g.id, () => {
      const html = renderToString(<GroupPage group={g} chart={testPerson} name="Test" personId="p1" />)
      expect(html).toContain(`together-${g.id}`)
      for (const a of g.arts) expect(html).toContain(`id="art-${a}"`)
      expect(html).toContain('--accent:')
    })
  }
  it('opens on the card of main results, with every art closed (answer first, J20)', () => {
    const g = GROUPS[0]
    const html = renderToString(<GroupPage group={g} chart={testPerson} name="Test" personId="p1" />)
    expect(html.indexOf(`together-${g.id}`)).toBeLessThan(html.indexOf(`id="art-${g.arts[0]}"`))
    for (const a of g.arts) {
      expect(html).toContain(`id="art-${a}"`)
      expect(html).not.toContain(`id="art-body-${a}"`)
    }
    expect(html).toContain('Full reading')
    // Where the arts agree or differ folds up under the card.
    expect(html).toMatch(/<details class="together-more"><summary[^>]*>Where they meet/)
  })
  it('an art asked for starts open; the others stay closed', () => {
    const g = GROUPS[0]
    const html = renderToString(<GroupPage group={g} chart={testPerson} name="Test" personId="p1" focus={g.arts[1]} />)
    expect(html).toContain(`id="art-body-${g.arts[1]}"`)
    for (const a of g.arts.filter((x) => x !== g.arts[1])) {
      expect(html).toContain(`id="art-${a}"`)
      expect(html).not.toContain(`id="art-body-${a}"`)
    }
    expect(html).toContain(`together-${g.id}`)
  })
  it('reads numerology with Thai on one card, when it comes along as an extra', () => {
    const thai = GROUPS.find((g) => g.id === 'thai')!
    const html = renderToString(<GroupPage group={thai} only={['thai']} extra={['numerology']} chart={testPerson} name="Test" personId="p1" />)
    expect(html).toContain('together-thai')
    expect(html).toContain('id="art-thai"')
    expect(html).toContain('id="art-numerology"')
    expect(html.match(/class="together-art"/g)).toHaveLength(2)
  })
  it('leaves out the notes for a single art chosen in the header', () => {
    const g = GROUPS[0]
    const html = renderToString(<GroupPage group={g} only={[g.arts[0]]} chart={testPerson} name="Test" personId="p1" />)
    expect(html).toContain('At a glance')
    expect(html).not.toContain('together-more')
  })
  it('All systems page lists every group', () => {
    const html = renderToString(<SystemsPage onPick={() => {}} onPickGroup={() => {}} />)
    for (const g of GROUPS) expect(html).toContain(`<h2>${g.name}`)
  })
})

describe('calendars render in their theme', () => {
  for (const art of GROUPS.flatMap((g) => g.arts)) {
    it(art, () => {
      localStorage.setItem('bazi.calendarArt', art)
      localStorage.setItem('bazi.calendarView.v1', 'arts')
      const html = renderToString(<CalendarPage />)
      expect(html).toContain('cal-theme')
    })
  }
})
