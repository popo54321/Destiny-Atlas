// @vitest-environment happy-dom
// A couple by their two birth years on Compatibility (ROADMAP J66): for a couple only, without a mark
// or a score, and for two animals picked by hand while there aren't two people yet.
import { afterEach, describe, expect, it } from 'vitest'
import { act } from 'react'
import { box, choose, clear, draw, reset } from '../../testing/page.tsx'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { _resetPeopleCache } from '../../people/people.ts'
import { _resetLensCache } from '../../shared/lens/lens.ts'
import { BIRTH_YEARS_WORDS } from './birthYearsWords.ts'
import MatchPage from './MatchPage.tsx'

afterEach(reset)
const born = (id: string, date: string) => ({ id, form: { ...DEFAULT_FORM, name: id, date, time: '10:00' }, updated: '' })
function show({ people = [born('Ann', '1994-04-15'), born('Bo', '1987-08-02')], lens = 'art:thai', purpose = 'love', lang = 'en' } = {}) {
  choose(lens, lang)
  localStorage.setItem('bazi.match.v1', JSON.stringify({ purpose }))
  if (people.length) localStorage.setItem('bazi.people.v1', JSON.stringify({ people, activeId: people[0].id, meId: people[0].id }))
  _resetLensCache()
  _resetPeopleCache()
  draw(<MatchPage />)
}
const w = BIRTH_YEARS_WORDS

describe('the two birth years', () => {
  it('stand in the Thai card for a couple, with the sentence that nobody should call off a wedding', () => {
    show()
    const part = [...box.querySelectorAll('.mt-art section')].find((s) => s.textContent!.includes(w.en.title))!
    expect(part.textContent).toContain('Dog and Rabbit')
    expect(part.textContent).toContain(w.en.old)
    expect(part.textContent).toContain(w.en.chinese.harmony) // 戌 and 卯 are a Chinese harmony pair
    expect(part.querySelector('.good, .hard, .mt-mark')).toBeNull()
    expect(part.textContent).not.toMatch(/\d/)
  })
  it('are not there for work, friends or family, or when Thai is not read', () => {
    show({ purpose: 'business' })
    expect(box.textContent).not.toContain(w.en.title)
    clear()
    show({ lens: 'art:bazi' })
    expect(box.textContent).not.toContain(w.en.title)
  })
  it('can be picked by hand while there aren’t two people yet', () => {
    show({ people: [], lang: 'th' })
    const card = box.querySelector('.mt-years')!
    expect(card.textContent).toContain('รู้แค่ปีเกิดก็ดูได้')
    const [a, b] = card.querySelectorAll('.birth-choices')
    act(() => a.querySelectorAll('button')[0].click()) // ชวด
    expect(card.textContent).not.toContain('ปีชวดกับ')
    act(() => b.querySelectorAll('button')[6].click()) // มะเมีย
    expect(card.textContent).toContain('ปีชวดกับปีมะเมีย')
    expect(card.textContent).toContain('ตำราว่าคู่นี้รักกันดีมาก')
    expect(card.textContent).toContain(w.th.chinese.clash)
    // Nothing is saved.
    expect(localStorage.getItem('bazi.match.v1')).toBe(JSON.stringify({ purpose: 'love' }))
  })
  it('are not offered by hand when Thai is not chosen', () => {
    show({ people: [], lens: 'art:bazi' })
    expect(box.querySelector('.mt-years')).toBeNull()
  })
})
