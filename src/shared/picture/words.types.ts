export interface PictureWords {
  /** The button on a page, and the sheet's heading. */
  open: string
  title: string
  done: string
  making: string
  failed: string
  /** What the picture shows, for screen readers. */
  alt: string
  whatIsOn: string
  noNames: string
  showNames: (many: boolean) => string
  showBirth: (many: boolean) => string
  share: string
  save: string
  /** In the Android app one button does both, through Android's share sheet. */
  saveOrShare: string
  /** How to keep the picture, for the Android app and for the web. */
  howApp: string
  howWeb: string
  born: (name: string, day: string) => string
  forWhom: (name: string) => string
  /** Small print at the foot of every picture. */
  forFun: string
}
