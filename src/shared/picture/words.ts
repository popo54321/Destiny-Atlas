import type { PictureWords } from './words.types.ts'
import { TH } from './words.th.ts'

const EN: PictureWords = {
  open: 'Share as a picture',
  title: 'Share as a picture',
  done: 'Close',
  making: 'Drawing the picture…',
  failed: 'The picture could not be made on this device.',
  alt: 'The picture to share',
  whatIsOn: 'What the picture shows',
  noNames: 'Names and birthdays stay off the picture unless you turn them on.',
  showNames: (many) => (many ? 'Show the names' : 'Show the name'),
  showBirth: (many) => (many ? 'Show the birthdays' : 'Show the birthday'),
  share: 'Share',
  save: 'Save the picture',
  saveOrShare: 'Save or share',
  howApp: 'Pick an app to send it with, or Photos or Files to keep it.',
  howWeb: 'The picture is made on your device. You can also press and hold it to save it.',
  born: (name, day) => `${name}: born ${day}`,
  forWhom: (name) => `For ${name}`,
  forFun: 'Traditional beliefs, for fun',
}

export const PICTURE_WORDS = { en: EN, th: TH }
