// @vitest-environment happy-dom
import { afterEach, expect, test } from 'vitest'
import { KEYS, remove } from '../core/store/index.ts'
import { longDate, monthYear, shortDate } from './dates.ts'
import { setLang } from './lang.ts'
import { eraYear, getYears, setYears, typedYear, yearIn } from './years.ts'

afterEach(() => {
  remove(KEYS.years)
  setLang('en')
})

test('until someone chooses, Thai counts in พ.ศ. and English in AD', () => {
  setLang('th')
  expect([getYears(), yearIn(2026), eraYear(2026)]).toEqual(['be', 2569, 'พ.ศ. 2569'])
  setLang('en')
  expect([getYears(), yearIn(2026), eraYear(2026)]).toEqual(['ad', 2026, 'AD 2026'])
})

test('a choice holds in both languages', () => {
  setYears('ad')
  setLang('th')
  expect([shortDate('2026-12-22'), longDate('2026-12-22'), monthYear(2026, 12), eraYear(2026)]).toEqual(['22 ธ.ค. 2026', 'วันอังคารที่ 22 ธันวาคม 2026', 'ธันวาคม 2026', 'ค.ศ. 2026'])
  setYears('be')
  setLang('en')
  expect([shortDate('2026-12-22'), longDate('2026-12-22'), monthYear(2026, 12), eraYear(2026)]).toEqual(['22 Dec 2569', 'Tuesday 22 December 2569', 'December 2569', 'BE 2569'])
})

test('years before AD 1 are BC', () => {
  expect(eraYear(-3113, 'en', 'ad')).toBe('3114 BC')
  expect(eraYear(0, 'en', 'ad')).toBe('1 BC')
  expect(eraYear(1, 'en', 'ad')).toBe('AD 1')
})

test('a typed year is understood in either count', () => {
  expect(['2537', '1994', '2343', '2200', '253', ''].map(typedYear)).toEqual([1994, 1994, 1800, 2200, null, null])
})
