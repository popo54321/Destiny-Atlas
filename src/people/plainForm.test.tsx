// Po's rule (ROADMAP 8e): no label, option or help line on Birth details is a
// bare term. Each one leads with everyday words; the arts' own terms (子時,
// 야자시, ทักษา, true solar time, longitude, IANA) may only sit in small grey
// notes, or in brackets after the plain words of a select option.
import { describe, expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import ProfilePage from './ProfilePage.tsx'
import ChartForm from '../chart/ChartForm.tsx'
import { DEFAULT_FORM } from '../chart/formState.ts'
import { birthCount } from './personChart.ts'
import { PEOPLE, inLang, savePeople } from '../golden/fixtures.ts'
import type { Lang } from '../i18n/lang.ts'

const SCRIPT = /[\p{Script=Han}\p{Script=Hangul}]/u
const TERMS = ['true solar time', 'เวลาสุริยะจริง', 'longitude', 'latitude', 'ลองจิจูด', 'ละติจูด', 'IANA', 'ทักษา', 'Bazi', 'pillar', 'Rat hour', 'ยามชวด', 'kua', 'กว้า']
/** Tags whose text is a form label, option or help line. */
const FORM_TAGS = /^(label|legend|option|summary|b|p|div|span)$/
/** Classes that mark a small grey note, where the arts' terms may sit. */
const NOTE = /\b(muted|form-term|cn)\b/

interface Bit {
  tag: string
  text: string
}

/** The text a reader sees outside the small grey notes, with the tag it sits in. */
function mainText(html: string): Bit[] {
  const out: Bit[] = []
  const stack: { tag: string; note: boolean }[] = []
  const re = /<(\/?)([a-zA-Z0-9]+)([^>]*?)(\/?)>|([^<]+)/g
  for (let m = re.exec(html); m; m = re.exec(html)) {
    const [, close, tag, attrs, self, text] = m
    if (text !== undefined) {
      const clean = text.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim()
      if (clean && !stack.some((s) => s.note)) out.push({ tag: stack.at(-1)?.tag ?? '', text: clean })
      continue
    }
    if (close) stack.pop()
    else if (!self && !['input', 'br', 'img', 'hr'].includes(tag.toLowerCase())) stack.push({ tag: tag.toLowerCase(), note: NOTE.test(/class="([^"]*)"/.exec(attrs)?.[1] ?? '') })
  }
  return out
}

/** Text that leads with a term: the arts' script or one of the listed terms. Options may name a rule in brackets at the end. */
function isBare({ tag, text }: Bit): boolean {
  if (!FORM_TAGS.test(tag)) return false
  if (tag === 'option' && text.startsWith('(')) return true
  const lead = tag === 'option' ? text.replace(/\s*\([^)]*\)\s*$/, '') : text
  return SCRIPT.test(lead) || TERMS.some((w) => lead.toLowerCase().includes(w.toLowerCase()))
}

/** The help paragraphs under "What is this?" may name a term after explaining it; only their summary line is checked. */
function formBits(html: string): Bit[] {
  const noDetails = html.replace(/<details[^>]*>\s*(<summary>[\s\S]*?<\/summary>)[\s\S]*?<\/details>/g, '$1')
  return mainText(noDetails)
}

function bare(lang: Lang, render: () => string): Bit[] {
  const html = inLang(lang, render)
  expect(html).not.toMatch(/undefined|NaN|\[object Object\]/)
  return formBits(html).filter(isBare)
}

describe('Birth details in plain words', () => {
  it('catches the old bare labels', () => {
    expect(isBare({ tag: 'b', text: 'Korean Saju 사주' })).toBe(true)
    expect(isBare({ tag: 'label', text: 'Longitude' })).toBe(true)
    expect(isBare({ tag: 'option', text: '(야자시) the same day' })).toBe(true)
    expect(isBare({ tag: 'option', text: 'the same day (야자시, usual in Korea)' })).toBe(false)
    expect(isBare({ tag: 'div', text: 'Both fall in the 巳 Snake hour (09:00 to 11:00)' })).toBe(true)
  })

  for (const [label, person] of [
    ['Test', PEOPLE[0]],
    ['London 1987', PEOPLE[1]],
    ['Tokyo 2000, no birth time', PEOPLE[2]],
  ] as const) {
    it(`no label or option is a bare term for ${label}, in Thai and English`, () => {
      savePeople([person])
      const page = () => renderToString(<ProfilePage onRead={() => {}} />)
      expect(bare('th', page)).toEqual([])
      expect(bare('en', page)).toEqual([])
    })
  }

  it('keeps the place typed by hand in plain words, for a late-night birth', () => {
    const form = { ...DEFAULT_FORM, date: '1990-06-01', time: '23:50', place: null, manualZone: 'Asia/Seoul', manualLongitude: '127', manualLatitude: '37.5' }
    for (const lang of ['th', 'en'] as const) expect(bare(lang, () => renderToString(<ChartForm value={form} onChange={() => {}} count={birthCount(form, lang)} />))).toEqual([])
  })

  it('has nothing to choose about how the birth time is counted, and says it adjusts itself', () => {
    const html = inLang('en', () => renderToString(<ChartForm value={DEFAULT_FORM} onChange={() => {}} count={birthCount(DEFAULT_FORM, 'en')} />)).replace(/<!-- -->/g, '')
    expect(html).toContain('The app adjusts this date and time to suit each art by itself')
    expect(html.match(/<select/g) ?? []).toHaveLength(2) // the day and month of the birth date
    expect(html.match(/type="checkbox"/g)).toHaveLength(1) // only "I don't know the birth time"
    for (const art of ['Chinese astrology and Zi Wei', 'Korean Saju', 'Thai astrology', 'Western and Indian astrology and Nine Star Ki', 'Feng shui, numerology and Sukuyō']) expect(html).toContain(art)
  })
})
