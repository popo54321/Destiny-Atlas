import type { WallpaperWords } from './words.types.ts'
import { TH } from './words.th.ts'

const EN: WallpaperWords = {
  title: 'Lucky wallpaper',
  intro: 'A background for your phone in your own lucky colours, drawn on your device.',
  workedOutFor: (name) => `Colours for ${name}, from the birth details.`,
  needsDetails: 'The colours come from the birth date, so fill in the birth details first.',
  toDetails: 'Fill in the birth details',
  noColours: 'The art you chose has no lucky colours of its own. Choose another one under “What to see” (the 👁️ button at the top).',
  colours: 'What the colours should help with',
  coloursHelp: 'Colours you should avoid are already left out.',
  pattern: 'Pattern',
  patterns: { clouds: 'Clouds', waves: 'Waves', flowers: 'Flowers', stars: 'Stars', spots: 'Cow spots' },
  cow: 'Add the Holy Moo cow',
  another: 'Arrange it differently',
  size: (w, h, own) => (own ? `${w} by ${h}, the size of this phone’s screen.` : `${w} by ${h}, a common phone size. Open this page on your phone to get its own size.`),
  alt: (pattern, colours) => `Wallpaper: ${pattern.toLowerCase()} in ${colours}`,
  howTitle: 'How to set it as your wallpaper',
  how: [
    'iPhone: save the picture, open it in Photos, tap Share and choose Use as Wallpaper.',
    'Android: save the picture, open it in your photos app, open the menu and choose Use as or Set as wallpaper.',
  ],
  belief: 'Lucky colours are a traditional belief. Have fun with them.',
}

export const WALLPAPER_WORDS = { en: EN, th: TH }
