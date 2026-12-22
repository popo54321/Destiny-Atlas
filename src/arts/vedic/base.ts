// Indian (Vedic) astrology's light part for the registry: its culture, the names each page gives it
// and its look. No art code, so arts/base.ts can read it without pulling in the art.
import type { ArtBase } from '../base.types.ts'

export const vedicBase: ArtBase = {
  id: 'vedic',
  culture: 'indian',
  tradition: 'thaiIndian',
  names: {
    short: { en: 'Indian', th: 'อินเดีย' },
    native: 'मुहूर्त',
    method: 'muhurta from the panchang',
    seal: 'ज्यो',
    calendar: { name: { en: 'Indian', th: 'อินเดีย' }, native: 'पञ्चाङ्ग' },
    exportLabel: ['Indian', 'ज्योतिष'],
    exportTh: 'ดวงอินเดีย',
  },
  theme: {
    accent: '#7b1e2e',
    accent2: '#c25e0a',
    accent3: '#c25e0a',
    paper: '#fbf2e4',
    card: '#fffaf1',
    border: '#e5cdab',
    heading: '#7b1e2e',
    font: "'Palatino Linotype', Palatino, 'Book Antiqua', 'Noto Serif Devanagari', 'Kohinoor Devanagari', 'Nirmala UI', 'Mangal', serif",
    look: 'Saffron and maroon.',
  },
}
