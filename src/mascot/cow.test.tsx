import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Cow, CowFace } from './Cow.tsx'

describe('the Holy Moo cow', () => {
  it('draws every pose, no two alike', () => {
    const poses = ['greet', 'bracelet', 'wai', 'dream', 'lizard', 'number', 'house', 'compass', 'lantern', 'lotus', 'book', 'stars'] as const
    const drawn = poses.map((pose) => {
      const svg = renderToStaticMarkup(<Cow pose={pose} />)
      expect(svg).toContain(`data-pose="${pose}"`)
      return svg.replace(/data-pose="\w+"/, '')
    })
    expect(new Set(drawn).size).toBe(drawn.length)
  })
  it('is decoration unless it has a title', () => {
    expect(renderToStaticMarkup(<Cow />)).toContain('aria-hidden="true"')
    const named = renderToStaticMarkup(<Cow title="Hello" />)
    expect(named).toContain('role="img"')
    expect(named).toContain('<title>Hello</title>')
  })
  it('keeps the halo on the face alone too', () => {
    expect(renderToStaticMarkup(<CowFace />)).toContain('#e0a82e')
  })
})
