// @vitest-environment happy-dom
import { act, type ReactNode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { setLang } from '../../i18n/lang.ts'
import { AskAi } from './AskAi.tsx'
import { askText } from './askText.ts'
import { sectionText } from './sectionText.ts'

let root: Root | null = null
let box: HTMLDivElement
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})
afterEach(() => {
  act(() => root?.unmount())
  root = null
  box?.remove()
  setLang('en')
  vi.restoreAllMocks()
})
function show(ui: ReactNode) {
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(ui))
}
const html = (s: string) => {
  const d = document.createElement('div')
  d.innerHTML = s
  document.body.append(d)
  const out = sectionText(d)
  d.remove()
  return out
}

describe('two buttons on one page', () => {
  it('don’t look the same: the one for the whole page says so', () => {
    show(
      <div data-ask>
        <section data-ask>
          <AskAi title="Lucky colours" />
        </section>
        <AskAi whole="page" title="Today" />
      </div>,
    )
    const buttons = [...box.querySelectorAll('.ask-ai-btn')]
    expect(buttons.map((b) => b.textContent!.replace(/^\W+/, ''))).toEqual(['Ask AI', 'Ask AI about the whole page'])
    expect(buttons[1].getAttribute('aria-label')).toBe('Ask AI about the whole page: Today')
  })
})

describe('the text of a part of a page', () => {
  it('keeps headings, paragraphs and lists, and leaves out the controls', () => {
    expect(html('<h3>Love <button>Hide</button></h3><p>A <b>good</b> month.</p><ul><li>Call them</li><li>Rest</li></ul><select><option>2026</option></select>')).toBe('### Love\n\nA good month.\n\n- Call them\n- Rest')
  })
  it('includes what is folded away, and leaves out what is not shown', () => {
    expect(html('<details><summary>Why</summary><p>The Moon.</p></details><p style="display:none">for print</p><p hidden>no</p>')).toBe('Why\n\nThe Moon.')
  })
  it('makes a table a table', () => {
    expect(html('<table><tr><th>Day</th><th>Rating</th></tr><tr><td>Mon</td><td><span>Good</span></td></tr></table>')).toBe('| Day | Rating |\n| --- | --- |\n| Mon | Good |')
  })
  it('puts a space between pieces that only their styles keep apart, and reads a drawing by its label', () => {
    expect(html('<p><b>09:00</b><span>Good</span><svg role="img" aria-label="Full Moon"></svg></p>')).toBe('09:00 Good Full Moon')
  })
  it('says what a drawing or a grid shows where the page tells it how', () => {
    expect(html('<div data-ask-as="line"><div>Wood</div><div class="bar"><div></div></div><div>20%</div></div><button data-ask-as="line"><div>2021</div><div>Good</div></button>')).toBe('- Wood · 20%\n- 2021 · Good')
    expect(html('<div data-ask-cols="2"><div style="display:none"></div><div>Day</div><button>You</button><div><div>辛</div><div>Metal</div></div></div>')).toBe('| | Day |\n| You | 辛 · Metal |')
    expect(html('<p>Colours: <span><span class="dot">dark blue</span><span class="dot">green</span></span></p><svg data-ask-say="Sun: Aries"></svg>')).toBe('Colours: dark blue, green\nSun: Aries')
  })
  it('keeps what stands around a list inside a list in its place, and pairs a label with its value', () => {
    expect(html('<ul><li><h5>Bedroom</h5><p>Good.</p><ul><li>Turn the bed</li></ul><p>No drilling.</p></li></ul>')).toBe('- Bedroom Good.\n  - Turn the bed\n  No drilling.')
    expect(html('<dl><dt>Colours</dt><dd>green</dd></dl>')).toBe('- Colours: green')
  })
  it('keeps a button or a hidden part marked as reading, and takes the words given for a grid', () => {
    expect(html('<button data-ask-keep><b>Love</b><i>Good</i></button><div hidden data-ask-keep>Why: the Moon</div>')).toBe('Love Good\nWhy: the Moon')
    expect(html('<div data-ask-say="- 1 Dec, Good\n- 2 Dec, Mixed"><button>1</button><button>2</button></div>')).toBe('- 1 Dec, Good\n- 2 Dec, Mixed')
  })
  it('puts a label and its answer on one line, and leaves out what has nothing under it', () => {
    expect(html('<dl><div><dt>Best hours</dt><dd>09:00</dd></div><div><dt>Leave</dt><dd>Moving</dd></div></dl>')).toBe('- Best hours: 09:00\n- Leave: Moving')
    expect(html('<h3>What next</h3><button>Write it down</button><h3>Sources</h3><p>A book</p><details><summary>Not drawn yet</summary></details>')).toBe('### Sources\n\nA book')
  })
  it('keeps a row of the same things on one line, with commas', () => {
    expect(html('<div style="display:flex"><span class="digit">5</span><span class="digit">6</span></div>')).toBe('5, 6')
  })
})

describe('the copied text', () => {
  const parts = { title: 'Love', body: 'A good month.', people: ['Aom: born 1994-04-15'], lang: 'en' as const, today: '2026-12-22' }
  it('says where it is from, who it is about and what to answer', () => {
    const t = askText({ ...parts, question: '' })
    expect(t).toContain('# Love')
    expect(t).toContain('- Aom: born 1994-04-15')
    expect(t).toContain('Explain this in simple words')
    expect(askText({ ...parts, question: 'Should I move?' })).toMatch(/Should I move\?\n$/)
  })
  it('explains Thai years only when there are some', () => {
    expect(askText({ ...parts, question: '' })).not.toContain('543')
    expect(askText({ ...parts, body: 'ปี 2570', question: '', lang: 'th' })).toContain('ให้ลบ 543')
  })
})

describe('the button', () => {
  it('copies its own part of the page and nothing else', async () => {
    const wrote = vi.fn(() => Promise.resolve())
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: wrote }, configurable: true })
    show(
      <main data-ask-in="Thai astrology">
        <section data-ask>
          <h3>Love</h3>
          <p>A good month.</p>
          <AskAi title="Love" people={[]} />
        </section>
        <section data-ask>
          <h3>Money</h3>
          <p>Save up.</p>
        </section>
      </main>,
    )
    act(() => box.querySelector<HTMLButtonElement>('.ask-ai-btn')!.click())
    const sheet = document.querySelector('.sheet')!
    // Outside the page's own columns, so nothing can cover it.
    expect(box.contains(sheet)).toBe(false)
    await act(async () => [...sheet.querySelectorAll('button')].find((b) => b.textContent === 'Copy')!.click())
    const text = (wrote.mock.calls as unknown as string[][])[0][0]
    expect(text).toContain('A good month.')
    expect(text).toContain('Part of: Thai astrology')
    expect(text.match(/Love/g)).toHaveLength(1)
    expect(text).not.toContain('Save up.')
    expect(text).not.toContain('Ask AI')
    expect(sheet.textContent).toContain('Copied')
  })
  it('names its part for screen readers, in Thai too', () => {
    setLang('th')
    show(<section data-ask><AskAi title="ความรัก" /></section>)
    expect(box.querySelector('button')!.getAttribute('aria-label')).toBe('ถาม AI เรื่อง ความรัก')
  })
})
