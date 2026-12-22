import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { TABS } from '../../app/tabs.tsx'
import { SECTIONS } from '../../sections/registry.ts'
import { SectionPicture } from './pictures.tsx'

// Po, 22 December 2026: "no icon are duplicate and unique".
describe('pictures and icons', () => {
  it('gives every section on the home page a picture of its own', () => {
    const drawn = SECTIONS.map((s) => renderToStaticMarkup(<SectionPicture id={s.id} />))
    for (const svg of drawn) expect(svg).not.toContain('moo-face')
    expect(new Set(drawn).size).toBe(SECTIONS.length)
  })
  it('gives every page an icon of its own', () => {
    const icons = TABS.map((t) => t.icon)
    expect(icons.filter((icon, i) => icons.indexOf(icon) !== i)).toEqual([])
  })
})
