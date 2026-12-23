// The people file is the only way to a new phone (J125): every storage key says whether it goes in.
import { expect, it } from 'vitest'
import { KEYS } from '../core/store/index.ts'
import { IN_FILE } from './fileParts.ts'

it('a new storage key has to say in fileParts.ts whether it belongs in the people file, and why not', () => {
  expect(Object.keys(IN_FILE).sort()).toEqual(Object.keys(KEYS).sort())
  for (const [key, why] of Object.entries(IN_FILE)) expect(why === 'person' || why === 'choice' || why.includes(' '), key).toBe(true)
})
