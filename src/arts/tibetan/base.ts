// The Tibetan art's light part for the registry: its culture, the names each page gives it and its look. No
// art code, so arts/base.ts can read it.
import type { ArtBase } from '../base.types.ts'

export const tibetanBase: ArtBase = {
  id: 'tibetan',
  culture: 'tibetan',
  tradition: 'tibetan',
  names: {
    short: { en: 'Tibetan', th: 'ทิเบต' },
    native: 'འབྱུང་རྩིས',
    method: 'Tibetan weekdays and the day’s elements',
    seal: '五',
    calendar: { name: { en: 'Tibetan calendar', th: 'ปฏิทินทิเบต' }, native: 'ལོ་ཐོ' },
    exportLabel: ['Tibetan elements', 'འབྱུང་རྩིས'],
    exportTh: 'ธาตุแบบทิเบต',
  },
  theme: {
    accent: '#0b5f69',
    accent2: '#b4502f',
    accent3: '#8a6a12',
    paper: '#eef2f0',
    card: '#fbfcfb',
    border: '#c8d3cf',
    heading: '#084a52',
    font: "Georgia, 'Iowan Old Style', 'Noto Serif', 'Noto Serif Thai', 'Noto Serif Tibetan', 'Kailasa', 'Microsoft Himalaya', serif",
    look: 'Turquoise and coral on cool white paper, after Tibetan jewellery. Rows stitched with a thin line, square corners.',
  },
}
