// @vitest-environment happy-dom
// Writes the visible text of every page to /tmp/w/clar/<en|th>/<page>.txt, for reading as a newcomer (J46).
// Not a test of anything: delete this file before the branch is merged.
// ARTS=thai,bazi TABSET=read,calendar NOBODY=1 npx vitest run src/zz-dump.test.tsx
/// <reference types="node" />
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { it, beforeAll, vi } from 'vitest'
import { mkdirSync, writeFileSync } from 'node:fs'
import App from './App.tsx'
import { setLens, type Lens } from './shared/lens/lens.ts'
import { TABS } from './app/tabs.tsx'
const form = (name: string, date: string, time: string, unknown = false) => ({ name, date, time, timeUnknown: unknown, place: { name: 'Bangkok', country: 'Thailand', latitude: 13.75, longitude: 100.5, timeZone: 'Asia/Bangkok' }, gender: 'female' })
const PEOPLE = { people: [{ id: 'a', updated: '2026-12-01T00:00:00.000Z', form: form('Mali', '1995-06-12', '08:20') }, { id: 'b', updated: '2026-12-01T00:00:00.000Z', form: form('Ton', '1992-02-03', '21:10') }], activeId: 'a', meId: 'a' }
const BLOCK = /^(P|DIV|LI|H\d|TR|SECTION|SUMMARY|BUTTON|LABEL|TD|TH|DT|DD|UL|OL|ARTICLE|HEADER|NAV|FIELDSET|LEGEND|FIGURE|TABLE|DETAILS|SELECT|OPTION|A)$/
function text(el: Element, out: string[], pre = ''): void {
  let line = ''
  const flush = () => { if (line.trim()) out.push(pre + line.trim().replace(/\s+/g, ' ')); line = '' }
  for (const n of el.childNodes) {
    if (n.nodeType === 3) line += n.textContent
    else if (n.nodeType === 1) {
      const e = n as HTMLElement
      if (e.hidden || e.tagName === 'SCRIPT' || e.tagName === 'STYLE' || e.tagName === 'svg') continue
      if (e.tagName === 'INPUT') { line += ` [box ${e.getAttribute('aria-label') ?? e.getAttribute('placeholder') ?? ''}]`; continue }
      if (BLOCK.test(e.tagName)) {
        flush()
        const p = pre + (e.tagName === 'BUTTON' ? '[button] ' : e.tagName === 'SUMMARY' ? '[tap to open] ' : /^H\d/.test(e.tagName) ? '# ' : e.tagName === 'OPTION' ? '(option) ' : e.tagName === 'DETAILS' ? '  ' : '')
        if (e.tagName === 'OPTION' || e.tagName === 'BUTTON' || e.tagName === 'SUMMARY' || /^H\d/.test(e.tagName) || !e.querySelector('*')) { const t = e.textContent?.trim().replace(/\s+/g, ' '); if (t) out.push(p + t) } else text(e, out, p)
      } else line += e.querySelector('p,div,li,button,h2,h3,h4,details') ? (flush(), text(e, out, pre), '') : e.textContent
    }
  }
  flush()
}
beforeAll(() => {
  ;(globalThis as any).IS_REACT_ACT_ENVIRONMENT = true
  window.scrollTo = () => {}
  vi.useFakeTimers({ toFake: ['Date'] }); vi.setSystemTime(new Date('2026-12-22T03:00:00Z'))
})
const which = process.env.TABSET?.split(',') ?? TABS.map((t) => t.id)
const ARTS = process.env.ARTS?.split(',') ?? ['']
for (const lang of ['en', 'th'] as const) for (const art of ARTS) for (const id of which) it(`${lang} ${art} ${id}`, async () => {
  localStorage.clear(); localStorage.setItem('bazi.lang.v1', lang)
  if (!process.env.NOBODY) localStorage.setItem('bazi.people.v1', JSON.stringify(PEOPLE))
  setLens((art ? `art:${art}` : 'all') as Lens)
  history.replaceState(null, '', '#' + id)
  const box = document.createElement('div'); document.body.append(box)
  const root: Root = createRoot(box)
  await act(async () => { root.render(<App />) })
  let last = -1
  for (let i = 0; i < 60; i++) { await act(async () => { await new Promise((r) => setTimeout(r, 40)) }); const l = box.innerHTML.length; if (l === last && i > 10 && !/Loading…|กำลังโหลด/.test(box.textContent ?? '')) break; last = l }
  if (id === 'calendar') await act(async () => { const c = [...box.querySelectorAll<HTMLElement>('.month-grid button, .mg-grid button, .grid button.day, button.mg-day')][23]; c?.click(); await new Promise((r) => setTimeout(r, 400)) })
  await act(async () => { for (const d of box.querySelectorAll('details')) d.open = true; await new Promise((r) => setTimeout(r, 150)) })
  const out: string[] = []; text(box.querySelector('main') ?? box, out); for (const p of document.querySelectorAll('[role=dialog]')) if (!box.querySelector('main')?.contains(p)) { out.push('--- sheet ---'); text(p, out) }
  const dir = `/tmp/w/clar/${process.env.NOBODY ? 'nobody-' : ''}${lang}`; mkdirSync(dir, { recursive: true }); writeFileSync(`${dir}/${art ? art + '-' : ''}${id}.txt`, out.join('\n'))
  act(() => root.unmount()); box.remove()
}, 60000)
