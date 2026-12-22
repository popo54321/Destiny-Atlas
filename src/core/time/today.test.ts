// One rule for "today" (ROADMAP J74): the date on the reader's own phone, whatever the time zone,
// and one place where it is worked out.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nowIn, todayAt, todayIso, todayYmd } from './index.ts'

const env = (globalThis as unknown as { process: { env: Record<string, string | undefined> } }).process.env
const before = env.TZ
const phoneIn = (tz: string | undefined) => {
  if (tz === undefined) delete env.TZ
  else env.TZ = tz
}
afterEach(() => {
  phoneIn(before)
  vi.useRealTimers()
})

const ZONES = ['Asia/Bangkok', 'Europe/London', 'America/New_York', 'America/Los_Angeles', 'Asia/Tokyo', 'Australia/Sydney', 'Pacific/Kiritimati', 'Pacific/Pago_Pago', 'UTC']

describe('today', () => {
  it.each(ZONES)('is the phone’s own date at every hour in %s', (tz) => {
    phoneIn(tz)
    for (let h = 0; h < 48; h++) {
      const at = new Date(Date.UTC(2026, 11, 31, h, 30))
      expect(todayIso(at)).toBe(nowIn(tz, at).iso)
      expect(todayAt('Asia/Bangkok', at).iso).toBe(todayIso(at))
    }
  })

  it('is the same day in London and in Bangkok’s hours, though Bangkok is already on the next', () => {
    phoneIn('Europe/London')
    const at = new Date('2026-12-22T17:30:00Z')
    expect(todayYmd(at)).toEqual({ year: 2026, month: 12, day: 22 })
    // Bangkok reads 00:30 on the 23rd, so none of its hours on the 22nd is "now".
    expect(todayAt('Asia/Bangkok', at)).toEqual({ date: { year: 2026, month: 12, day: 22 }, iso: '2026-12-22', weekday: 2, minute: null, placeIso: '2026-12-23' })
    expect(todayAt('Asia/Bangkok', new Date('2026-12-22T09:00:00Z')).minute).toBe(16 * 60)
  })

  it('changes nothing in Thailand', () => {
    phoneIn('Asia/Bangkok')
    for (let h = 0; h < 48; h++) {
      const at = new Date(Date.UTC(2026, 11, 31, h, 30))
      const { date, iso, weekday, minute } = todayAt('Asia/Bangkok', at)
      expect({ date, iso, weekday, minute }).toEqual(nowIn('Asia/Bangkok', at))
    }
  })

  // The faults this replaced: "today" from world time plus seven hours, from world time alone, or from the birth place.
  it('is worked out nowhere else', () => {
    const own = /Date\.now\(\) ?\+|new Date\(\)\.toISOString\(\)\.slice\(0, 10\)|(now|today|asOf)\.toISOString\(\)\.slice\(0, 10\)|dateAtOffset\((Date\.now\(\)|now\b|today\b)/
    const root = join(import.meta.dirname, '../..')
    const files = readdirSync(root, { recursive: true, encoding: 'utf8' }).filter((f) => /\.tsx?$/.test(f) && !/\.test\./.test(f))
    expect(files.length).toBeGreaterThan(300)
    expect(files.filter((f) => own.test(readFileSync(join(root, f), 'utf8')))).toEqual([])
  })
})
