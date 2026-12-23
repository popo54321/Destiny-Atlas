import { expect, it, vi } from 'vitest'
import type { ArtId } from '../../arts/ids.ts'
import { findDays, type DayResult } from '../../calendar/gooddays/finder.ts'
import { PURPOSES } from '../../calendar/purposes.ts'

const saved = vi.hoisted(() => ({ text: '' }))
vi.mock('../../calendar/ics.ts', async (real) => ({ ...(await real<object>()), downloadIcs: (_: string, text: string) => void (saved.text = text) }))
const { saveDays } = await import('./calendarFile.ts')

const place = { name: 'Bangkok', latitude: 13.75, longitude: 100.5, timeZone: 'Asia/Bangkok' }
const arts: ArtId[] = ['bazi', 'thai', 'vedic']
const WORD: Record<DayResult['grade'], string> = { Excellent: 'very good day', Good: 'good day', Fair: 'mixed day', Avoid: 'a day that needs care' }

it('gives each day the grade the screen shows, with the tradition the person follows', () => {
  const purpose = PURPOSES[0]
  const read = (own: 'thaiIndian' | null) => findDays(arts, { purpose, from: { year: 2027, month: 1, day: 1 }, days: 30, person: null, place, daytimeOnly: true, own })
  const plain = read(null)
  // Only days the tradition changes can tell the two apart.
  const changed = read('thaiIndian').filter((d, i) => d.grade !== plain[i].grade)
  expect(changed.length).toBeGreaterThan(0)
  saveDays(changed, null, undefined, { purpose, arts, place, daytime: true, lang: 'en', shape: 'day', key: 'all', own: 'thaiIndian' })
  const titles = saved.text.split('\r\n').filter((l) => l.startsWith('SUMMARY:'))
  expect(titles).toEqual(changed.map((d) => `SUMMARY:${purpose.en}: ${WORD[d.grade]}`))
})
