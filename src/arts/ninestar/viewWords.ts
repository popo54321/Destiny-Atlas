// The words of the Nine Star Ki reading views.

interface NinestarViewWords {
  nineStarKi: string
  profileReading: string
}

const EN: NinestarViewWords = {
  nineStarKi: 'Nine Star Ki',
  profileReading: 'Profile reading',
}

const TH: NinestarViewWords = {
  nineStarKi: 'เก้าดาว',
  profileReading: 'คำทำนายดวงกำเนิด',
}

export const NINESTAR_VIEW_WORDS = { en: EN, th: TH }
