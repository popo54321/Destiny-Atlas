import type { Article } from '../../learn/types.ts'

export const mahabote: Article = {
  id: 'mahabote',
  name: 'Burmese Mahabote',
  native: 'မဟာဘုတ်',
  summary: 'A Buddhist Burmese way of reading a birthday: the day of the week and the Burmese year give one of seven birth houses.',
  sections: [
    {
      heading: 'What it is',
      paras: [
        'Mahabote (say ma-ha-BOTE) needs two things: the day of the week you were born on, and the Burmese year. Together they put you in one of seven houses, and each house describes a kind of person. No birth time is needed, except to tell the two halves of a Wednesday apart.',
        'The name is Pali. Burmese writers explain it as the great elements that everything is made of.',
        'In this app it stands beside the good and slow days of the Burmese calendar. Those days belong to the calendar and are no part of Mahabote, but people use the two together.',
      ],
    },
    {
      heading: 'Where it comes from',
      paras: [
        'It comes from Myanmar (Burma). Nobody has shown how old the chart of seven houses is. Tradition credits Jivaka, the Buddha’s physician. A book on Burmese life first printed in 1882 already has the planets of the weekdays, the animals, the corners of the pagoda and the rhymes about which birth days go together, but it doesn’t describe the seven houses.',
        'The same book says that some monks taught boys the birthday rhymes and others refused to accept such books. So this has never been something every Buddhist in Burma agreed on.',
      ],
    },
    {
      heading: 'How your house is found',
      paras: ['There are four steps.'],
      list: [
        'Find the Burmese year of your birth. It is the ordinary year less 638 from Burmese New Year onwards, or less 639 before it. New Year’s Day falls on 16, 17 or 18 April.',
        'Divide it by 7 and keep what is left over. If nothing is left, count it as 7.',
        'Give each weekday its number: Sunday 1, Monday 2, and so on to Saturday 7.',
        'The numbers always follow each other round in the order 1, 4, 7, 3, 6, 2, 5. Start from the number you kept and put them into the seven houses. Yours is the house with your weekday in it.',
      ],
    },
    {
      heading: 'An example',
      paras: [
        'The Burmese astrologer Dr Tin Bo Bo works it out for U Thant, who led the United Nations from 1961 to 1971. He was born on 22 January 1909, a Friday. Burmese New Year had not come yet, so the year was 1270.',
        '1270 divided by 7 leaves 3, so the circle starts from 3, which is Tuesday, and goes on to 6, which is Friday. Friday lands in the second house. In this app that house is called “The one who never gives up”.',
      ],
    },
    {
      heading: 'The seven houses',
      paras: ['The short titles are ours. The old names are Pali and Burmese words, and two of them sound frightening: Marana means death and Puti means something gone bad. They are only names. They say nothing about anyone’s life or health.'],
      list: [
        { lead: 'The one who goes their own way', term: 'Binga ဘင်္ဂ', text: 'Life changes a lot, and you come back stronger.' },
        { lead: 'The one who never gives up', term: 'Marana မရဏ', text: 'All or nothing, honest, and true to friends.' },
        { lead: 'The careful, upright one', term: 'Ahtun အထွန်း', text: 'Works hard and builds a life by their own effort.' },
        { lead: 'The kind, generous one', term: 'Thike သိုက်', text: 'Easily upset, soon over it, and quick to trust.' },
        { lead: 'The proud heart with big goals', term: 'Yaza ရာဇ', text: 'High standards, and more things started than finished.' },
        { lead: 'The one who gets there by real effort', term: 'Puti ပုတိ', text: 'Changes and moves, and no short cuts.' },
        { lead: 'The quick mind who likes to lead', term: 'Adipati အဓိပတိ', text: 'Talks well and learns about many things.' },
      ],
    },
    {
      heading: 'Your house this year',
      term: 'ကောဇာမဟာဘုတ်',
      paras: [
        'The same sum can be done with the year now running in place of your birth year. It gives everyone born on one weekday the same house until next April, when it changes. A house that sounds hard is gone again in a year.',
        'An astrologer in Burma would also compare the year’s chart with your birth chart, so two people born on the same weekday could be told different things. The app gives one short line for each house, and that line is our own summary of what two astrologers write about such years.',
      ],
    },
    {
      heading: 'Two people',
      paras: [
        'Old Burmese rhymes list pairs of birth days. Four pairs are called partners, and people use them for marriage and for business. Others are friends, or get on by nature. Some pairs are said to need patience, and many pairs are not mentioned at all. For two people born on the same day of the week we found no rule we could use.',
        'Put together, the lists give 10 good pairs, 2 that are said to be both, 8 that need patience and 8 with no rule. Joining them in one answer is our arrangement. We give no score, and nobody should call off a wedding over a rhyme.',
      ],
    },
    {
      heading: 'Good days and slow days',
      term: 'ရက်ရာဇာ and ပြဿဒါး',
      paras: [
        'Each month of the Burmese moon calendar has one or two weekdays that are good for starting something and one or two that are slow. They are the same for everyone. The old custom said a day counts most for people born on that weekday.',
        'We show a day only where at least two of our three sources agree, so about half of all days have no mark. In three months Wednesday is split at noon. Other kinds of day in Burmese calendars have one source each, and most of them only warn, so we left them out.',
        'Dates after 2027 are what the rule expects. A board in Burma sets the calendar, and it can add a day.',
      ],
    },
    {
      heading: 'Beside Thai astrology',
      paras: [
        'Thai astrologers know these seven houses too, as มหาภูติ, and some use them with the Thai seven numbers (เลข ๗ ตัว). The two arts are neighbours with much in common. This page follows Burmese teachers, so the readings may differ from ones you know in Thailand.',
        'Two things can look like a mistake and aren’t. The Burmese count changes Wednesday at noon and the Thai count at 18:00, so somebody born at three on a Wednesday afternoon has a different birth day in each. And most of the pairs of birth days are the same in both countries, so when you combine the arts they are counted once, on the Thai side.',
      ],
    },
    {
      heading: 'Where teachers differ',
      paras: [
        'The readings stand on what at least two teachers say, mostly Nyein Aye Lu (ဆရာငြိမ်းအေးလူ) and Saya Wayda (ဆရာဝေဒ), in our own words. Where only Nyein Aye Lu says a thing, the full reading says so. English books on Mahabote describe some houses differently.',
        'Teachers also change the year on different days in April. The app uses Burmese New Year’s Day, as calendars in Burma do, and shows a second answer to people born on the day before it.',
      ],
    },
    {
      heading: 'What it can and cannot tell you',
      paras: [
        'Mahabote is an old belief and not a science. There are seven answers for everybody. It is strongest on character and work, and thin on money, love and family. It has no rule we could use for health, lucky colours, lucky numbers, good hours or single months, so the app says nothing on those.',
        'We left out old lines about death, illness and misfortune, for every house. No Burmese reader has checked this page yet.',
      ],
    },
    {
      heading: 'In Holy Moo',
      paras: [
        'Readings gives your house, the drawn chart, your house this year and the corner of the pagoda for your birth day. The Calendar tab has a Burmese calendar, and Year ahead shows your Burmese year. Today and Good days use the good and slow days for anything that is a start, such as a new job, a move or a wedding. Which matters count as a start is our own choice, and so are the points. For a doctor’s visit, an exam or a funeral the Burmese calendar has no view.',
        'In a combined answer the Burmese tradition has half a voice, because it gives every kind of start the same mark. It has no firm rules, so it never holds an answer down.',
      ],
    },
  ],
  terms: [
    { term: 'မဟာဘုတ် (mahabote)', plain: 'The name of the art', meaning: 'Pali for the great elements.' },
    { term: 'ဘင်္ဂ, မရဏ, အထွန်း, သိုက်, ရာဇ, ပုတိ, အဓိပတိ', plain: 'The seven houses', meaning: 'Binga, Marana, Ahtun, Thike, Yaza, Puti and Adipati, in the order they are filled.' },
    { term: 'ကောဇာမဟာဘုတ် (kawza mahabote)', plain: 'The chart of the year', meaning: 'The same chart made from the year now running.' },
    { term: 'ရာဟု (yahu)', plain: 'Wednesday afternoon', meaning: 'Rahu, the planet of people born on a Wednesday from noon on.' },
    { term: 'ရက်ရာဇာ (yatyaza)', plain: 'A good day to start', meaning: 'A weekday the month marks as good for beginnings.' },
    { term: 'ပြဿဒါး (pyathada)', plain: 'A slow day', meaning: 'A weekday the month marks as one for going slowly.' },
    { term: 'သင်္ကြန် (thingyan)', plain: 'The Burmese New Year festival', meaning: 'Days of water in the middle of April. The year changes on the day after the last one.' },
    { term: 'ဝါဆို (Waso)', plain: 'The month Lent begins', meaning: 'In a leap year there are two of them, First Waso and Second Waso.' },
  ],
  sources: [
    'Nyein Aye Lu (ဆရာငြိမ်းအေးလူ), the seven birth houses, 2021, and his yearly forecasts, in Burmese',
    'Saya Wayda (ဆရာဝေဒ), the seven houses and the chart of the year, 2015, in Burmese',
    'Dr Tin Bo Bo, Compu Bayda Thukhuma, on birth charts and the year’s chart, 2009 to 2013, in Burmese',
    'Burmese Wikipedia, မဟာဘုတ်, for the rule and the drawing',
    'Shway Yoe (J. G. Scott), The Burman: His Life and Notions, first printed 1882, for corners, animals, pairs and days',
    'Yan Naing Aye, Algorithm, Program and Calculation of Myanmar Calendar, 2013',
    'achawlaymyar.com, for the pairs of birth days and the good and slow days, in Burmese',
  ],
}
