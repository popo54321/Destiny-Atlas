// @vitest-environment happy-dom
// The hours on a Good days card are folded, the best time stays in sight, and paper shows them all (ROADMAP J47).
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, describe, expect, it } from 'vitest'
import type { ArtDay } from '../../calendar/gooddays/types.ts'
import ArtBlock from './ArtBlock.tsx'

;(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true
const box = document.createElement('div')
document.body.append(box)
const root = createRoot(box)
afterEach(() => act(() => root.render(null)))

const day: ArtDay = {
  art: 'bazi', score: 3, grade: 'Good', reasons: ['A lucky day.'], warnings: ['Watch out.'], best: '09:00–11:00: a lucky hour',
  slots: [
    { from: 0, to: 540, rating: 'poor', label: 'Night' },
    { from: 540, to: 660, rating: 'good', label: 'Snake hour' },
    { from: 660, to: 1440, rating: 'fair', label: 'Rest' },
  ],
}
const show = (a: ArtDay) => act(() => root.render(<ArtBlock a={a} iso="2027-01-08" showName={false} waking={false} lang="en" />))

describe('the hours on a Good days card', () => {
  it('are folded, with the best time, the reasons and the count in sight', () => {
    show(day)
    expect(box.querySelector<HTMLDetailsElement>('.gd-hours')!.open).toBe(false)
    expect(box.querySelectorAll('.gd-slot-list li')).toHaveLength(0)
    for (const t of ['Best time: 09:00–11:00', 'A lucky day.', 'Watch out.', 'Every hour of the day', '1 good out of 3']) expect(box.textContent).toContain(t)
  })
  it('show the good times when the art names no best one, joined where they touch', () => {
    show({ ...day, best: undefined, slots: [...day.slots!.slice(0, 2), { from: 660, to: 780, rating: 'good', label: 'Horse hour' }, { from: 780, to: 1440, rating: 'poor', label: 'Rest' }] })
    expect(box.textContent).toContain('Good times: 09:00–13:00')
  })
  it('open to print, and fold again after', () => {
    show(day)
    act(() => void window.dispatchEvent(new Event('beforeprint')))
    expect(box.querySelector<HTMLDetailsElement>('.gd-hours')!.open).toBe(true)
    expect(box.querySelectorAll('.gd-slot-list li')).toHaveLength(3)
    act(() => void window.dispatchEvent(new Event('afterprint')))
    expect(box.querySelector<HTMLDetailsElement>('.gd-hours')!.open).toBe(false)
  })
  it('leave the note alone for an art with no hours', () => {
    show({ ...day, slots: undefined, slotsNote: 'This art reads the whole day.' })
    expect(box.querySelector('.gd-hours')).toBeNull()
    expect(box.textContent).toContain('This art reads the whole day.')
  })
})
