// @vitest-environment happy-dom
import { afterEach, expect, test } from 'vitest'
import { KEYS, remove } from '../core/store/index.ts'
import { setYears } from './years.ts'
import { writtenYears, yearsFor, yearsIn } from './yearText.ts'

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

test('years typed into a text: Thai follows ค.ศ., English shows one of its two counts', () => {
  setYears('ad')
  expect(writtenYears('ข่าวปี 2566 และราคาเดือนธันวาคม 2569', 'th')).toBe('ข่าวปี 2023 และราคาเดือนธันวาคม 2026')
  expect(writtenYears('ยุค 8 คือ พ.ศ. 2547 ถึง 2566 ยุค 9 ถึงต้นปี 2587', 'th')).toBe('ยุค 8 คือ ค.ศ. 2004 ถึง 2023 ยุค 9 ถึงต้นปี 2044')
  expect(writtenYears('ปี 2570 (ค.ศ. 2027) คือ 2 + 0 + 2 + 7', 'th')).toBe('ปี 2027 คือ 2 + 0 + 2 + 7')
  expect(writtenYears('21 ธ.ค. 2555', 'th')).toBe('21 ธ.ค. 2012')
  for (const s of ['พจนานุกรม ฉบับราชบัณฑิตยสถาน พ.ศ. 2554', 'ค.ศ. 1901', '2,500 รูปี', 'โทร 2566']) expect(writtenYears(s, 'th')).toBe(s)
  const en = 'from 2539 to 2551 BE (1996 to 2008), moved in 1942 (2485 BE)'
  expect(writtenYears(en, 'en')).toBe('from 1996 to 2008, moved in 1942')
  setYears('be')
  expect(writtenYears(en, 'en')).toBe('from 2539 to 2551 BE, moved in 2485 BE')
  expect(writtenYears('พ.ศ. 2499 และ ค.ศ. 1849 ถึง 1906', 'th')).toBe('พ.ศ. 2499 และ ค.ศ. 1849 ถึง 1906')
})

test('a month standing alone', () => {
  setYears('be')
  expect(yearsIn('from 2027-06 to 2034-07', 'en')).toBe('from June 2570 to July 2577')
})
