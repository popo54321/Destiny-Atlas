// @vitest-environment happy-dom
// Birth details asks "Which tradition do you follow most?" only while the arts are combined (J47), folds the
// birth-time choices, and the copy button under the Bazi chart speaks the reader's language.
import { afterEach, describe, expect, it } from 'vitest'
import { box, draw, reset } from '../testing/page.tsx'
import ProfilePage from './ProfilePage.tsx'
import { CopyForClaudeButton } from '../arts/bazi/CopyForClaudeButton.tsx'
import { _resetLensCache } from '../shared/lens/lens.ts'
import { setLang, type Lang } from '../i18n/lang.ts'
import { DEFAULT_FORM } from '../chart/formState.ts'
import { _resetPeopleCache, addPerson, setActive } from './people.ts'

afterEach(() => {
  reset()
  setLang('en')
})
function show(ui: React.ReactNode, lang: Lang = 'en') {
  setLang(lang)
  draw(ui)
}

describe('Which tradition do you follow most?', () => {
  it.each([
    [{ lens: 'all', combine: true, chosen: true }, true],
    [{ lens: 'all', combine: false, chosen: true }, false],
    [{ lens: 'culture:korean', combine: true, chosen: true }, false],
  ])('%j: %s', (lens, asked) => {
    localStorage.setItem('bazi.lens.v1', JSON.stringify(lens))
    _resetLensCache()
    show(<ProfilePage onRead={() => {}} />)
    expect(box.querySelector('.agree-picker') !== null).toBe(asked)
  })
})

describe('the birth time, in Thai', () => {
  it('says the app adjusts it by itself', () => {
    setActive(addPerson({ ...DEFAULT_FORM, name: 'Test', date: '1994-04-15', time: '09:31' }))
    show(<ProfilePage onRead={() => {}} />, 'th')
    expect(box.querySelector('.time-auto')!.textContent).toContain('แอปปรับวันและเวลาเกิดให้เข้ากับแต่ละศาสตร์เอง')
    expect(box.querySelector('.time-auto li')!.textContent).toContain('เวลา 09:31 น. ตามนาฬิกา ตรงกับ 09:12 น. ตามดวงอาทิตย์')
  })
})

describe('the copy button', () => {
  it('is in the reader’s language', () => {
    show(<CopyForClaudeButton chart={null} />, 'th')
    expect(box.textContent).toBe('คัดลอกดวงนี้ไปถาม AI')
  })
})
