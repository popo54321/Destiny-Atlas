import { expect, it } from 'vitest'
import { ordinal } from './index.ts'

it('writes the ending each number takes', () => {
  expect([1, 2, 3, 4, 10, 11, 12, 13, 20, 21, 22, 23, 100, 101, 111, 112].map(ordinal)).toEqual(['1st', '2nd', '3rd', '4th', '10th', '11th', '12th', '13th', '20th', '21st', '22nd', '23rd', '100th', '101st', '111th', '112th'])
})
