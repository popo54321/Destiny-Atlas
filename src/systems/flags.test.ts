// The green and red flags and the bars of Life at a glance (Po, 24 December 2026), over many births.
import { describe, expect, it } from 'vitest'
import '../arts/everyArt.ts'
import { ORDER } from '../arts/base.ts'
import type { ArtId } from '../arts/ids.ts'
import { computeChart, type ChartResult } from '../chart/engine/chart.ts'
import { whole } from '../core/steps.ts'
import { flagsInSteps, flagsOf } from './flags.ts'
import { artsWithBars, GLANCE, glanceInSteps, rowsOfArt, rowsTogether } from './glance.ts'
import { combineSubject, subjectHead, subjectReader } from './subjects.ts'

const birth = (i: number, time = true): ChartResult =>
  computeChart({ date: { year: 1960 + ((i * 7) % 50), month: 1 + ((i * 5) % 12), day: 1 + ((i * 11) % 28) }, time: time ? { hour: (i * 5) % 24, minute: 31 } : null, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender: 'female', useTrueSolarTime: false, ziHourRule: 'next-day' })
const ALL = ORDER.culture as readonly ArtId[]
const BIRTHS = Array.from({ length: 60 }, (_, i) => birth(i))
const opts = { today: new Date('2026-12-24T05:00:00Z') }

describe('green and red flags', () => {
  it('gives short lines in both languages, with no full stop, no gap and no word of the other', () => {
    for (const lang of ['en', 'th'] as const)
      for (const c of BIRTHS)
        for (const a of whole(flagsInSteps(c, ALL, opts, lang)))
          for (const l of [...a.good, ...a.care]) {
            const at = `${lang} ${a.art}: ${l.text}`
            expect(l.text.length, at).toBeGreaterThan(5)
            expect(l.text.length, at).toBeLessThan(115)
            expect(l.text, at).not.toMatch(/undefined|[.;]$/)
            if (lang === 'th') expect(l.text, at).not.toMatch(/[A-Za-z]/)
            else expect(l.text, at).toMatch(/^[A-Z]/)
          }
  })
  it('has three of each for the arts together, and never says one twice', () => {
    for (const c of BIRTHS) {
      const f = flagsOf(whole(flagsInSteps(c, ALL, opts, 'en')))
      expect(f.good.length).toBeGreaterThanOrEqual(3)
      expect(f.care.length).toBeGreaterThanOrEqual(3)
      for (const side of [f.good, f.care]) {
        expect(new Set(side.map((l) => l.text)).size).toBe(side.length)
        // Bazi and Saju read the same day from the same table.
        expect(side.filter((l) => l.same === 'stem')).toHaveLength(1)
        // Each art once before any art twice.
        expect(new Set(side.slice(0, 3).map((l) => l.art)).size).toBe(3)
      }
    }
  })
  it('leaves out Zi Wei without a birth time, and the arts that describe no one', () => {
    const said = whole(flagsInSteps(birth(4, false), ALL, opts, 'en')).map((a) => a.art)
    expect(said).not.toContain('ziwei')
    expect(said).not.toContain('flyingstars')
    expect(said).toContain('western')
  })
})

describe('life at a glance', () => {
  it('shows the marks the readings by subject give, and nothing for an art without one', () => {
    for (const c of BIRTHS.slice(0, 12)) {
      const m = whole(glanceInSteps(c, ALL, opts, 'en'))
      const read = subjectReader(c, opts, 'en')
      for (const s of GLANCE) {
        const { arts } = read(s, ALL)
        for (const a of ALL) expect(rowsOfArt(m, a).find((r) => r.subject === s)?.mark ?? null).toBe(arts.find((x) => x.art === a)?.ease ?? null)
        expect(rowsTogether(m, null).find((r) => r.subject === s)?.mark ?? null).toBe(subjectHead(combineSubject(arts)))
      }
      const bars = artsWithBars(m, ALL)
      expect(bars).toContain('thai')
      // Love is all Western marks, and numerology and Nine Star Ki mark nothing.
      for (const a of ['western', 'numerology', 'ninestar', 'flyingstars'] as const) expect(bars).not.toContain(a)
    }
  })
})
