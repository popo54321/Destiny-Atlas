// "When to set out" on Today and Home (ROADMAP J66): by day, in the evening, before dawn, on another
// day and on a phone in another country, and never a word that frightens.
import { afterEach, describe, expect, it, vi } from 'vitest'
vi.hoisted(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  ;(globalThis as unknown as { process: { env: Record<string, string | undefined> } }).process.env.TZ = 'Asia/Bangkok'
})
import { renderToString } from 'react-dom/server'
import { inLang } from '../../golden/fixtures.ts'
import { MARK_SIGN, type Mark } from '../../arts/thaiRules.ts'
import SetOut, { SetOutLine } from './SetOut.tsx'
import { SET_OUT_WORDS } from './setOutWords.ts'

const TUESDAY = { year: 2026, month: 12, day: 22 }
const text = (html: string) => html.replace(/<!-- -->/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
/** The card on a phone set to Bangkok, at a Bangkok clock time. */
const card = (time: string, lang: 'en' | 'th' = 'en', date = TUESDAY, timeZone = 'Asia/Bangkok') => {
  const clock = new Date(`${date.year}-12-${date.day}T${time}:00+07:00`)
  return text(inLang(lang, () => renderToString(<SetOut date={date} clock={clock} timeZone={timeZone} waking={false} />)))
}
/** Before and after the fold. */
const parts = (s: string) => s.split(/(?:Tonight|Tomorrow|The daytime|That night), and where this comes from/)
afterEach(() => vi.useRealTimers())

describe('the card', () => {
  it('lists the day by day, with the night folded', () => {
    const [open, fold] = parts(card('09:20'))
    expect(open).toContain('Now: if you can wait, leave after 10:48 Next good time')
    expect(open).toContain('Next good time: 10:48–13:12')
    expect(open).toMatch(/06:00–08:24 Good 08:24–10:48 Wait if you can Now 10:48–13:12 Best 13:12–15:36 Skip if you can 15:36–18:00 Ordinary/)
    expect(open).not.toContain('sleepy')
    expect(fold).toContain('18:00–20:24 Good')
    expect(fold).toContain('sleepy')
    expect(card('09:20', 'th')).toContain('ตอนนี้ ถ้าไม่รีบ ออกหลัง 10:48 น. จะดีกว่า ช่วงดีถัดไป')
    expect(card('11:00')).toContain('Now: the best time to set out (until 13:12)')
  })
  it('turns round at 18:00', () => {
    expect(parts(card('17:59'))[0]).toContain('15:36–18:00 Ordinary')
    const [open, fold] = parts(card('18:01'))
    expect(open).toMatch(/18:00–20:24 Good .* 03:36–06:00 Ordinary/)
    expect(open).toContain('sleepy')
    expect(fold).toMatch(/06:00–08:24 Ordinary/) // Wednesday
  })
  it('says before 06:00 that it is still the night before', () => {
    const s = card('01:00', 'en', { ...TUESDAY, day: 23 })
    expect(s).toContain('Before 06:00 it still counts as Tuesday night')
    expect(parts(s)[0]).toContain('18:00–20:24 Good')
    expect(card('01:00', 'th', { ...TUESDAY, day: 23 })).toContain('ก่อน 06:00 น. ยังนับเป็นคืนวันอังคาร')
  })
  it('never sends anyone out in the small hours', () => {
    // Wednesday night: the best watch is 01:12 to 03:36. The next good time is Thursday's.
    const s = parts(card('23:00', 'en', { ...TUESDAY, day: 23 }))[0]
    expect(s).toMatch(/Next good time: tomorrow 10:48–13:12/)
    expect(s).not.toContain('Now:')
  })
  it('goes by the phone’s own clock, and says so when the page is on another', () => {
    expect(card('09:20')).not.toContain('clock on your phone')
    const s = card('09:20', 'en', TUESDAY, 'Europe/London')
    expect(s).toContain('By the clock on your phone')
    expect(s).toContain('leave after 10:48')
  })
  it('on another day has no "now", and speaks of that day', () => {
    for (const lang of ['en', 'th'] as const) {
      const s = text(inLang(lang, () => renderToString(<SetOut date={TUESDAY} timeZone="Asia/Bangkok" waking={false} />)))
      expect(s).not.toMatch(/Now:|ตอนนี้|\btoday\b|วันนี้|Next good/)
      expect(s).toContain(lang === 'en' ? 'When to set out that day' : 'ออกจากบ้านตอนไหนดีในวันนั้น')
    }
  })
  it('shows where both Thai tables agree, as the app’s own reading', () => {
    const slots = [{ from: 660, to: 750, rating: 'good' as const, label: '' }]
    const s = text(renderToString(<SetOut date={TUESDAY} timeZone="Asia/Bangkok" waking={false} slots={slots} />))
    expect(s).toContain('11:00–12:30: good in both old Thai tables of hours')
    expect(s).toContain('our own reading')
  })
  it('always says to just go, never frightens, and never shows a sign without its word', () => {
    for (const lang of ['en', 'th'] as const)
      for (let h = 0; h < 24; h++) {
        const s = card(`${String(h).padStart(2, '0')}:30`, lang)
        expect(s).toContain(SET_OUT_WORDS[lang].justGo)
        expect(s).not.toMatch(/อัปรา|อัปรีย์|แหกคุก|unlucky|danger|defeat/i)
        for (const m of Object.keys(MARK_SIGN) as Mark[]) expect(s).toContain(`${MARK_SIGN[m] || SET_OUT_WORDS[lang].blank} = ${SET_OUT_WORDS[lang].short[m]}`)
      }
  })
})

describe('Home’s row', () => {
  const row = (time: string) => text(renderToString(<SetOutLine clock={new Date(`2026-12-22T${time}:00+07:00`)} />))
  it('says the same next good time as Today, and only ever when', () => {
    expect(row('09:20')).toContain('10:48–13:12 the next good time')
    expect(row('11:00')).toContain('now, until 13:12')
    expect(row('21:00')).toMatch(/tomorrow 08:24–10:48 the next good time/)
    for (let h = 0; h < 24; h++) expect(row(`${String(h).padStart(2, '0')}:00`)).not.toMatch(/wait|skip|avoid/i)
  })
})
