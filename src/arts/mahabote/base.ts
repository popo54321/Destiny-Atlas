// Mahabote's light part for the registry: its culture, the names each page gives it and its look. No art
// code, so arts/base.ts can read it.
import type { ArtBase } from '../base.types.ts'

export const mahaboteBase: ArtBase = {
  id: 'mahabote',
  culture: 'burmese',
  tradition: 'burmese',
  names: {
    short: { en: 'Burmese', th: 'พม่า' },
    native: 'မဟာဘုတ်',
    method: 'Burmese good and slow days',
    seal: '၇',
    // The good and slow days belong to the Burmese calendar and not to Mahabote, so the button says so.
    calendar: { name: { en: 'Burmese calendar', th: 'ปฏิทินพม่า' }, native: 'ပြက္ခဒိန်' },
    exportLabel: ['Burmese Mahabote', 'မဟာဘုတ်'],
    exportTh: 'มหาภูติพม่า',
  },
  theme: {
    accent: '#6a4a12',
    accent2: '#a2662a',
    accent3: '#4f6b2a',
    paper: '#f8f3dc',
    card: '#fffdf2',
    border: '#dccf9f',
    heading: '#4a3410',
    font: "'Iowan Old Style', Georgia, 'Noto Serif', 'Noto Serif Thai', 'Noto Serif Myanmar', 'Myanmar Text', serif",
    look: 'Teak brown on thanaka cream, the yellow bark paste worn on the face in Myanmar. Boxes like a wooden tray.',
  },
}
