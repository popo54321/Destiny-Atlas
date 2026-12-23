import { expect, it } from 'vitest'
import { andList, cap, lowerFirst } from './index.ts'

it('turns the first letter only, and leaves Thai and an empty text alone', () => {
  expect(cap('the North')).toBe('The North')
  expect(lowerFirst('The North')).toBe('the North')
  expect([cap(''), lowerFirst(''), cap('ทิศเหนือ')]).toEqual(['', '', 'ทิศเหนือ'])
})

it('joins a list with "and", or with another word', () => {
  expect([andList([]), andList(['a']), andList(['a', 'b', 'c'])]).toEqual(['', 'a', 'a, b and c'])
  expect(andList(['a', 'b'], 'or')).toBe('a or b')
})
