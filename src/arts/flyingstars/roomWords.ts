// Plain words for the rooms on the plan and a condo's two readings (J42). The Thai is in roomWords.th.ts.
import type { Lang } from '../../i18n/lang.ts'
import type { Palace } from './flyingstars.ts'
import type { RoomKind } from './home.types.ts'
import { VASTU, type TwoFronts } from './rooms.ts'
import type { RoomWords } from './roomWords.types.ts'
import { TH } from './roomWords.th.ts'

const P: Record<Palace, string> = { C: 'middle', N: 'north', S: 'south', E: 'east', W: 'west', NE: 'north-east', SE: 'south-east', NW: 'north-west', SW: 'south-west' }
const list = (xs: string[], word = 'and') => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} ${word} ${xs[xs.length - 1]}`)
const the = (ps: readonly Palace[], word = 'and') => `the ${list(ps.map((p) => P[p]), word)}`
const NOUN: Record<RoomKind, string> = { door: 'front door', bedroom: 'bedroom', kitchen: 'kitchen', toilet: 'toilet', desk: 'desk', living: 'living room', shelf: 'prayer shelf', storage: 'storage' }
const ROOM: Record<RoomKind, string> = { door: 'Front door', bedroom: 'Bedroom', kitchen: 'Kitchen', toilet: 'Toilet', desk: 'Desk', living: 'Living room', shelf: 'Buddha or prayer shelf', storage: 'Storage' }
const main = (t: TwoFronts) => (t.by === 'door' ? 'your own door' : 'the balcony')
/** "Both" for two readings, "All" for three. */
const allOf = (t: TwoFronts) => (t.building && t.door ? 'All' : 'Both')
const a = (kind: RoomKind) => (kind === 'storage' ? 'storage' : `a ${NOUN[kind]}`)

const VASTU_TIP: Record<RoomKind, string> = {
  door: 'Keep the way in clean, well lit and clear.',
  bedroom: 'Sleep with your head to the south or east.',
  kitchen: 'Face east while you cook if the stove lets you, and keep it apart from the sink.',
  toilet: 'Keep the door shut, the lid down and the fan running.',
  desk: 'Sit facing east or north.',
  living: 'Put heavy furniture on the south or west side and leave the middle of the room open.',
  shelf: 'Face east or north when you pray.',
  storage: 'Keep the heaviest things to the south-west and the north-east side light.',
}

const EN: RoomWords = {
  title: 'Your rooms',
  how: 'Choose a room, then press the part of the home it is in. Press again to take it off. Saved with this home.',
  where: 'Not sure which part? Stand in the middle of the home with a compass and see which way the room lies. If a room covers two parts, press both.',
  pick: 'Choose a room',
  room: ROOM,
  grid: 'Plan of your home, south at the top',
  square: ({ place, rooms, kind, has }) => `${place}: ${rooms.length ? list(rooms) : 'nothing yet'}. ${has ? 'Take off' : 'Add'} ${ROOM[kind].toLowerCase()}`,
  added: (kind, place) => `${ROOM[kind]} added: ${place}.`,
  removed: (kind, place) => `${ROOM[kind]} taken off: ${place}.`,
  empty: 'Put a room on the plan and its advice appears here.',
  adviceTitle: 'Room by room',
  roomAt: (kind, at) => `${ROOM[kind]} in the ${P[at]}`,
  grade: { good: 'Good place', fine: 'Fine here', care: 'Needs a little care' },
  remove: 'Take off',
  removeRoom: (kind, place) => `Take off ${ROOM[kind].toLowerCase()}: ${place}`,
  says: ({ kind, cell, grade, stove }) => {
    if (kind === 'toilet' && grade === 'good') return 'A good place for a toilet, as it uses up a weak part of the home.'
    if (kind === 'storage' && grade === 'good') return 'A good use of a weak part of the home.'
    if (kind === 'toilet' && ['money', 'both', 'touchy', 'rest'].includes(cell)) return 'Some teachers say a toilet uses up a good part of the home. Keeping it clean is enough.'
    if (kind === 'storage' && ['money', 'both', 'touchy', 'rest'].includes(cell)) return 'Fine for storage. This is one of the better parts of the home, so a room you use often would do well here too.'
    if (cell === 'centre' && grade === 'care') return `The middle of the home is best kept open. If ${kind === 'storage' ? 'storage has' : `the ${NOUN[kind]} has`} to be here, keep it tidy, dry and aired.`
    if (stove && cell === 'weak') return stove.good ? 'A weaker part of the home, and for you a stove is a good use of it.' : 'A weaker part of the home for a kitchen. Keeping it clean and dry is enough.'
    if (stove) return stove.good ? 'For you, this is a good part of the home for the stove.' : 'An ordinary place for the stove. Keep it clean and use it as you do now.'
    if (grade === 'care') return kind === 'door' ? 'A weaker part of the home. A door can’t move, and it doesn’t have to.' : `A weaker part of the home for ${a(kind)}. Small changes are enough.`
    if (kind === 'door') return grade === 'good' ? 'One of the best parts for money and work, so go in and out this way.' : 'An ordinary part of the home, and fine for the front door.'
    if (kind === 'bedroom') return grade === 'good' ? 'One of the best parts for sleep.' : cell === 'uneasy' ? 'You can sleep here. Another part of the home is better for rest.' : 'You can sleep well here.'
    if (kind === 'living' && cell === 'centre') return 'The middle of the home likes to stay open, so a living room suits it.'
    if (grade === 'good') return kind === 'desk' ? 'One of the best parts for work and money.' : 'A good part to keep busy, with people and talk.'
    if (kind === 'shelf') return 'Any part of the home will do. How the shelf is kept matters more.'
    return ''
  },
  todo: ({ kind, turn, better, grade, stove, two, rent, studio }, thai) => {
    const second = turn[1] ? `, or to the ${P[turn[1]]}` : ''
    const out: Record<RoomKind, string[]> = {
      door: ['Keep the way in bright, clean and clear.'],
      bedroom: [
        !two
          ? `Point the head of the bed to the ${P[turn[0]]}${second}, against a solid wall.`
          : `Point the head of the bed to the ${P[turn[0]]}, against a solid wall. ${two.goodFor === 'both' ? `It is a good direction for you and for ${two.name}.` : two.goodFor === 'me' ? `It is a good direction for you, and fine for ${two.name}.` : `It is a good direction for ${two.name}, and fine for you.`} If either of you sleeps badly that way, comfort comes first.`,
        'If a mirror faces the bed, turn it or cover it.'],
      kitchen: [
        'Never leave the stove on with nobody there. With gas, close the valve on the cylinder after each use.',
        `Wipe up grease, ${rent ? 'tell the owner about any drips' : 'fix drips'} and use the extractor.`,
        rent ? 'If the stove and the sink are side by side, keep a metal or ceramic tray between them.' : 'Leave some worktop between the stove and the sink.',
        ...(stove && !rent ? [`The stove can stay where it is. If you ever put in a new one, the best ways for its knobs to face are ${P[stove.knobs[0]]} or ${P[stove.knobs[1]]}. Have gas fitted by a qualified person.`] : []),
      ],
      toilet: ['Keep the door shut, the lid down and the room dry and aired.'],
      desk: [`Sit facing ${P[turn[0]]}${turn[1] ? `, or ${P[turn[1]]}` : ''}, with a wall behind you.`],
      living: ['Keep it light and leave clear paths to walk.'],
      shelf: [thai ? 'Put it higher than your head, facing north, north-east or east.' : 'Put it higher than your head and keep it clean.', 'Keep it off a wall shared with the toilet.'],
      storage: ['Clear out what you don’t use, and keep the rest off the floor.'],
    }
    const extra = !better ? [] : kind === 'bedroom' ? [studio ? `If the bed can move, the ${P[better]} side is better for sleep.` : `If you can choose a room, the ${P[better]} is better for sleep.`] : [`If the desk can move, the ${P[better]} is better for work.`]
    const calm = grade === 'care' && (kind === 'bedroom' || kind === 'living' || kind === 'desk') ? ['Keep it calm, bright and tidy.'] : []
    return [...out[kind], ...calm, ...extra]
  },
  year: ({ year, until }) =>
    year === 'five'
      ? `Until 4 February ${until}, leave this part alone: no drilling, building or loud work.`
      : year === 'two'
        ? `Until 4 February ${until}, keep this part bright, aired and calm.`
        : year === 'noBuilding'
          ? `Until 4 February ${until}, start no building work here.`
          : null,
  metal: 'Some people also keep something metal here, such as a brass bowl they already own. This is a custom, and you don’t have to buy anything.',
  vastuName: 'Indian Vastu',
  vastu: (kind, view) => {
    const best = the(VASTU[kind].best, 'or')
    if (view === 'best') return `This is where Vastu likes ${a(kind)} best. ${VASTU_TIP[kind]}`
    return `Vastu’s first choice for ${a(kind)} is ${best}. Yours can stay where it is. ${VASTU_TIP[kind]}`
  },
  kimonName: 'Japanese home lore',
  kimonTerm: { NE: '鬼門', SW: '裏鬼門' },
  kimon: (kind, at, view) =>
    view === 'fine'
      ? `The ${P[at]} is a side to keep clean, and ${kind === 'storage' ? 'storage' : 'a bedroom'} is fine there. Just keep it tidy.`
      : `The ${P[at]} is a side to look after, so people prefer not to have ${a(kind)} there. If yours is, keep it clean, dry, bright and aired. Some also put out a small dish of salt and change it often.`,
  otherNote: 'Different traditions like different sides, and few homes suit them all. Their own writers say a home you are happy in matters more.',
  readingTitle: (name) => `${name}: your rooms`,
  readingIntro: 'The rooms on your plan, each with what to do first. Everything here is free.',
  plain: (facts) => {
    const names = (xs: typeof facts) => list(xs.map((f) => `the ${NOUN[f.kind]} in the ${P[f.at]}`))
    const good = facts.filter((f) => f.grade === 'good')
    const care = facts.filter((f) => f.grade === 'care')
    const bed = facts.find((f) => f.kind === 'bedroom')
    const desk = facts.find((f) => f.kind === 'desk')
    const cap = (s: string) => s[0].toUpperCase() + s.slice(1)
    const first = [
      good.length ? `${cap(names(good.slice(0, 3)))} ${good.slice(0, 3).length > 1 ? 'are' : 'is'} well placed.` : '',
      care.length ? `Give ${names(care.slice(0, 3))} a little care: keep ${care.slice(0, 3).length > 1 ? 'them' : 'it'} clean, bright and tidy.` : '',
      !good.length && !care.length ? 'Your rooms are fine where they are.' : '',
    ].filter(Boolean)
    const turn = [bed ? `Point the head of the bed to the ${P[bed.turn[0]]}.` : '', desk ? `At the desk, sit facing ${P[desk.turn[0]]}.` : ''].filter(Boolean)
    const five = facts.find((f) => f.year === 'five')
    return [first.join(' '), turn.join(' '), five ? `Until 4 February ${five.until}, do no drilling or loud work in the ${P[five.at]}, where the ${NOUN[five.kind]} is.` : ''].filter(Boolean)
  },
  house: 'House',
  condo: 'Condo or flat',
  homeType: 'Your home',
  condoFacing: 'Which way the balcony or largest window faces (compass degrees)',
  entranceLabel: 'Which way the building’s main entrance faces (degrees, if you know)',
  entranceHelp: 'Leave it empty if you don’t know. You can add it later.',
  condoFront: 'The front of a condo here is its balcony or largest window.',
  addEntrance: 'Some teachers use the building’s main entrance instead. Press edit to add its direction and see both.',
  frontsTitle: 'Different ways to read a condo',
  frontsWhy: (t) => `Teachers don’t agree on which side is the front of a condo. Start with what the readings share. Where they differ, go by ${main(t)}.`,
  same: 'Every side gives the same answer, so there is nothing to choose between.',
  agree: (t) =>
    [
      t.sleep.length ? `${allOf(t)} say sleep: ${the(t.sleep)}.` : '',
      t.work.length ? `${allOf(t)} say work or a busy room: ${the(t.work)}.` : '',
      t.quiet.length ? `${allOf(t)} say keep it quiet: ${the(t.quiet)}.` : '',
    ].filter(Boolean),
  noAgree: (t) => `The readings share no part of the home, so go by ${main(t)}.`,
  byBalcony: 'By the balcony',
  byBuilding: 'By the building’s entrance',
  byDoor: 'By your own door',
  sleepRow: 'Best to sleep',
  workRow: 'Best to work',
  place: (p) => P[p],
  condoReading: (name) => `${name}: read from more than one side`,
  condoPlain: (t) => {
    if (t.same) return ['Every side of this home gives the same answer.']
    const both = [t.sleep.length ? `${allOf(t)} readings like ${the(t.sleep)} for sleep.` : '', t.work.length ? `${allOf(t)} like ${the(t.work)} for work.` : ''].filter(Boolean)
    return [
      both.length ? both.join(' ') : `The readings share no part of the home for sleep or work, so go by ${main(t)}.`,
      ([['balcony', t.balcony], ['building’s entrance', t.building], ['door of your own home', t.door]] as const).flatMap(([side, a]) => (a ? [`By the ${side}, sleep in the ${P[a.sleep]} and work in the ${P[a.work]}.`] : [])).join(' '),
    ]
  },
  buildingChart: 'The chart by the building’s entrance',
  renterTitle: 'What a renter can change',
  renter: {
    can: 'Free, any day',
    canList: ['Which room you sleep in, and which way the bed and desk point.', 'Curtains, lamps, rugs and where the mirrors go.', 'Doors shut, lids down, fans on, and clear floors by the door.'],
    ask: 'Ask the owner first',
    askList: ['Painting, or anything that needs a hole in the wall.'],
    cannot: 'Leave as it is',
    cannotList: ['The front door, windows, kitchen and toilet. Keep them clean, bright and dry, and that is enough.'],
  },
}

export const ROOM_WORDS: Record<Lang, RoomWords> = { en: EN, th: TH }
