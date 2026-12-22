import { describe, expect, it } from 'vitest'
import type { ArtId } from '../arts/ids.ts'
import { repeats } from './repeats.ts'
import type { YaMonth } from './types.ts'

const month = (label: string, texts: Partial<Record<ArtId, string>>) =>
  ({ label, arts: Object.entries(texts).map(([art, text]) => ({ art, text, title: 't', term: '', tone: 'good' })) }) as unknown as YaMonth

describe('Year ahead: a text that runs for months is said once', () => {
  it('marks the first month with how long it lasts, and the next ones with where it was said', () => {
    const ms = [month('Jan', { vedic: 'a', bazi: 'x' }), month('Feb', { vedic: 'a', bazi: 'y' }), month('Mar', { vedic: 'a', bazi: 'x' }), month('Apr', { vedic: 'b' })]
    const r = repeats(ms)
    expect(r[0]).toEqual({ vedic: { until: ms[2] } })
    expect(r[1]).toEqual({ vedic: { since: ms[0] } })
    expect(r[2]).toEqual({ vedic: { since: ms[0] } })
    expect(r[3]).toEqual({})
  })

  it('says it again when a month without it stands between, and skips empty texts', () => {
    const r = repeats([month('Jan', { vedic: 'a', numerology: '' }), month('Feb', { numerology: '' }), month('Mar', { vedic: 'a', numerology: '' })])
    expect(r).toEqual([{}, {}, {}])
  })
})
