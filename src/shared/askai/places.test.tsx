// @vitest-environment happy-dom
// Where "Ask AI" sits on the pages (ROADMAP J55): each part copies itself, says which day or person it
// is about, and keeps out what should not leave the page.
import { act } from 'react'
import { box, clear, draw } from '../../testing/page.tsx'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { setLang } from '../../i18n/lang.ts'
import { saveEntry } from '../../people/dreamDiary.ts'
import { activePerson, addPerson, getPeople } from '../../people/people.ts'
import { Diary } from '../../pages/dreams/Diary.tsx'
import ChongPage from '../../pages/birth/ChongPage.tsx'
import DaySheet from '../../pages/calendar/DaySheet.tsx'
import NumberChecker from '../numbers/NumberChecker.tsx'
import { longDate } from '../../i18n/dates.ts'

afterEach(() => setLang('en'))
const born = () => addPerson({ ...DEFAULT_FORM, name: 'Tester', date: '1994-04-15', time: '09:31' })
const asks = () => [...box.querySelectorAll<HTMLButtonElement>('.ask-ai-btn')]
/** Opens the button about `title` and gives back what it would copy. */
function copied(title: string): string {
  const b = asks().find((x) => x.getAttribute('aria-label')!.endsWith(title))
  if (!b) throw new Error(`no button for ${title}: ${asks().map((x) => x.getAttribute('aria-label')).join(' | ')}`)
  act(() => b.click())
  return document.querySelector('.ask-ai-text')!.textContent!
}

describe('Ask AI on the pages', () => {
  it('names the day in the Calendar’s panel, with the hours and the reasons still folded', () => {
    born()
    const onClose = vi.fn()
    draw(<DaySheet iso="2027-01-05" culture="thai" cultures={['thai']} fests={[]} onClose={onClose} />)
    const day = longDate('2027-01-05')
    const text = copied(`: ${day}`)
    expect(text).toContain(`# ${day}`)
    expect(text).toContain('In the old calendars')
    expect(text).toMatch(/- (Good|Needs care): /)
    expect(text).not.toContain('Hide the details')
    // Escape closes the panel on top and leaves the day open.
    act(() => void document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })))
    expect(onClose).not.toHaveBeenCalled()
    expect(document.querySelector('.ask-ai-text')).toBeNull()
  })
  it('says which year and animal, and leaves the birth date out for an animal picked by hand', () => {
    born()
    draw(<ChongPage go={() => {}} tabs={[]} />)
    const card = () => asks()[0].closest('[data-ask]')!.querySelector('h3')!.textContent!
    expect(copied(card())).toMatch(/born \d{4}-/)
    act(() => document.querySelector<HTMLButtonElement>('.sheet-done')!.click())
    act(() => box.querySelector<HTMLButtonElement>('.adjust-btn')!.click())
    act(() => document.querySelector<HTMLButtonElement>('.sheet .birth-choices button')!.click())
    act(() => document.querySelector<HTMLButtonElement>('.sheet-done')!.click())
    const text = copied(card())
    expect(text).toContain('Part of: ')
    expect(text).not.toMatch(/born \d{4}-/)
  })
  it('gives the number checked, but never a bank account', () => {
    draw(<NumberChecker kind="phone" value="0814656545" onChange={() => {}} birth={null} />)
    expect(copied('0814656545')).toContain('# Phone')
    clear()
    draw(<NumberChecker kind="bank" value="9876543210" onChange={() => {}} birth={null} />)
    const text = copied(asks()[0].getAttribute('aria-label')!.replace(/^.*?: /, ''))
    expect(text).not.toMatch(/9876543210|9 \+ 8/)
  })
  it('is on a diary dream, but not on one that shows whom to call', () => {
    born()
    const person = activePerson(getPeople()).id
    saveEntry({ person, date: '2026-12-01', text: 'I saw a snake by the river', dreams: ['snake'] })
    saveEntry({ person, date: '2026-12-02', text: 'I want to kill myself', dreams: [] })
    draw(<Diary onBack={() => {}} onDream={() => {}} />)
    expect(asks()).toHaveLength(1)
    const text = copied('2026')
    expect(text).toContain('I saw a snake by the river')
    expect(text).toContain('🐍')
  })
})
