import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Cow, CowBracelet, CowDream, CowFace, CowGreeting, CowLizard, CowWai } from './Cow.tsx'

describe('the Holy Moo cow', () => {
  it('draws every pose, with its own extras', () => {
    const greet = renderToStaticMarkup(<CowGreeting />)
    for (const [El, pose] of [[CowGreeting, 'greet'], [CowBracelet, 'bracelet'], [CowWai, 'wai'], [CowDream, 'dream'], [CowLizard, 'lizard']] as const) {
      const svg = renderToStaticMarkup(<El />)
      expect(svg).toContain(`data-pose="${pose}"`)
      if (pose !== 'greet') expect(svg).not.toBe(greet)
    }
  })
  it('draws no two poses alike', () => {
    const drawn = (['greet', 'bracelet', 'wai', 'dream', 'lizard', 'number', 'house', 'compass', 'lantern', 'lotus', 'book', 'stars'] as const).map((pose) => renderToStaticMarkup(<Cow pose={pose} />).replace(/data-pose="\w+"/, ''))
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
