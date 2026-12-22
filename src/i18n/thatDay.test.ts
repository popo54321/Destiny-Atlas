import { describe, expect, it } from 'vitest'
import { thatDay } from './thatDay.ts'

describe('thatDay', () => {
  it('says a note about another day without calling it today, in both languages', () => {
    expect(thatDay('Today brings money. Skip it today: Saturn is today’s unlucky planet.')).toBe('This day brings money. Skip it that day: Saturn is the day’s unlucky planet.')
    expect(thatDay({ en: 'Wear today', th: 'ควรใส่วันนี้' })).toEqual({ en: 'Wear that day', th: 'ควรใส่วันนั้น' })
  })
  it('reaches into lists and leaves everything else as it is', () => {
    const f = () => 1
    expect(thatDay({ reasons: ['วันนี้ดี'], score: 3, slots: undefined, f })).toEqual({ reasons: ['วันนั้นดี'], score: 3, slots: undefined, f })
  })
})
