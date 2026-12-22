// The words Hindu astrology's Good days scorer (goodDays.ts) writes: reasons, warnings, best
// times, choghadiya labels and notes, in English. The Thai is in goodDaysWords.th.ts and the plain
// screen words in goodDaysWords.plain(.th).ts. src/calendar/gooddays/words.ts puts these in
// GoodDaysWords as its vedic part, so the text is exactly as before.
import { DAY_NAME } from '../../calendar/gooddays/weekdays.ts'
import { LUNAR_MONTHS, TARAS } from './panchang.ts'
import { NAKSHATRAS, YOGAS, karanaName, tithiName } from './vedic.ts'

export type NakClass = 'fixed' | 'movable' | 'fierce' | 'mixed' | 'swift' | 'soft' | 'sharp'
export type VedicBar = 'rahu' | 'yama' | 'gulika' | 'vishti' | 'newmoon' | 'mahapata' | 'moon8' | 'naidhana' | 'dur'
/**
 * A limb that keeps an hour from being a good one for a start: a fierce or sharp star, a star that isn't on the
 * matter's list, an empty lunar day; for a wedding also some lunar days, yogas and quarters of a star.
 */
export type WeakLimb = 'star' | 'offlist' | 'rikta' | 'tithi' | 'yoga' | 'quarter'
export type ChogNote = 'amrit' | 'shubh' | 'labh' | 'chalGood' | 'chal' | 'udvegGov' | 'udveg' | 'kaal' | 'rog'

export interface VedicGdWords {
  tithi: (shukla: boolean, tithi: number) => string
  amavasyaRite: string
  amavasya: string
  rikta: (tn: string) => string
  goodTithi: (tn: string) => string
  lateWaning: (tn: string) => string
  ekadashi: string
  purnima: string
  sankranti: string
  nakClass: Record<NakClass, string>
  nak: (n: number, cls: NakClass) => string
  nakSuits: (nn: string) => string
  nakAvoid: (nn: string) => string
  nakPlain: (nn: string) => string
  nakMoves: (n: number, time: string) => string
  /** When the star just named began, if that was after sunrise. */
  nakSince: (time: string) => string
  beneficDay: (wd: number) => string
  harshDay: (wd: number) => string
  loanTuesday: string
  repayTuesday: string
  noHaircut: (wd: number) => string
  mahapata: (yoga: number) => string
  badYoga: (yoga: number) => string
  goodYoga: (yoga: number) => string
  vishti: (from: string, to: string | null) => string
  taraGood: (tara: number, birthNak: number) => string
  taraBad: (tara: number) => string
  taraNeutral: (tara: number) => string
  chandrashtamaBlock: string
  chandrashtama: string
  /** The Moon enters the 8th sign from the natal one during the day. */
  moon8From: (time: string) => string
  /** The Moon leaves the 8th sign from the natal one during the day. */
  moon8Until: (time: string) => string
  /** At no time of the day do the star, lunar day, yoga and half-day all allow the matter for an hour. */
  noOpen: string
  /** The only good time is late in the evening, or after midnight. */
  nightOnly: (time: string, nextDay: boolean) => string
  /** The day has the right star and lunar day, but no usable hour is good for a start. */
  noHour: string
  cbGood: (house: number) => string
  cbBad: (house: number, label: string) => string
  kharmas: (dhanu: boolean) => string
  chaturmas: (month: number) => string
  adhika: (month: number) => string
  /** The Sun in Cancer, Leo or Virgo, outside the four months. */
  sunWaits: string
  shukraAsta: string
  guruAsta: string
  panchakaFuneral: string
  panchakaBed: (bed: boolean) => string
  panchakaSouth: string
  best: (o: { from: string; to: string; abhijit: 'is' | 'takes' | null; rahuFrom: string; rahuTo: string; bhadra: boolean }) => string
  panchang: (o: { sunrise: string; tithi: string; nak: number; yoga: number; karana: number }) => string
  slotsNote: string
  chog: (name: string, gloss: string) => string
  chogNote: Record<ChogNote, string>
  whose: (vara: number | null, night: boolean) => string
  bar: Record<VedicBar, { name: string; note: string }>
  barJoin: (names: string[]) => string
  weakLimb: Record<WeakLimb, string>
  abhijit: string
  abhijitNote: string
}

export const VEDIC_GD_EN: VedicGdWords = {
  tithi: (shukla, tithi) => `${shukla ? 'Shukla' : 'Krishna'} ${tithiName(tithi)}`,
  amavasyaRite: 'Amavasya (new moon): the day for rites to the ancestors.',
  amavasya: 'Amavasya (new moon): no new starts.',
  rikta: (tn) => `${tn} is a Rikta (empty) tithi: avoided for auspicious starts.`,
  goodTithi: (tn) => `${tn}: a favourable tithi.`,
  lateWaning: (tn) => `${tn}: late in the waning fortnight, weaker for weddings and house-warming.`,
  ekadashi: 'Ekadashi: a day of fasting and devotion.',
  purnima: 'Purnima (full moon): a holy day for worship.',
  sankranti: 'Sankranti (the Sun changes sign today): avoided for muhurta.',
  nakClass: { fixed: 'fixed (Dhruva)', movable: 'movable (Chara)', fierce: 'fierce (Ugra)', mixed: 'mixed (Mishra)', swift: 'swift (Kshipra)', soft: 'soft (Mridu)', sharp: 'sharp (Tikshna)' },
  nak: (n, cls) => `${NAKSHATRAS[n]}, a ${VEDIC_GD_EN.nakClass[cls]} nakshatra`,
  nakSuits: (nn) => `The Moon is in ${nn}, classically suited to this.`,
  nakAvoid: (nn) => `The Moon is in ${nn}, avoided for gentle and auspicious work.`,
  nakPlain: (nn) => `The Moon is in ${nn}.`,
  nakMoves: (n, time) => `It moves into ${NAKSHATRAS[n]} at ${time}.`,
  nakSince: (time) => `It is there from ${time}.`,
  beneficDay: (wd) => `${['', 'Monday (Moon)', '', 'Wednesday (Mercury)', 'Thursday (Jupiter)', 'Friday (Venus)'][wd]}: a benefic weekday.`,
  harshDay: (wd) => `${wd === 2 ? 'Tuesday (Mars)' : 'Saturday (Saturn)'}: a harsh weekday for auspicious starts.`,
  loanTuesday: 'Tuesday (Mangalvar): custom holds that a loan taken on a Tuesday is hard to clear.',
  repayTuesday: 'Tuesday (Mangalvar): custom holds that a debt repaid on a Tuesday does not come back.',
  noHaircut: (wd) => `No haircut on a ${wd === 2 ? 'Tuesday' : 'Saturday'} by the Kshaura rules.`,
  mahapata: (y) => `${YOGAS[y]} yoga: one of the two great evil yogas (Mahapata), never used for muhurta.`,
  badYoga: (y) => `${YOGAS[y]} yoga at that time: counted inauspicious.`,
  goodYoga: (y) => `${YOGAS[y]} yoga: an auspicious yoga.`,
  vishti: (from, to) => `Vishti (Bhadra) karana ${from}–${to ?? 'after midnight'}: no auspicious work in that time.`,
  taraGood: (tara, birthNak) => `Tara Bala: ${TARAS[tara].name} (${TARAS[tara].en}) from your birth star ${NAKSHATRAS[birthNak]}, ${TARAS[tara].text}.`,
  taraBad: (tara) => `Tara Bala: ${TARAS[tara].name} (${TARAS[tara].en}) from your birth star, ${TARAS[tara].text}.`,
  taraNeutral: (tara) => `Tara Bala: ${TARAS[tara].name} (${TARAS[tara].en}), ${TARAS[tara].text}.`,
  chandrashtamaBlock: `The Moon is in its hardest place for you, so these are your most sensitive days of the month. Rest, and leave big starts for later. (Chandrashtama: the 8th sign from your Moon.)`,
  chandrashtama: 'Chandrashtama: the Moon is in the 8th sign from your Moon.',
  moon8From: (time) => `Chandrashtama from ${time}: the Moon enters the 8th sign from your Moon, so finish before then.`,
  moon8Until: (time) => `Chandrashtama until ${time}: the Moon is in the 8th sign from your Moon, so start after then.`,
  noOpen: 'At no time of the day do the nakshatra, tithi, yoga and karana all allow this for a full hour.',
  nightOnly: (time, next) => `The only good muhurta starts at ${time}${next ? ' the next morning' : ''}, so most people would pick another day.`,
  noHour: 'The day has the right nakshatra and tithi, but none of its usable hours holds a good muhurta.',
  cbGood: (house) => `Chandra Bala: the Moon is ${house}${['', 'st', 'nd', 'rd'][house] ?? 'th'} from your Moon, a strong Moon for you.`,
  cbBad: (house, label) => `Chandra Bala: ${label} (${house}th from your Moon).`,
  kharmas: (dhanu) => `Kharmas: the Sun is in ${dhanu ? 'Dhanu (Sagittarius)' : 'Meena (Pisces)'}, a month when weddings and house-warming are not held.`,
  chaturmas: (m) => `Chaturmas (${LUNAR_MONTHS[m]}): the gods' sleep from Devshayani to Prabodhini Ekadashi; weddings and house-warming wait.`,
  adhika: (m) => `Adhika (extra) ${LUNAR_MONTHS[m]}: the leap month is avoided for ceremonies.`,
  sunWaits: 'The Sun is in Karka, Simha or Kanya (Cancer, Leo or Virgo), months when weddings are not held.',
  shukraAsta: 'Shukra asta: Venus is combust (too close to the Sun); weddings and house-warming are not held.',
  guruAsta: 'Guru asta: Jupiter is combust (too close to the Sun); weddings and house-warming are not held.',
  panchakaFuneral: 'Panchaka: the Moon is in Aquarius or Pisces; a cremation now needs the five-effigy remedy.',
  panchakaBed: (bed) => `Panchaka: no ${bed ? 'making or setting a bed' : 'roofing'} while the Moon is in Aquarius or Pisces.`,
  panchakaSouth: 'Panchaka: do not set out towards the south.',
  best: (o) => `${o.from}–${o.to}${o.abhijit === 'is' ? ' (Abhijit muhurta)' : o.abhijit === 'takes' ? ', taking in Abhijit muhurta' : ''}, clear of Rahu Kalam ${o.rahuFrom}–${o.rahuTo}${o.bhadra ? ' and Bhadra' : ''}`,
  panchang: (o) => `Panchang at sunrise (${o.sunrise}): ${o.tithi}, ${NAKSHATRAS[o.nak]}, ${YOGAS[o.yoga]} yoga, ${karanaName(o.karana)} karana.`,
  slotsNote:
    'The day and night choghadiya (eight each, from sunrise and from sunset, as most North Indian panchangs give them), with Rahu Kalam, Yamaganda, Gulika, Dur Muhurta and Vishti (Bhadra) marked poor and Abhijit muhurta good; before sunrise it is still the previous Hindu day\'s night.',
  chog: (name, gloss) => `${name} choghadiya (${gloss})`,
  chogNote: {
    amrit: 'the best choghadiya, good for all work',
    shubh: 'auspicious, good for ceremonies and starts',
    labh: 'gain, good for business and study',
    chalGood: 'moving, the choghadiya for travel',
    chal: 'moving: neutral, best for travel',
    udvegGov: 'anxiety, but held good for dealings with government',
    udveg: 'anxiety: avoided for new work',
    kaal: 'loss: avoided for new work',
    rog: 'illness: avoided for new work',
  },
  whose: (vara, night) => (vara !== null ? `, ${DAY_NAME[vara]}'s night` : night ? ', night' : ''),
  bar: {
    rahu: { name: 'Rahu Kalam', note: "Rahu's period: no new starts" },
    yama: { name: 'Yamaganda', note: "Yama's period: no new starts" },
    gulika: { name: 'Gulika Kalam', note: "Gulika's period (Saturn's son): avoided for new starts" },
    vishti: { name: 'Vishti (Bhadra)', note: 'Vishti karana: no auspicious work' },
    newmoon: { name: 'Amavasya', note: 'the new-moon tithi: no new starts' },
    mahapata: { name: 'Vyatipata or Vaidhriti', note: 'a Mahapata yoga: never used for muhurta' },
    moon8: { name: 'Chandrashtama', note: 'the Moon is in the 8th sign from yours: no new starts' },
    naidhana: { name: 'Naidhana tara', note: 'the Moon is in the 7th star from yours: no new starts' },
    dur: { name: 'Dur Muhurta', note: 'an unlucky fifteenth of the daylight: no new starts' },
  },
  barJoin: (names) => names.join(' + '),
  weakLimb: { star: 'a good period, but the Moon is in a fierce or sharp nakshatra', offlist: "a good period, but the Moon's nakshatra is not one for this", rikta: 'a good period, but in a Rikta (empty) tithi', tithi: 'a good period, but in a tithi not used for weddings', yoga: 'a good period, but in a yoga not used for weddings', quarter: 'a good period, but in a quarter (pada) of the nakshatra not used for weddings' },
  abhijit: 'Abhijit muhurta',
  abhijitNote: 'the victorious midday muhurta, good for any start',
}
