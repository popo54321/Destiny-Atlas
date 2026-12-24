// What the style sheets promise to people who can't tell red from green, use the keyboard, or have
// set a larger text (J118). There is no layout in these tests, so the rules themselves are read.
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

/** What a rule says, by its selector, in a sheet. */
const rule = (file: string, selector: string) => {
  const css = readFileSync(`src/${file}`, 'utf8')
  const at = css.indexOf(`${selector} {`)
  expect(at, `${selector} in ${file}`).toBeGreaterThan(-1)
  return css.slice(at, css.indexOf('}', at))
}

describe('the look', () => {
  it('gives what needs care a shape of its own beside the red', () => {
    expect(rule('pages/calendar/month.css', '.mg-dot')).toContain('border-radius: 50%')
    expect(rule('pages/calendar/month.css', '.mg-dot.bad')).toContain('border-radius: 1px')
    expect(rule('pages/calendar/month.css', '.mg-dot.good')).not.toContain('border-radius')
    expect(rule('pages/yearahead/yearahead.css', '.ya-dot.hard')).toContain('border-radius: 1px')
    expect(rule('pages/yearahead/yearahead.css', '.ya-point.good')).toContain('border-radius: 50%')
    expect(rule('pages/yearahead/yearahead.css', '.ya-point.mixed')).toContain('rotate(45deg)')
    expect(rule('pages/yearahead/yearahead.css', '.ya-point.hard')).toContain('border-radius: 1px')
    expect(rule('pages/readings/glance.css', '.flag.care')).toContain('dashed')
    expect(rule('calendar/calendar.css', '.dot.tension')).toContain('border-radius: 1px')
    expect(rule('chart/chart.css', '.period.v-challenging')).toContain('dashed')
    expect(rule('arts/numerology/numerology.css', '.nu-cal .day.feel-test')).toContain('dashed')
    expect(rule('arts/ninestar/ninestar.css', '.ns-cal .day.feel-bad')).toContain('dashed')
    expect(rule('arts/sukuyo/sukuyo.css', '.sk-cal .day.sk-care')).toContain('dashed')
    expect(rule('arts/vedic/vedic.css', '.vd-cal .day.feel-bad')).toContain('dashed')
  })
  it('keeps what Tab reaches clear of the bottom bar', () => {
    expect(rule('app/shell.css', 'html:has(.bottom-bar)')).toContain('scroll-padding-bottom: calc(var(--bar-room)')
  })
  it('follows the text size set in the browser', () => {
    expect(rule('index.css', ':root')).toMatch(/font: 100%\//)
  })
})
