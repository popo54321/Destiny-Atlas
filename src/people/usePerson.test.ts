import { describe, expect, it } from 'vitest'
import { DEFAULT_FORM } from '../chart/formState.ts'
import { gdPerson } from '../calendar/gooddays/person.ts'
import type { PeopleState, Person } from './people.ts'
import { chartFor } from './personChart.ts'
import { personFor, personResult, viewsOf } from './usePerson.ts'

const person = (id: string, form: Partial<Person['form']>): Person => ({ id, form: { ...DEFAULT_FORM, ...form }, updated: '2026-12-16T00:00:00Z' })
const testPerson = person('test', { name: 'Test', date: '1990-02-04', time: '04:30', timeUnknown: false, place: { name: 'Bangkok', latitude: 13.75, longitude: 100.5, timeZone: 'Asia/Bangkok', country: 'Thailand' } })
const noName = person('x', { name: '', date: '1987-07-21', time: '12:00', timeUnknown: true })
const broken = person('b', { name: 'Broken', date: '' })
const s: PeopleState = { people: [testPerson, noName, broken], activeId: 'test', meId: 'test' }

describe('personFor', () => {
  it('gives the chart, birth place and every art view the old Good days hook gave', () => {
    const r = personFor(s, testPerson, 'en')
    expect(r.view).not.toBeNull()
    const v = r.view!
    expect(v).toMatchObject({ name: 'Test', index: 0, isMe: true })
    expect(v.birthPlace?.latitude).toBe(13.75)
    expect(v.views.name).toBe('Test')
    expect(v.views.dayBranch).toBe(gdPerson(v.chart, 'Test').dayBranch)
    // Worked out once per chart.
    expect(v.views).toBe(v.views)
    expect(viewsOf(v.chart, 'Test')).toBe(v.views)
  })

  it('labels a person with no name by place in the list, in the language asked for', () => {
    const v = personFor(s, noName, 'en').view!
    expect(v.name).toBe('Person 2')
    expect(personFor(s, noName, 'th').view!.views.name).toBe('คนที่ 2')
    expect(v.isMe).toBe(false)
  })

  it('keeps the error when the birth details give no chart', () => {
    const r = personResult(s, broken, chartFor(broken.form), 'en')
    expect(r.view).toBeNull()
    expect(r.chart).toBeUndefined()
    expect(r.name).toBe('Broken')
    expect(typeof r.error).toBe('string')
  })
})
