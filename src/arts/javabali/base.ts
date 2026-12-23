// Java and Bali's light part for the registry: its culture, the names each page gives it and its look. No art
// code, so arts/base.ts can read it.
import type { ArtBase } from '../base.types.ts'

export const javabaliBase: ArtBase = {
  id: 'javabali',
  culture: 'javabali',
  tradition: 'javabali',
  names: {
    short: { en: 'Java and Bali', th: 'ชวาและบาหลี' },
    native: 'weton · dewasa',
    method: 'opening days from a Javanese village count',
    seal: '35',
    calendar: { name: { en: 'Java and Bali calendar', th: 'ปฏิทินชวาและบาหลี' }, native: 'pasaran' },
    exportLabel: ['Java and Bali day counts', 'weton · dewasa'],
    exportTh: 'ปฏิทินนับวันของชวาและบาหลี',
  },
  // The cow is honoured in Balinese Hindu life and a bull-shaped coffin carries the dead there, so a cartoon cow
  // stays off this art's own pictures (docs/world-2026/arts/javabali/culture.md 9).
  mascot: false,
  theme: {
    accent: '#545c14',
    accent2: '#a8562a',
    accent3: '#2b6b78',
    paper: '#f3f5e4',
    card: '#fcfdf4',
    border: '#d3d8b4',
    heading: '#3b4110',
    font: "'Iowan Old Style', Georgia, 'Noto Serif', 'Noto Serif Thai', serif",
    look: 'Young-rice green with clay and sea blue on pale leaf paper. Square boxes with thin lines, like a page of market days.',
  },
}
