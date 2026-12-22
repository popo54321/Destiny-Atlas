// Thai astrology's words on the Good days page (calendar/gooddays/words.ts and words.plain.ts
// put them under `thai`). The plain set keeps the art's term after an invisible mark.
import { termOf, textOf, withTerm } from '../../calendar/gooddays/term.ts'
import { DAY_NAME } from '../../calendar/gooddays/weekdays.ts'
import { DAY_PLANET_EN, DAY_PLANET_TH, S, type DayPlanet } from './thai.ts'
import { REUK_TEXT, TAKSA_TEXT } from './texts.ts'

type Taksa = S.TaksaPlace
type Reuk = S.ReukGroup

/** When in the waking day the Moon is in a group: from, until, both, or null for all of it. */
export type MoonWhen = { from?: string; to?: string } | null
const at = (o: MoonWhen) => (!o ? 'Today' : o.from ? (o.to ? `From ${o.from} to ${o.to}` : `From ${o.from}`) : `Until ${o.to}`)

export interface ThaiGdWords {
  thongchai: string
  athibodi: string
  ubatBlock: string
  ubat: string
  lokaBlock: string
  loka: string
  /** A good กาลโยค and a bad one on the same weekday. */
  kalaBoth: (names: string[]) => string
  goodDithi: (names: string[]) => string
  banBlock: (names: string[]) => string
  ban: (names: string[]) => string
  badDithi: (names: string[]) => string
  akkhaniroth: (th: string, en: string) => string
  kalakiniBlock: (wd: number) => string
  kalakini: (wd: number) => string
  placeServes: (wd: number, place: Taksa) => string
  placeGood: (wd: number, place: Taksa) => string
  holyPrayer: string
  holyAvoid: string
  noWedWednesday: string
  samrot7: (friday: boolean) => string
  riangmon: string
  noMoveSaturday: string
  noHaircutWednesday: string
  noCremationFriday: string
  phaophi15: string
  reukSuits: (r: Reuk, when: MoonWhen) => string
  /** ทลิทโทฤกษ์ for a new car. */
  reukInstalments: (when: MoonWhen) => string
  reukHarsh: (r: Reuk, when: MoonWhen) => string
  reukPlain: (r: Reuk, when: MoonWhen) => string
  best: (o: { from: string; to: string; night: boolean; index: number; planet: DayPlanet; why: string[] }) => string
  /** The time of a day on which no watch stands out; `harsh` when the Moon is in a harsh ฤกษ์ all through it. */
  anyTime: (o: { from: string; to: string; harsh: boolean }) => string
  rahuNightBad: string
  rahuNightGood: (place: Taksa) => string
  /** The same, as a note on a watch of that night. */
  rahuTimeBad: string
  rahuTime: (place: Taksa) => string
  yourPlanet: (place: Taksa) => string
  kalakiniPlanet: string
  reukName: (r: Reuk) => string
  harsh: (r: Reuk) => string
  watchLabel: (o: { night: boolean; index: number; planet: DayPlanet; prevWeekday: number | null }) => string
  slotsNote: string
}

/** hora.in.th/reuk takes the good side first; พลูหลวง (p. 5) and most other sites the bad one. */
const CONTESTED = (good: string) => `Some websites call it a good day because of the lucky side${good ? ` (${good})` : ''}, but many books say to avoid it.`

export const THAI_GD_EN: ThaiGdWords = {
  thongchai: `วันธงชัย Victory day: this Thai year's best weekday for starting things.`,
  athibodi: `วันอธิบดี Lordship day: good for taking office and dealing with people above you.`,
  ubatBlock: `An unlucky weekday this Thai year (วันอุบาทว์): the textbook says no weddings, openings or other happy events.`,
  ubat: `วันอุบาทว์ Misfortune day of this Thai year.`,
  lokaBlock: `This Thai year's worst weekday for new beginnings (วันโลกาวินาศ).`,
  loka: `วันโลกาวินาศ Ruin day of this Thai year.`,
  kalaBoth: (names) => `${names.join(' and ')} fall on the same weekday this Thai year: the books give both, so the bad side comes first and happy ceremonies wait. ${CONTESTED(names[0])}`,
  goodDithi: (names) => `Lucky lunar day: ${names.join(', ')}.`,
  banBlock: (names) => `The textbook bans weddings, openings and other happy ceremonies today (${names.join(', ')}).`,
  ban: (names) => `Textbook ban day: ${names.join(', ')}.`,
  badDithi: (names) => `Unlucky lunar-day names: ${names.join(', ')}.`,
  akkhaniroth: (th, en) => `ดิถีอัคนิโรธ: today the textbook says avoid ${th} (${en}).`,
  kalakiniBlock: (wd) => `${DAY_NAME[wd]} is the unlucky weekday for people born on your day (วันกาลกิณี): avoid it for anything important.`,
  kalakini: (wd) => `${DAY_NAME[wd]} is your วันกาลกิณี (Misfortune weekday).`,
  placeServes: (wd, place) => `${DAY_NAME[wd]} is your ${place} day (${TAKSA_TEXT[place].en}: ${TAKSA_TEXT[place].text}), which serves this purpose.`,
  placeGood: (wd, place) => `${DAY_NAME[wd]} is your ${place} day (${TAKSA_TEXT[place].en}).`,
  holyPrayer: 'วันพระ, a Buddhist holy day: the best day for merit, prayer and temple visits.',
  holyAvoid: 'วันพระ: custom avoids this on a holy day, when monks keep their own observances.',
  noWedWednesday: 'Custom says do not marry on a Wednesday (ห้ามแต่งงานวันพุธ): Mercury is unsteady and a marriage should last.',
  samrot7: (friday) => `สมรส 7: weddings are avoided on the 7th of the waxing or waning moon${friday ? ', above all on a Friday' : ''}.`,
  riangmon: 'ดิถีเรียงหมอน: a traditional wedding day.',
  noMoveSaturday: 'Custom says do not move into a new house on a Saturday (ห้ามขึ้นบ้านใหม่วันเสาร์).',
  noHaircutWednesday: 'Custom says no haircut on a Wednesday (ห้ามตัดผมวันพุธ).',
  noCremationFriday: 'Custom says no cremation on a Friday (ห้ามเผาศพวันศุกร์).',
  phaophi15: 'เผาผี 15: cremation is avoided on the 15th of the moon.',
  reukSuits: (r, o) => `${at(o)} the Moon gives ${S.REUK_TH[r]} (${REUK_TEXT[r]}), which suits this purpose.`,
  reukInstalments: (o) => `${at(o)} the Moon gives ${S.REUK_TH.thalittho} (${REUK_TEXT.thalittho}), which suits a car bought on instalments. If you pay in full it adds nothing.`,
  reukHarsh: (r, o) => `${at(o)} the Moon gives ${S.REUK_TH[r]} (${REUK_TEXT[r]}), one of the three harsh ฤกษ์.`,
  reukPlain: (r, o) => `${at(o)} the Moon gives ${S.REUK_TH[r]} (${REUK_TEXT[r]}).`,
  best: (o) => `${o.from}–${o.to} (${o.night ? 'night' : 'day'} watch ${o.index}, ruled by ${DAY_PLANET_TH[o.planet]} ${DAY_PLANET_EN[o.planet]}${o.why.length ? `: ${o.why.join(', ')}` : ''})`,
  anyTime: (o) => (o.harsh ? `The Moon is in a harsh spot for most of the day. If you go ahead, ${o.from}–${o.to} is the best there is.` : `No hour stands out. If you go ahead, any time from ${o.from} to ${o.to} is equally fine.`),
  rahuNightBad: 'From 18:00 it is Wednesday night, the time of Rahu, your กาลกิณี planet: finish anything important before then.',
  rahuNightGood: (place) => `From 18:00 it is Wednesday night, the time of Rahu, your ${place} planet: a good evening for you.`,
  rahuTimeBad: "Wednesday night, the time of your กาลกิณี planet Rahu",
  rahuTime: (place) => `Wednesday night, the time of your ${place} planet Rahu`,
  yourPlanet: (place) => `your ${place} planet`,
  kalakiniPlanet: 'your กาลกิณี planet',
  reukName: (r) => S.REUK_TH[r],
  harsh: (r) => `harsh ${S.REUK_TH[r]}`,
  watchLabel: (o) =>
    `${o.night ? 'ยามกลางคืน' : 'ยามกลางวัน'} ${o.night ? 'Night' : 'Day'} watch ${o.index} (${DAY_PLANET_TH[o.planet]} ${DAY_PLANET_EN[o.planet]})${o.prevWeekday !== null ? `, ${DAY_NAME[o.prevWeekday]}'s night` : ''}`,
  slotsNote:
    'The ยามอัฐกาล watches, eight by day from 06:00 and eight by night from 18:00, each 1.5 hours and ruled by a planet, rated by your ทักษา and the Moon\'s ฤกษ์; before 06:00 the watches are the previous Thai day\'s night.',
}

export const THAI_GD_PLAIN_EN: ThaiGdWords = {
  ...THAI_GD_EN,
  thongchai: withTerm("This year's luckiest weekday in the Thai calendar: good for starting things.", 'วันธงชัย'),
  athibodi: withTerm('Good for taking up a post and for dealing with bosses and officials.', 'วันอธิบดี'),
  ubatBlock: withTerm("An unlucky weekday this Thai year: the old books say don't hold weddings, openings or other happy events.", 'วันอุบาทว์'),
  ubat: withTerm('An unlucky weekday this Thai year.', 'วันอุบาทว์'),
  lokaBlock: withTerm("This year's worst weekday in the Thai calendar for anything new.", 'วันโลกาวินาศ'),
  loka: withTerm('A bad weekday this Thai year.', 'วันโลกาวินาศ'),
  kalaBoth: (names) => withTerm('This weekday is both lucky and unlucky in the Thai calendar this year. The bad side comes first, so leave happy ceremonies for another day. ' + CONTESTED(''), names.join(' + ')),
  goodDithi: (names) => withTerm('A lucky day of the lunar month.', `ดิถี ${names.join(', ')}`),
  banBlock: (names) => withTerm('The old books ban happy ceremonies on this day of the lunar month.', names.join(', ')),
  ban: (names) => withTerm('A day of the lunar month the old books warn against.', names.join(', ')),
  badDithi: (names) => withTerm('An unlucky day of the lunar month.', `ดิถี ${names.join(', ')}`),
  akkhaniroth: (_th, en) => withTerm(`The old books say avoid ${en} today.`, 'ดิถีอัคนิโรธ'),
  kalakiniBlock: (wd) => withTerm(`${DAY_NAME[wd]} is the unlucky weekday for someone born on your day: avoid it for anything important.`, 'วันกาลกิณี, ทักษา'),
  kalakini: (wd) => withTerm(`${DAY_NAME[wd]} is your unlucky weekday.`, 'วันกาลกิณี'),
  placeServes: (wd, place) => withTerm(`${DAY_NAME[wd]} brings you ${TAKSA_TEXT[place].text}, which helps with this.`, `วัน${place}, ทักษา`),
  placeGood: (wd, place) => withTerm(`${DAY_NAME[wd]} is a good weekday for you (${TAKSA_TEXT[place].en.toLowerCase()}).`, `วัน${place}, ทักษา`),
  holyPrayer: withTerm('A Buddhist holy day: the best day for merit, prayer and temple visits.', 'วันพระ'),
  holyAvoid: withTerm('A Buddhist holy day: custom avoids this today, as monks keep their own observances.', 'วันพระ'),
  noWedWednesday: withTerm('Thai custom says don’t marry on a Wednesday: Mercury is unsteady, and a marriage should last.', 'ห้ามแต่งงานวันพุธ'),
  samrot7: (friday) => withTerm(`Weddings are avoided on the 7th day of the waxing or waning moon${friday ? ', above all on a Friday' : ''}.`, 'สมรส 7'),
  riangmon: withTerm('A traditional wedding day.', 'ดิถีเรียงหมอน'),
  noMoveSaturday: withTerm('Thai custom says don’t move into a new house on a Saturday.', 'ห้ามขึ้นบ้านใหม่วันเสาร์'),
  noHaircutWednesday: withTerm('Thai custom says no haircut on a Wednesday.', 'ห้ามตัดผมวันพุธ'),
  noCremationFriday: withTerm('Thai custom says no cremation on a Friday.', 'ห้ามเผาศพวันศุกร์'),
  phaophi15: withTerm('Cremation is avoided on the 15th day of the moon.', 'เผาผี 15'),
  reukSuits: (r, o) => withTerm(`${at(o)} the Moon suits this: ${REUK_TEXT[r].split(': ')[1]}.`, S.REUK_TH[r]),
  reukInstalments: (o) => withTerm(`${at(o)} the Moon suits a car bought on instalments. If you pay in full it adds nothing.`, S.REUK_TH.thalittho),
  reukHarsh: (r, o) => withTerm(`${at(o)} the Moon is in a harsh spot: ${REUK_TEXT[r].split(': ')[1]}.`, `${S.REUK_TH[r]}, ฤกษ์ร้าย`),
  reukPlain: (r, o) => withTerm(`${at(o)} the Moon brings ${REUK_TEXT[r].split(': ')[1]}.`, S.REUK_TH[r]),
  best: (o) =>
    withTerm(
      `${o.from}–${o.to}${o.why.length ? `: ${o.why.map(textOf).join(', ')}` : ''}`,
      `ยามอัฐกาล, ${o.night ? 'night' : 'day'} watch ${o.index}, ${DAY_PLANET_TH[o.planet]} ${DAY_PLANET_EN[o.planet]}`,
      ...o.why.map(termOf),
    ),
  rahuNightBad: withTerm('From 18:00 tonight is your unlucky time of the week, so finish anything important before then.', 'พุธกลางคืน, ราหู, กาลกิณี'),
  rahuNightGood: (place) => withTerm('From 18:00 tonight is a good time of the week for you.', `พุธกลางคืน, ราหู, ${place}`),
  rahuTimeBad: withTerm('your unlucky night of the week', 'พุธกลางคืน, ราหู, กาลกิณี'),
  rahuTime: (place) => withTerm('a good night of the week for you', `พุธกลางคืน, ราหู, ${place}`),
  yourPlanet: (place) => withTerm(`its planet is good for you (${TAKSA_TEXT[place].en.toLowerCase()})`, `ดาว${place}`),
  kalakiniPlanet: withTerm('its planet is your unlucky one', 'ดาวกาลกิณี'),
  reukName: (r) => withTerm(`the Moon brings ${REUK_TEXT[r].split(': ')[1].split(',')[0]}`, S.REUK_TH[r]),
  harsh: (r) => withTerm('the Moon is in a harsh spot', `${S.REUK_TH[r]}, ฤกษ์ร้าย`),
  watchLabel: (o) =>
    withTerm(
      `${o.night ? 'Night' : 'Day'} block ${o.index}${o.prevWeekday !== null ? `, ${DAY_NAME[o.prevWeekday]} night` : ''}`,
      `${o.night ? 'ยามกลางคืน' : 'ยามกลางวัน'}, ${DAY_PLANET_TH[o.planet]} ${DAY_PLANET_EN[o.planet]}`,
    ),
  slotsNote: withTerm(
    'The day in blocks of an hour and a half: eight by day from 06:00 and eight by night from 18:00. Each block is rated by the weekday you were born on and by the Moon. Before 06:00 it still counts as the night before, as Thai custom has it.',
    'ยามอัฐกาล, ทักษา, ฤกษ์',
  ),
}
