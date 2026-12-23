// The golden files are checked through `fold`, so nothing may get lost in it.
import { expect, it } from 'vitest'
import { fold, unfold } from './fold.ts'

const NOTE = 'Sun hour: good for asking a boss.'
const DAYS = [`  09:00 good | ${NOTE}`, `  10:00 good | ${NOTE}`, `    ${NOTE}`, 'short | short'].join('\n')

it('writes a long text once and gives the same text back', () => {
  const folded = fold(DAYS)
  expect(folded.split(NOTE)).toHaveLength(2)
  expect(unfold(folded)).toBe(DAYS)
})
it('shows a change in one of the places where a text repeats', () => {
  expect(fold(DAYS.replace(/boss\.$/m, 'boss'))).not.toBe(fold(DAYS))
  expect(fold(DAYS.replace('10:00', '11:00'))).not.toBe(fold(DAYS))
})
it('refuses a text that has a mark of its own', () => {
  expect(() => fold(`${NOTE}⟦1234567⟧\n⟦1234567⟧`)).toThrow('cannot be folded')
})
