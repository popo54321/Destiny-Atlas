// @vitest-environment happy-dom
// "Ask AI one question" (ROADMAP J96): short whatever is chosen, and the same answers as the pages.
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { setLang, type Lang } from '../../i18n/lang.ts'
import { _resetPeopleCache, addPerson, getPeople, setActive } from '../../people/people.ts'
import { personFor, type PersonView } from '../../people/usePerson.ts'
import { _resetLensCache, lensView, type Lens } from '../../shared/lens/lens.ts'
import { AGREE_WORDS } from '../../core/agree/index.ts'
import { subjectReader, SUBJECTS, type SubjectId } from '../../systems/subjects.ts'
import { dayAnswer } from '../today/dayAnswer.ts'
import { ONE_MAX, oneQuestionSteps, oneQuestionText, QUESTION_MAX, TIMES, type TimeId } from './oneQuestion.ts'
import OneQuestion from './OneQuestion.tsx'

const NAME = 'Zebedia Quux'
const NOW = new Date('2026-12-22T03:00:00Z')
const SAVED = { purpose: 'any', place: 'bangkok', waking: false, hidden: [] } as const
let who: PersonView

beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  localStorage.clear()
  _resetPeopleCache()
  setActive(addPerson({ ...DEFAULT_FORM, name: NAME, date: '1997-02-14', time: '09:31', timeUnknown: false }))
  const s = getPeople()
  who = personFor(s, s.people.find((p) => p.form.name === NAME)!, 'en').view!
})

const readers = new Map<Lang, ReturnType<typeof subjectReader>>()
function make(subject: SubjectId, time: TimeId, lens: Lens, combine: boolean, lang: Lang, question = '') {
  const read = readers.get(lang) ?? subjectReader(who.chart, { today: NOW, personId: who.person.id, names: { birth: NAME, current: NAME } }, lang)
  readers.set(lang, read)
  const run = oneQuestionSteps({ who, subject, time, lens: lensView({ lens, combine, chosen: true }), own: null, lang, saved: { ...SAVED, hidden: [] }, read, now: NOW })
  let r = run.next()
  while (!r.done) r = run.next()
  return { facts: r.value, text: oneQuestionText(r.value, { lang, question, people: ['The person asking: born 1997-02-14 (AD), 09:31, Bangkok, female'], today: '2026-12-22' }) }
}

describe('the one-question text', () => {
  it('stays under 3,000 characters for every subject, time and language, and names no one', () => {
    const long = 'x'.repeat(QUESTION_MAX)
    for (const lang of ['en', 'th'] as const) {
      setLang(lang)
      for (const s of SUBJECTS)
        for (const t of TIMES)
          for (const combine of [true, false]) {
            const { text, facts } = make(s, t, 'all', combine, lang, long)
            const at = `${lang} ${s} ${t} ${combine}`
            expect(text.length, at).toBeLessThan(ONE_MAX)
            expect(text, at).toContain(long)
            expect(text, at).not.toMatch(/undefined|NaN|\[object|Zebedia|Quux/)
            expect(facts.answer.length, at).toBeGreaterThan(0)
            // Every art that has something to say gets at least its first line.
            for (const a of facts.arts) expect(text, `${at} ${a.head}`).toContain(`- ${a.head}: ${a.lines[0]}`)
          }
    }
    setLang('en')
  })
  it('asks for a calm answer: no death, illness or paid rites', () => {
    expect(make('love', 'today', 'culture:thai', false, 'en').text).toMatch(/calmly[\s\S]*Don’t predict death or illness[\s\S]*pay for a rite/)
    setLang('th')
    expect(make('love', 'today', 'culture:thai', false, 'th').text).toMatch(/ใจเย็น[\s\S]*อย่าทำนายเรื่องความตายหรือความเจ็บป่วย[\s\S]*จ่ายเงินทำพิธี/)
    setLang('en')
    expect(make('health', 'today', 'all', true, 'en').text).toContain('see a doctor')
  })
  it('gives the Today page’s own answer for the day', () => {
    const lens = lensView({ lens: 'all', combine: true, chosen: true })
    const day = dayAnswer({ iso: '2026-12-22', saved: { ...SAVED, hidden: [] }, who, lens, own: null, lang: 'en' })
    const word = AGREE_WORDS.en.verdict[day.ag!.topics.money!.verdict!]
    expect(make('money', 'today', 'all', true, 'en').facts.answer.at(-1)).toMatch(new RegExp(`^Today: ${word}`))
  })
  it('gives no combined answer when the arts are kept apart', () => {
    const { answer } = make('work', 'today', 'all', false, 'en').facts
    expect(answer.length).toBeGreaterThan(3)
    expect(answer.join()).not.toMatch(/traditions agree|In general/)
    expect(answer.some((l) => l.startsWith('Thai astrology: '))).toBe(true)
  })
  it('reads only the arts chosen', () => {
    const { text } = make('love', 'year', 'culture:thai', false, 'en')
    expect(text).toContain('Thai astrology')
    expect(text).not.toMatch(/Bazi|Korean Saju|Numerology/)
    expect(text).toContain('December 2026 to November 2027')
  })
})

describe('the card', () => {
  let root: Root
  let box: HTMLDivElement
  afterEach(() => {
    act(() => root.unmount())
    box.remove()
    _resetLensCache()
  })
  const show = (view: boolean) => {
    box = document.createElement('div')
    document.body.append(box)
    root = createRoot(box)
    act(() => root.render(<OneQuestion who={{ ...personFor(getPeople(), who.person, 'en'), ...(view ? {} : { view: null }) }} />))
  }
  it('shows the text before it is copied, with the name only when asked for', async () => {
    const wrote = vi.fn<(text: string) => Promise<void>>(() => Promise.resolve())
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: wrote }, configurable: true })
    show(true)
    for (let i = 0; i < 400 && !box.querySelector('pre'); i++) await act(() => new Promise((r) => setTimeout(r, 20)))
    const pre = () => box.querySelector('pre')!.textContent!
    expect(pre()).toContain('The person asking: born 1997-02-14')
    expect(pre()).not.toContain(NAME)
    const [birth, name] = box.querySelectorAll<HTMLInputElement>('input[type=checkbox]')
    act(() => name.click())
    expect(pre()).toContain(`${NAME}: born 1997-02-14`)
    act(() => birth.click())
    expect(pre()).not.toContain('1997-02-14')
    act(() => name.click())
    expect(pre()).not.toContain(NAME)
    await act(async () => [...box.querySelectorAll('button')].find((b) => b.textContent === 'Copy')!.click())
    expect(wrote.mock.calls[0][0]).toBe(pre())
    expect(box.textContent).toContain('Copied')
    // Another text has not been copied yet.
    act(() => name.click())
    expect(box.querySelector('.ask-ai-said')!.textContent).toBe('')
  })
  it('asks for a birth date when there is none', () => {
    show(false)
    expect(box.querySelector('a')!.getAttribute('href')).toBe('#people')
    expect(box.querySelector('pre')).toBeNull()
  })
})
