// The Tibetan art's words in English. The Thai is in words.th.ts. The lines for the five forces are those of
// docs/world-2026/arts/tibetan/culture.md, part 3: the order of the six results is sourced, the sentences are
// ours. Three rules hold for every line here. Vitality is never "life" or anything that could run out, the
// body is only energy and rest, and nothing foretells death, illness or a feeling. The harsh Tibetan names
// (the light weekday, the quiet pair, the four other directions) are never shown or translated.
import { DAYS_EN } from '../../i18n/dates.ts'
import { andList } from '../../core/text/index.ts'
import { TH } from './words.th.ts'
import { SEAT_NAMES } from '../../shared/seat/countWords.ts'
import type { TibetanWords } from './words.types.ts'

export type { TibetanWords } from './words.types.ts'

/** "a Fire Horse", "an Iron Horse". */
const aSign = (s: string) => `${/^[EI]/.test(s) ? 'an' : 'a'} ${s}`

const EN: TibetanWords = {
  element: { wood: 'Wood', fire: 'Fire', earth: 'Earth', iron: 'Iron', water: 'Water' },
  elementIs: { wood: 'growing and changeable', fire: 'strong, quick and warm', earth: 'stable and grounded', iron: 'strong and direct', water: 'soft, flowing and clear-seeing' },
  animals: [
    { name: 'Mouse', is: 'You’re quiet and kind, and strong inside. You look around all the time.', grow: 'You’re good at small chances, so look up now and then for the big one.' },
    { name: 'Ox', is: 'You’re even-tempered. You keep to your own pace and know your own mind.', grow: 'You like to keep what works. Try one new thing now and then.' },
    { name: 'Tiger', is: 'You’re active, bright and a thinker. You’re brave, and loyal to your family.', grow: 'You like a dare and speak straight. Take a breath before you answer.' },
    { name: 'Hare', is: 'You’re independent and soft-spoken, careful with money and good at what you do.', grow: 'You keep your feelings hidden. Tell one person you trust.' },
    { name: 'Dragon', is: 'You’re good-hearted, and when you take on a job it gets done. You like to talk.', grow: 'You want things just so. Let small things go.' },
    { name: 'Snake', is: 'You’re determined and have a clear plan. You’re good-hearted, and you learn fast.', grow: 'Once you decide, you don’t move. Hear one more view before you do.' },
    { name: 'Horse', is: 'You put in great effort and keep going. You’re generous, and you love fun.', grow: 'You give a lot, so make sure others don’t lean too hard.' },
    { name: 'Sheep', is: 'You’re calm, quiet and kind, and you look after your own.', grow: 'You like to take your time, so start early.', aka: 'Thai people call it the year of the goat.' },
    { name: 'Monkey', is: 'You’re very clever and full of plans. You’re playful, and good with your hands.', grow: 'You have many plans at once. Finish one.' },
    { name: 'Bird', is: 'You’re neat and stylish, and good with friends. You give advice freely.', grow: 'Advice is easier to give than to take. Try taking some.' },
    { name: 'Dog', is: 'You’re loyal and fair, and you put your friends first.', grow: 'You do a lot for others. Let them do something for you too.' },
    { name: 'Pig', is: 'You’re self-disciplined and committed. You’re good-hearted, truthful and peaceful.', grow: 'You spend generously, so look at the accounts now and then.' },
  ],
  sign: (el, a) => `${el} ${a}`,
  force: {
    vitality: {
      name: 'Vitality', about: 'Your spark and your drive.', short: 'drive', term: 'སྲོག, said “sok”',
      lines: { strong: 'The year adds to your drive. Start the thing you keep putting off.', good: 'You have plenty of drive to work with.', well: 'A steady year. Your usual habits serve you well.', even: 'You give out about as much as you get back. Keep some time for yourself.', bumps: 'Leave some gaps in your calendar.', gently: 'Choose fewer things and give each one more time.' },
    },
    body: {
      name: 'Body and rest', about: 'Everyday energy and rest. This isn’t about illness.', short: 'rest', term: 'ལུས, said “lü”',
      lines: { strong: 'A good year to be active and enjoy it.', good: 'A good year to build a habit such as walking.', well: 'Your normal pace suits you.', even: 'You do a lot for others. Match it with rest.', bumps: 'Keep regular hours for meals and sleep.', gently: 'Put rest in the diary before anything else.' },
    },
    power: {
      name: 'Work and goals', about: 'Getting things done at work, at school or at home.', short: 'work', term: 'དབང་ཐང, said “wangthang”',
      lines: { strong: 'Your goals get real backing. A good year to aim higher.', good: 'People and plans help you along.', well: 'Things move at a fair pace.', even: 'Effort and reward come out about even. Finish one thing before you start another.', bumps: 'Some goals may take longer. Check the plan now and then.', gently: 'Take small steps and allow extra time and money.' },
    },
    luck: {
      name: 'Luck', about: 'How smoothly things go, and travel.', short: 'luck', term: 'རླུང་རྟ, said “lungta”: the wind horse',
      lines: { strong: 'Doors open easily. A good year for a trip.', good: 'Things mostly fall into place.', well: 'Things go smoothly.', even: 'Some luck, some waiting. Allow extra time.', bumps: 'Some plans may need a second try. Confirm bookings.', gently: 'Plan more and leave less to chance. Have a second plan for trips.' },
    },
    spirit: {
      name: 'Peace of mind', about: 'Feeling settled and like yourself.', short: 'peace of mind', term: 'བླ, said “la”',
      lines: { strong: 'A year that helps you feel settled and sure of yourself.', good: 'Spend time with the people who lift you.', well: 'Calm on the whole.', even: 'You look after other people’s feelings. Look after yours too.', bumps: 'Talk things over with someone you trust.', gently: 'Keep close to the people and routines you love.' },
      more: 'It is a little like the Thai idea of ขวัญ (khwan), the part of you that feels shaken after a fright. That comparison is ours.',
    },
  },
  result: { strong: 'Strong support', good: 'Good support', well: 'Going well', even: 'Even', bumps: 'Some bumps', gently: 'Take it gently' },
  why: {
    strong: 'the year’s element feeds yours',
    good: 'yours is the stronger of the two, and they work together',
    well: 'the two are the same, and they mix easily',
    even: 'yours feeds the year’s, so you give as well as get',
    bumps: 'the two are the same, and two of a kind can get in each other’s way',
    gently: 'the year’s element pushes back on yours',
  },
  pebbles: (white, black) => [white && `${white} white`, black && `${black} black`].filter(Boolean).join(', '),
  colours: ['white', 'black', 'blue', 'green', 'yellow', 'white', 'red', 'white', 'maroon'],
  list: (xs) => andList([...xs]),
  opening: {
    best: (l, later) => `Best supported ${later ? 'then' : 'this year'}: ${l}.`,
    gently: (l) => `Go gently with ${l}.`,
    gentlyRest: 'Take the other things gently.',
    small: 'A year for small steps. Pick one thing you care about and give it time.',
  },
  tendency: 'Some Tibetan calendars print a table like this for every birth year. It shows a tendency. It can’t tell you what will happen.',
  careful: {
    title: 'A year to go carefully',
    own: 'Your birth animal comes round again, as it does every twelve years. Tibetan astrology counts this as a harder year than most. We suggest reading it as a reason to plan well: big plans can go ahead with more preparation.',
    opposite: 'The year’s animal sits opposite yours in the circle of twelve. Tibetan astrology counts this as a harder year than most. We suggest reading it as a reason to plan well: big plans can go ahead with more preparation.',
    also: 'Thai and Chinese custom also watches these two years. See “Clash year” (ปีชง) in the menu. Your animal may differ there if you were born in January, February or early March, because the New Years fall on different days.',
    from: (date, t) => `From ${date}. ${t}`,
    clash: 'Open Clash year',
    prayers: 'Tibetan Buddhists have their own prayers for a hard year. They belong with their teachers, so the app doesn’t give them.',
  },
  tooYoung: 'The yearly reading starts at the next Tibetan New Year.',
  outside: 'The Tibetan dates here cover the years 1900 to 2049, so there is no reading for this birth date.',
  reading: {
    system: 'tibetan',
    title: 'Tibetan elements',
    sign: {
      title: 'Your Tibetan birth year',
      traits: 'These are light readings from short lists in The Tibet Journal and Daily Bhutan. Bhutan shares this art.',
      element: (el, is) => `Your year’s element is ${el}: ${is}.`,
      forces: 'Your birth year gives an element to each of five parts of life. They are only the start for comparing years, and no element is better than another:',
      iron: 'Tibetans say Iron where Chinese astrology says Metal. It has the same place in the circle.',
      number: (n, c) => `Birth number ${n}, ${c}.`,
      sameStar: 'It is the same number as your Nine Star Ki star, unless you were born between early February and the Tibetan New Year. Tibet links it to a different element.',
    },
    year: {
      title: (from, to) => `Your Tibetan year: ${from} to ${to}`,
      compare: (force, term, mine, theirs, why, line) => `${force} (${term}). Yours is ${mine}, the year’s is ${theirs}: ${why}. ${line}`,
      next: (date, o) => `The next Tibetan year begins on ${date}, and the five change then. ${o}`,
      everyone: 'Everyone born in your Tibetan year has the same five results.',
      flags: 'The horse on Tibetan prayer flags is the force of luck, the wind horse. Some Tibetans hang the flags in a year like this, at New Year or on other special days.',
    },
    days: {
      title: 'Your weekdays',
      best: 'Your best day',
      good: 'Your other good day',
      light: 'A day for routine things',
      bestText: 'Good for starting projects and business.',
      goodText: 'Good for starting things too.',
      lightText: 'Finish and tidy up. Leave new starts for another day.',
      from: 'The weekdays go by your birth animal. Printed Tibetan calendars list them each year (Benchen Karma Kamtsang, Rabten).',
      plain: (b, g, l) => `${b} is your best day and ${g} is good too. Keep ${l} for routine things.`,
    },
    others: {
      title: 'Another way to count your birth year',
      dawn: (s) => `You were born on Tibetan New Year’s Day and your birth time isn’t saved. If you were born before 5 in the morning that day, you belong to the year before and are ${aSign(s)}.`,
      calendar: (y, s, o) => `Tibet has more than one calendar, and in ${y} they gave different New Years. By the most widely used one, Phugpa, you are ${aSign(s)}. By another, Tsurphu, used by the Karma Kagyu school, you are ${aSign(o)}.`,
      astrologers: (s, until, o) => `You were born in the ${s} year, which ran until the day before the Tibetan New Year on ${until}. Some Tibetan astrologers start the year earlier, near the winter solstice. By their count you are ${aSign(o)}.`,
      also: 'Some astrologers also start the year in December or early January.',
    },
    how: {
      title: 'How this works, and where it comes from',
      plain: [
        'Tibetan calendars give each birth year an element for five parts of life, and compare them with the present year. Only your birth date is needed.',
        'It is put together from published books and pages. No Tibetan astrologer has checked it.',
      ],
      more: [
        'The art belongs to the Tibetan people and is also used in Bhutan and Mongolia. The five elements and twelve animals came from China and the star calendar from India. Tibetans joined them with older practices of their own.',
        'The year turns at Losar, the Tibetan New Year, by the Phugpa calendar, and a day begins at 5 in the morning where you were born.',
        'The elements follow Svante Janson’s “Tibetan calendar mathematics”. The yearly comparison follows Michael Erlewine in The Tibet Journal 37:2 (2012) and the Dzogchen Community. The sentences are Holy Moo’s own.',
      ],
    },
  },
  view: {
    pebbleTitle: 'The five parts, side by side',
    pebbleIntro: 'Your birth year gives each part of your life an element: wood, fire, earth, iron or water. So does this year. Tibetan calendars compare the two and mark the answer in white and black pebbles. White means help and black means take care.',
    pebbleKey: 'What the pebbles say',
    yours: 'You',
    years: 'Year',
    seatTitle: 'Your directions this year',
    seatIs: (s) => `Your sign for the year is ${s}, so these are your good directions until the next Tibetan New Year.`,
    counted: 'The sign goes round the eight by your age, with the birth year as 1. Changing it at the Tibetan New Year is the app’s own choice: one source changes it at the winter solstice.',
    less: (l) => `Less favoured this year: ${l}.`,
    noNeed: 'You don’t need to turn your house round or change a route.',
    fengshui: 'Feng shui gives you lasting directions. These are only for this year.',
    ninestar: 'Nine Star Ki has yearly directions of its own, and the two often disagree.',
    mongolian: 'Mongolians look up the same eight signs in their own way, around their New Year.',
    mongolianLink: 'See the eight Mongolian seats',
  },
  seat: SEAT_NAMES.en,
  dir: { n: 'north', ne: 'north-east', e: 'east', se: 'south-east', s: 'south', sw: 'south-west', w: 'west', nw: 'north-west' },
  use: {
    best: { name: 'Best', text: 'the first choice this year' },
    lively: { name: 'Lively', text: 'a direction that perks you up' },
    gain: { name: 'Gain', text: 'good for buying and bringing things home' },
    travel: { name: 'Travel', text: 'good for setting out' },
  },
  weekday: DAYS_EN,
  days: {
    pair: {
      build: { cell: 'Build', text: 'Today is very good for building and settling in.', mark: 'Very good for building and settling in' },
      people: { cell: 'People', text: 'Today is very good for people and for looking after each other.', mark: 'Very good for people and for looking after each other' },
      fun: { cell: 'Fun', text: 'Today is very good for going out and enjoying yourself.', mark: 'Very good for going out and enjoying yourself' },
      grow: { cell: 'Grow', text: 'Today is good for helping something grow.', mark: 'Good for helping something grow' },
      mend: { cell: 'Mend', text: 'Today is good for travel, making up and mending things.', mark: 'Good for travel, making up and mending things' },
      go: { cell: 'Go', text: 'Today is good: go ahead with what you mean to do.', mark: 'Good: go ahead with what you mean to do' },
      details: { cell: '', text: 'Today is less favoured: check the details twice.', mark: 'Less favoured: check the details twice' },
      patience: { cell: '', text: 'Today is less favoured: be patient with people.', mark: 'Less favoured: be patient with people' },
      debate: { cell: '', text: 'Today is less favoured: leave debates for later.', mark: 'Less favoured: leave debates for later' },
      quiet: { cell: 'Quiet', text: 'Today is a quiet day: keep to routine.', mark: 'Quiet: keep to routine' },
    },
    dayElement: { fire: 'Fire', water: 'Water', wind: 'Wind', earth: 'Earth' },
    pairTerm: (a, b) => `${a} and ${b}`,
    suits: 'This is one of the things the Tibetan calendar says such a day suits.',
    best: (d) => `${d} is your best weekday in the Tibetan calendar.`,
    good: (d) => `${d} is one of your good weekdays in the Tibetan calendar.`,
    light: (d) => `${d} is your day for routine things in the Tibetan calendar.`,
    event: { move: 'moving home', travel: 'setting out', wedding: 'weddings' },
    weekdayGood: (d, e) => `A Tibetan handbook favours ${d} for ${e}.`,
    weekdayBad: (d, e) => `${d} is less favoured for ${e} in a Tibetan handbook.`,
    dateGood: (n, e) => `Date ${n} of the Tibetan month is a good one for ${e}.`,
    dateBad: (n, e) => `Date ${n} of the Tibetan month is less favoured for ${e}.`,
    animalGood: (a, e) => `The day’s animal is the ${a}, which is good for ${e}.`,
    animalBad: (a, e) => `The day’s animal is the ${a}, which is less favoured for ${e}.`,
    handbook: 'White Beryl tradition',
    toward: {
      mon: 'The handbook likes Monday for a trip to the south.',
      wed: 'Wednesday isn’t for heading north-east.',
      thu: 'Thursday isn’t for heading west.',
      fri: 'Friday isn’t for heading south or west.',
      monkey: 'A Monkey day is good for heading north or east.',
    },
    wedding: 'Families and astrologers use different lists. Any day you both choose is a good day to start.',
    wholeDay: 'The Tibetan art reads the whole day, with no better or worse hours.',
    noRule: 'The Tibetan art has no rule for this. Try “Any important matter” for the day in general, or add another art.',
    noRuleWord: 'No rule for this',
    quietWord: 'Quiet day',
    lessWord: 'Less favoured',
  },
  match: {
    headline: 'Four things to talk about',
    tie: 'No score',
    solo: 'The Tibetan art compares your two birth years in four parts of life and gives no score.',
    row: { vitality: 'Drive', body: 'Daily pace', power: 'Work and goals', luck: 'Luck and trips' },
    case: {
      feeds: 'You support each other easily here. Take turns.',
      differs: 'You go about this in different ways. Talk about who does what.',
      easy: 'You are alike here, and it comes easily.',
      same: 'You are alike here. Leave each other some room.',
    },
    more: 'Some Tibetan families ask an astrologer, who compares much more than this. The sentences are ours. Take it as something to talk about. Nobody should call off a wedding over it.',
    terms: (a, b) => `${a} and ${b}`,
  },
  yearCard: {
    heading: 'Your Tibetan year',
    intro: (s) => `You were born in the ${s} year. Tibetan calendars compare its five elements with those of the year now running.`,
    title: (s) => `${s} year`,
    turns: 'Losar, the Tibetan New Year',
    turnsText: (s) => `The ${s} year begins, and your five results change.`,
    notes: [
      'Some Tibetan calendars print a table like this for every birth year. It shows a tendency. It can’t tell you what will happen.',
      'The Tibetan art reads the year as a whole, so there are no marks on single months and this isn’t counted in them.',
    ],
  },
  calendar: {
    title: 'Tibetan calendar',
    help: 'Each day has its Tibetan date and a word for what it suits. A day with no word is less favoured, and about half of all days have none or say “Quiet”. The marks are the same for everyone. A date can stand twice or be left out: that is normal here.',
    forYou: (n) => `For ${n}, the weekdays along the top are marked: ★ best, ☆ good, · for routine things.`,
    range: 'The Tibetan dates here cover 1900 to 2049.',
    date: 'Tibetan date',
    firstOf: (m) => `Month ${m}`,
    you: 'you',
    suits: 'Your weekday',
    art: 'Tibetan',
  },
  together: { best: 'Best supported this year', gently: 'Go gently with', weekday: 'Your good weekday', year: 'This year', small: 'Small steps, one thing at a time' },
  subject: {
    until: (date) => `Until ${date}:`,
    money: { strong: 'money plans get real backing.', good: 'people and plans help money along.', well: 'money moves at a fair pace.', even: 'what you put in and what you get back come out about even.', bumps: 'check the budget now and then.', gently: 'take small steps with money and keep something in hand.' },
    sameForce: 'Tibetans read work and money from the same force.',
  },
}

export const TIBETAN_WORDS: Record<'en' | 'th', TibetanWords> = { en: EN, th: TH }
