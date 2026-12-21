// The phone layout for phones that ask for the desktop site (phoneFix.ts and
// the build step in scripts/phoneFixRules.ts).
import { describe, expect, it } from 'vitest'
import postcss from 'postcss'
import { phoneWidth } from './phoneFix.ts'
import { phoneFixRules, phoneFixSelector } from '../../scripts/phoneFixRules.ts'

const phone = { screenWidth: 390, screenHeight: 844, touch: true, landscape: false }

describe('phoneWidth', () => {
  it('finds a phone laid out like a computer screen', () => {
    expect(phoneWidth({ ...phone, layoutWidth: 980 })).toBe(390)
    expect(phoneWidth({ ...phone, layoutWidth: 980, landscape: true })).toBe(844)
  })
  it('leaves a phone, a tablet and a computer alone when all is well', () => {
    expect(phoneWidth({ ...phone, layoutWidth: 390 })).toBeNull()
    expect(phoneWidth({ ...phone, layoutWidth: 844, landscape: true })).toBeNull()
    expect(phoneWidth({ screenWidth: 820, screenHeight: 1180, touch: true, landscape: false, layoutWidth: 980 })).toBeNull()
    expect(phoneWidth({ screenWidth: 390, screenHeight: 844, touch: false, landscape: false, layoutWidth: 1280 })).toBeNull()
  })
})

describe('phoneFixRules', () => {
  it('puts the class in front of each selector', () => {
    expect(phoneFixSelector('.app-header')).toBe('html.phone-fix .app-header')
    expect(phoneFixSelector('html body')).toBe('html.phone-fix body')
    expect(phoneFixSelector(':root')).toBe(':root.phone-fix')
  })
  it('copies phone-width rules after their block, and nothing else', async () => {
    const css = '.a{color:red}@media (max-width: 640px){.a,.b{color:blue}}@media (min-width: 900px){.c{color:green}}@media print{.d{display:none}}'
    const out = (await postcss([phoneFixRules()]).process(css, { from: undefined })).css
    expect(out).toContain('@media (max-width: 640px){.a,.b{color:blue}}html.phone-fix .a,html.phone-fix .b{color:blue}')
    expect(out).not.toContain('html.phone-fix .c')
    expect(out).not.toContain('html.phone-fix .d')
  })
})
