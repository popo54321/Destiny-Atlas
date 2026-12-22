// Sukuyō's light part for the registry: its culture, the names each page gives it and its look. No art
// code, so arts/base.ts can read it.
import type { ArtBase } from '../base.types.ts'

export const sukuyoBase: ArtBase = {
  id: 'sukuyo',
  culture: 'japanese',
  // With Nine Star Ki in one tradition, so Japan never votes twice in a combined answer.
  tradition: 'japanese',
  names: {
    short: { en: 'Sukuyō', th: 'ซูกูโย' },
    native: '宿曜',
    method: 'Japanese moon stations',
    seal: '宿',
    calendar: { name: { en: 'Moon stations', th: 'ดาว 27 กลุ่ม' }, native: '宿曜' },
    exportLabel: ['Sukuyō moon stations', '宿曜'],
    exportTh: 'ซูกูโย ดาว 27 กลุ่ม',
  },
  theme: {
    accent: '#3d3570',
    accent2: '#a07a1c',
    accent3: '#7a4a7e',
    paper: '#f3f1f7',
    card: '#fcfbfe',
    border: '#d3cee0',
    heading: '#2f2958',
    font: "'Iowan Old Style', Georgia, 'Hiragino Mincho ProN', 'Yu Mincho', 'YuMincho', 'Noto Serif JP', 'MS PMincho', serif",
    look: 'Night violet and moon gold on pale paper.',
  },
}
