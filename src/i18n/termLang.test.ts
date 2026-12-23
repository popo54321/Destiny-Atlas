import { describe, expect, it } from 'vitest'
import { termLang } from './termLang.ts'

describe('the language of a term', () => {
  it('comes from its letters', () => {
    const terms = { 八字: 'zh', '사주팔자 · 四柱八字': 'ko', 九星気学: 'ja', 'わ 干支': 'ja', पञ्चाङ्ग: 'sa', မဟာဘုတ်: 'my', 'འབྱུང་རྩིས': 'bo', ฤกษ์: 'th' }
    for (const [term, lang] of Object.entries(terms)) expect(termLang(term, 'en'), term).toBe(lang)
    expect(termLang('本命星', 'en', 'ja')).toBe('ja')
    expect(termLang(['일간 ', '甲'], 'en')).toBe('ko')
  })
  it('is left alone in the page’s own language, or with more than one', () => {
    expect(termLang('ฤกษ์', 'th')).toBeUndefined()
    for (const term of ['八字 · Four Pillars', 'भा · ไทย', '☉ · 1–9', 'weton', '', null]) expect(termLang(term, 'en')).toBeUndefined()
  })
})
