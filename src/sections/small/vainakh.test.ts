import { describe, expect, it } from 'vitest'
import { VAINAKH_DAYS } from './vainakh.ts'

describe('the old Chechen and Ingush week', () => {
  it('has the five days Dalgat gives from the older belief, and nothing for Friday and Sunday', () => {
    expect(VAINAKH_DAYS.map((d) => !!d)).toEqual([false, true, true, true, true, false, true])
  })
})
