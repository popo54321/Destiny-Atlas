// @vitest-environment happy-dom
// Pages that work something long out in steps: the page draws at once and the same result follows.
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, it, vi } from 'vitest'
import '../arts/everyArt.ts'
import { computeChart } from '../chart/engine/chart.ts'
import { gdPerson } from '../calendar/gooddays/person.ts'
import { whole } from '../core/steps.ts'
import FestivalsPage from '../pages/festivals/FestivalsPage.tsx'
import { yearAhead, yearAheadInSteps } from '../yearahead/yearAhead.ts'

it('Festivals draws first, with the list a moment later', async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  const box = document.body.appendChild(document.createElement('div'))
  const root = createRoot(box)
  await act(async () => root.render(<FestivalsPage go={() => {}} tabs={[]} />))
  await vi.waitFor(async () => {
    await act(async () => {})
    expect(box.querySelectorAll('.shelf-card').length).toBeGreaterThan(20)
  }, 20_000)
  expect(box.querySelector('.moo-loading')).toBeNull()
  await act(async () => root.unmount())
})

it('Year ahead stops often, and gives the same year as all at once', () => {
  const me = gdPerson(computeChart({ date: { year: 1994, month: 4, day: 15 }, time: { hour: 9, minute: 31 }, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' }), 'Po')
  let stops = 0
  const steps = yearAheadInSteps(me, { year: 2027, month: 1 })
  const counted = (function* () {
    let r = steps.next()
    for (; !r.done; r = steps.next()) yield void stops++
    return r.value
  })()
  expect(whole(counted)).toEqual(yearAhead(me, { year: 2027, month: 1 }))
  expect(stops).toBeGreaterThan(100)
})
