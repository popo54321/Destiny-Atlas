// The Dream meanings page's search: English, Thai, plurals and the group filter.
import { describe, expect, it } from 'vitest'
import { DREAMS } from '../../sections/dreams/data.ts'
import { searchDreams } from './filters.ts'

const ids = (q: string) => searchDreams(DREAMS, q).found.map((d) => d.id)

describe('dream search', () => {
  it('shows everything with nothing typed', () => {
    expect(ids('')).toHaveLength(DREAMS.length)
  })
  it('finds a dream by its English name, a plural or another word', () => {
    expect(ids('snake')).toContain('snake')
    expect(ids('Snakes')).toContain('snake')
    expect(ids('serpent')).toContain('snake')
    expect(ids('tooth')).toContain('teeth')
  })
  it('finds a dream by its Thai name, inside a longer phrase too', () => {
    expect(ids('งู')).toContain('snake')
    expect(ids('ฟันหัก')).toContain('teeth')
    expect(ids('ฝันเห็นช้างเผือก')).toContain('elephant')
  })
})
