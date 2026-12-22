// @vitest-environment happy-dom
import { afterEach, expect, test } from 'vitest'
import { KEYS, remove } from '../core/store/index.ts'
import { setYears } from './years.ts'
import { yearsFor, yearsIn } from './yearText.ts'

afterEach(() => remove(KEYS.years))

test('พ.ศ. in either language', () => {
  setYears('be')
  expect(yearsIn('ปี 2021 ถึง 2031 และ 1994-04-15', 'th')).toBe('ปี 2564 ถึง 2574 และ 15 เม.ย. 2537')
  expect(yearsIn('2021–2031, from 1994-04-15', 'en')).toBe('2564–2574, from 15 Apr 2537')
  expect(yearsFor([{ text: 'in 2026' }], 'en')).toEqual([{ text: 'in 2569' }])
})

test('a year already turned, or marked ค.ศ. or AD, is left alone', () => {
  setYears('be')
  for (const s of ['ปี 2569', 'ปี ค.ศ. 1994', '2026°', '100.2026', '12 of 2026%']) expect(yearsIn(s, 'th')).toBe(s)
  expect(yearsIn('AD 1994', 'en')).toBe('AD 1994')
})

test('ค.ศ. in either language', () => {
  setYears('ad')
  expect(yearsIn('ปี 2021 และ 1994-04-15', 'th')).toBe('ปี 2021 และ 15 เม.ย. 1994')
  expect(yearsIn('สร้างเมื่อ พ.ศ. 2382–2385 ต่อเติม พ.ศ. 2499', 'th')).toBe('สร้างเมื่อ ค.ศ. 1839–1842 ต่อเติม ค.ศ. 1956')
  expect(yearsIn('in 2026', 'en')).toBe('in 2026')
})
