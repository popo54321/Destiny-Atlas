// The English words of the feng shui compass page (J9). The Thai is in words.th.ts.
import type { CompassWords } from './words.types.ts'
import { TH } from './words.th.ts'
import { yearIn } from '../../i18n/years.ts'

const list = (xs: string[]) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`)

const EN: CompassWords = {
  title: 'Feng shui compass',
  cowAlt: 'The cow, holding a feng shui compass',
  intro: 'Point your phone out of the front door and this page tells you which way the house faces. It then says what each part of the house suits, the way a feng shui teacher would: the front door and a desk, bedrooms, and the parts to keep quiet.',
  notice: 'Feng shui is a belief. Nobody can promise that a house will bring luck.',
  lensNote: (chosen) => `This compass reads Chinese feng shui, which is outside what you chose to see (${chosen}). It works the same either way.`,

  adjustTitle: 'Your house',
  summary: (o) => `${o.condo ? 'Condo, reading from the balcony' : o.stance === 'front' ? 'Reading from the front door' : 'Reading from inside, back to the door'} · ${o.year ? `built or moved in ${yearIn(o.year, 'en')}, so it uses the 20 years from ${yearIn(o.from, 'en')} to ${yearIn(o.to, 'en')}` : `no year given, so it uses the 20 years we are in now, ${yearIn(o.from, 'en')} to ${yearIn(o.to, 'en')}`}`,
  homeType: 'Your home',
  house: 'House',
  condo: 'Condo or flat',
  stanceCondo: {
    front: 'On the balcony or at the largest window, looking out',
    back: 'Back to the balcony, looking into the room',
  },
  holdShortCondo: {
    front: 'Stand at the balcony or the largest window and look out. Hold the phone flat, screen up, with its top edge pointing straight out, away from the metal rail or frame.',
    back: 'Stand with your back to the balcony or the largest window and look into the room. Hold the phone flat, screen up, with its top edge pointing straight ahead, away from metal.',
  },
  findTitleCondo: 'Which way does your condo face?',
  answerTitleCondo: (front, deg) => `Your condo faces ${front} (${deg})`,
  condoNote: 'This is read from the balcony or largest window. Some teachers use the building’s main entrance or your own front door: save this home, open its chart and press edit to add them, and you will see each one.',
  stanceLabel: 'Where you stand with the phone',
  stance: {
    front: 'In the front doorway, looking out',
    back: 'Back to the front door, looking into the house',
  },
  yearLabel: 'Year the home was built or you moved in',
  yearHelp: (from, to) => `Leave it empty if you don’t know. The reading then uses the present period, ${yearIn(from, 'en')} to ${yearIn(to, 'en')}.`,
  get yearExample() {
    return `e.g. ${yearIn(2015, 'en')}`
  },
  periodLine: (from, to, p) => `Feng shui counts time in 20-year periods. This home is read for ${yearIn(from, 'en')} to ${yearIn(to, 'en')} (period ${p}, 元運).`,

  findTitle: 'Which way does your house face?',
  holdShort: {
    front: 'Stand in the front doorway and look out. Hold the phone flat, screen up, with its top edge pointing straight out of the door, away from metal.',
    back: 'Stand with your back to the front door and look into the house. Hold the phone flat, screen up, with its top edge pointing straight ahead, away from metal.',
  },
  start: 'Start the compass',
  startAgain: 'Start the compass again',
  asking: 'Your phone will ask whether this app may use motion and orientation. Choose Allow.',
  waiting: 'Reading the compass…',
  denied: 'The phone didn’t allow the compass. To try again, close this page or the app, open it again, tap Start the compass and choose Allow. Or type the direction in below.',
  none: 'This device has no compass the app can read. Most computers don’t. Type the direction in below instead.',
  relative: 'This phone reports how it turns but not where north is, so it can’t work as a compass here. Type the direction in below.',
  calibrate: 'The compass isn’t sure. Move the phone slowly in a figure of eight a few times, and step away from metal.',
  tilt: 'Hold the phone flat, screen up.',
  pointing: (dir, slice, deg) => `The phone points ${dir} ${slice}, ${deg}`,
  gives: (front, back) => `So the front faces ${front} and the back faces ${back}.`,
  useThis: 'Use this direction',
  typeInstead: 'Type the direction in',
  typeTitle: 'Type the direction in',
  typedIs: {
    front: 'The way the front faces',
    back: 'The way the back faces',
  },
  typedIsLabel: 'The number is',
  degreesLabel: 'Degrees on a compass (0 to 359.5)',
  degreesHelp: 'North is 0, east 90, south 180 and west 270. A hand compass or a phone’s own compass app gives this number.',
  pickLabel: 'Or pick one of the 24 directions on a feng shui compass',
  pickNone: 'Choose a direction',
  mountainOption: (dir, slice, zh, from, to) => `${dir[0].toUpperCase()}${dir.slice(1)} ${slice} · ${zh} (${from} to ${to})`,
  typedGives: (front, deg, back) => `The front faces ${front} (${deg}) and the back faces ${back}.`,

  answerTitle: (front, deg) => `Your house faces ${front} (${deg})`,
  answerBack: (back) => `Its back faces ${back}.`,
  moneyLine: (places) => `For the front door, a desk and busy rooms, the best part is the ${places}. Coming and going there helps money and work.`,
  touchyLine: (places) => `The best part for work and money is the ${places}, but it is touchy. A desk or the front door there is fine; drilling and building work are not.`,
  moneyNone: (places) => `The best luck for money sits in the middle of the house, so keep the middle open and work in the ${places}.`,
  restLine: (places) => `For bedrooms and rest, the best part is the ${places}. Something solid and still there, like a tall cupboard, helps too.`,
  quietLine: (places) => `Keep the ${places} calm: storage or a room you rarely use, and no building work or drilling there.`,
  layout: 'The layout as a whole',
  fit: (o) =>
    o.fits
      ? `For ${o.name}: this house suits you. You and the house are both in the ${o.group} group of the Eight Mansions method (八宅).`
      : `For ${o.name}: this house is in the other group from yours in the Eight Mansions method (八宅). It still works; face your good directions inside it, at the desk and in bed.`,
  fitFront: (means) => `The way the front faces is your direction for ${means}.`,
  noPerson: 'Add your birth details to see whether the house suits you.',
  addDetails: 'Add birth details',
  places: (dirs) => list(dirs),
  measureAgain: 'Measure again',
  saveHome: 'Save to my homes',
  homeName: 'Home (compass)',
  saved: (name) => `Saved as “${name}”. Your house chart on Readings has it now.`,
  openChart: 'Open my house chart',
  why: 'Why? The chart, room by room',
  whyOpen: 'Hide the detail',
  gridHelp: 'Each square is a part of the house, seen from its middle, with south at the top as on Chinese charts. Tap a square to read about it.',
  suits: 'Suits',
  balance: 'To balance it',
  fullReading: 'The full house reading',
  details: 'Details for feng shui readers',

  elsewhereTitle: 'This direction in other traditions',
  elsewhereIntro: (dir) => `The front of your home faces ${dir}. Here is what other peoples connect with that side. Each one is a custom of its own, so don’t add them up, and none of them changes the reading above.`,
  elsewhereNone: (dir) => `nothing about the ${dir}`,
  howHoldTitle: 'How to hold the phone',
  howHold: [
    'Feng shui reads a house from its front: usually the side with the main door, the street or the most light. In a condo this page uses the balcony or the largest window. Some teachers use the building’s main entrance or the condo’s own door; they don’t all agree. Choose Condo or flat under Adjust.',
    'Stand in the front doorway, or a step outside it, looking out. Hold the phone flat in your palm, screen up, like a tray, with its top edge pointing straight out of the door.',
    'Wait a few seconds for the number to settle, then tap Use this direction.',
    'Take two or three readings a step or two apart. If they differ by more than a few degrees, something nearby is pulling the needle (see “When the compass reads wrong”).',
  ],
  frontBackTitle: 'The front and the back, in plain words',
  frontBack: [
    'Feng shui gives every house two directions. The facing direction is the way the front looks out. The sitting direction is the way the back points, the side the house “sits” on. They are always opposite: a house that faces south sits north.',
    'This page reads the facing direction. If it’s easier to stand with your back to the front door and look into the house, choose that under Adjust and the page turns the reading round for you.',
  ],
  frontBackTerm: 'Facing is 向 and sitting is 坐. A house that sits north and faces south is written 子山午向.',
  mountainsTitle: 'The 24 directions',
  mountains:
    'A feng shui compass cuts each of the eight directions into three slices of 15°, so it has 24, each with its own Chinese name (二十四山, the 24 mountains). South 1, 2 and 3 are 丙, 午 and 丁. The house chart depends on which slice the front faces, and a front close to the edge of a slice gets a slightly adjusted chart.',
  wrongTitle: 'When the compass reads wrong',
  wrong: [
    'A phone’s compass senses the Earth’s magnetism, so iron and magnets nearby throw it off: a steel door or frame, a car, railings, a fridge, speakers, a magnetic phone case or a wallet with magnets. Step away from them, or take the case off.',
    'In a building with a steel frame the reading can be 10° or more out. The doorway, or a step outside it, is better than the middle of a room.',
    'If the phone says it isn’t sure, move it slowly in a figure of eight a few times, then try again.',
    'A phone points to magnetic north. In Thailand that is less than 1° from true north, so the difference doesn’t matter, and a luopan reads magnetic north too. In some countries it is more: about 16° in Maine, in the north-east of the United States. For the traditions that go by the Sun, a direction near an edge may then belong to the next side.',
    'No compass on this phone or computer? Use a hand compass, or a map app that shows north, and type the degrees in.',
  ],
}

export const COMPASS_WORDS = { en: EN, th: TH }
