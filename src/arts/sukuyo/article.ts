import type { Article } from '../../learn/types.ts'

export const sukuyo: Article = {
  id: 'sukuyo',
  name: 'Sukuyō moon stations',
  native: '宿曜占星術',
  summary: 'A Japanese art that gives every date one of 27 moon stations and reads two people, or a person and a day, by how far apart their stations are.',
  sections: [
    {
      heading: 'What it is',
      paras: [
        'Sukuyō gives every birth date one of 27 stations. They carry the names of the 27 star groups the Moon passes through in a month, but they are counted from the old Japanese calendar, so nobody has to look at the sky and no birth time is needed.',
        'People use it mostly for two things: to see what kind of tie two people have, and to see what a day is good for.',
      ],
    },
    {
      heading: 'Where it comes from',
      paras: [
        'The 27 star groups are Indian. A Buddhist monk, Amoghavajra (不空), put a book about them into Chinese in 759. It is called the Sukuyō-kyō in Japanese (宿曜経), and Kūkai is said to have brought it to Japan in 806.',
        'Monks of the esoteric Buddhist schools practised it, and it had a strong place at the Japanese court from the 10th to the 14th century. The ties between two people that websites show today come from the book itself.',
      ],
    },
    {
      heading: 'Not the same as the Indian stars',
      term: 'नक्षत्र, nakshatra',
      paras: [
        'Indian astrology uses the same 27 names and looks at where the Moon really was, to the minute. Sukuyō goes by the date in the old calendar, with a table. The two seldom agree: in 1,993 births from 1960 to 2019 they gave the same star about 3 times in 100. A different star on the Indian page is not a mistake.',
        'The Japanese almanac has another count, of 28 stations. It runs on without a break, while Sukuyō starts afresh every month. Both have a station called Ki (鬼宿), and it falls on different dates.',
      ],
    },
    {
      heading: 'How your station is found',
      paras: ['There are three steps.'],
      list: [
        'Turn the birth date, as it was in the town of birth, into the old Japanese calendar.',
        'Look up the station of the first day of that month. The table is printed by the National Astronomical Observatory of Japan.',
        'Go forward one station for each day of the month. A leap month uses the same row as the month it repeats.',
      ],
    },
    {
      heading: 'The seven kinds',
      paras: ['The book sorts the 27 stations into seven kinds. Two of their Chinese names are harsh, because the book was written for nobles choosing soldiers and servants. We use modern Japanese readings of them.'],
      list: [
        { lead: 'Steady', term: '畢 翼 斗 壁', text: 'Builds things that last.' },
        { lead: 'Gentle', term: '觜 角 房 奎', text: 'Brings people together.' },
        { lead: 'Sharp', term: '参 柳 心 尾', text: 'Breaks the mould and makes it again.' },
        { lead: 'Quick', term: '鬼 軫 胃 婁', text: 'Moves fast.' },
        { lead: 'Forceful', term: '星 張 箕 室', text: 'Pushes on to the goal.' },
        { lead: 'Light-footed', term: '井 亢 女 虚 危', text: 'Learns and travels.' },
        { lead: 'Firm and soft', term: '昴 氐', text: 'Can be either.' },
      ],
    },
    {
      heading: 'Two people',
      term: '三九の秘法, three times nine',
      paras: ['Count from your own station as the first, forward through all 27. Every ninth place starts a new round, and each place has a name. The name of the other person’s place says what they are to you, and yours says what you are to them.'],
      list: [
        { lead: 'Two of a kind', term: '命', text: 'The same station.' },
        { lead: 'A tie that feels old', term: '業胎', text: 'One gives and one leans.' },
        { lead: 'A pair who lift each other', term: '栄親', text: 'The pair people hope for.' },
        { lead: 'Easy and warm', term: '友衰', text: 'One of you may tire first.' },
        { lead: 'A strong pull', term: '安壊', text: 'One side tends to hold the lead.' },
        { lead: 'Different people, good team', term: '危成', text: 'Good partners in work.' },
      ],
    },
    {
      heading: 'An example',
      paras: [
        'Take someone born in Bangkok on 15 April 1994 and someone born in Tokyo on 20 August 1988. In the old calendar those are day 5 of month 3 and day 9 of month 7, which give the stations San (参) and Bi (尾).',
        'Count San as the first and go forward to Bi: it is the 14th place, called 危. Count from Bi round to San and it is the 15th, called 成. The two make a 危成 pair, different people who work well together. The shorter way between them is 13 stations, so they are far apart, and their lives may touch less often.',
        'The tie always has two sides. If you are 栄 to someone, they are 親 to you. 友 goes with 衰, 安 with 壊, 危 with 成, and 業 with 胎.',
      ],
    },
    {
      heading: 'Near and far',
      paras: ['Teachers also look at the distance, which is the shorter way round between the two stations. One to four stations is near, five to eight is the middle, and ten to thirteen is far. Distance says how often two lives touch. A near tie is not better than a far one. Two people of the same station, or nine stations apart, have no distance.'],
    },
    {
      heading: 'Your days',
      paras: [
        'The same count works for a day: find the day’s station and count to it from yours. The book then says what the day is for, such as travel, study or friends, and which days to keep quiet. It also lists what each station’s day is good for, whoever you are.',
        'In some weeks teachers say good and bad days change places (凌犯期間). They depend on the weekday a month begins on.',
      ],
    },
    {
      heading: 'Where teachers and books differ',
      paras: [
        'The book has two parts, and they don’t always agree. On a 業 day the first part says all goes well, and the second says little gets done, so the app calls it an ordinary day. The two also disagree about haircuts on a Bō (昴) day, and there the app says nothing.',
        'The best-known printed edition also has a grid of days that counts 28 stations and doesn’t fit the book’s own example of a birth on the 5th of the 2nd month. The app uses the observatory’s month table, which does.',
        'The old text doesn’t say what to do in a leap month; using the row of the month it repeats is what most Japanese sites do. Some modern teachers have added personality types and nicknames of their own. Those belong to them and are not in the app.',
      ],
    },
    {
      heading: 'What it can and cannot tell you',
      paras: ['Sukuyō is an old belief and not a science. Everyone born on the same day has the same station. It names a kind of tie between two people, which is something to talk about. It is no reason to call off a wedding or end a friendship.'],
    },
    {
      heading: 'In Holy Moo',
      paras: [
        'The app follows the book’s own rules. It leaves out its lines on war, illness and burial and its insults, and shows the harsher characters only in small type. The points used to sort days are the app’s own, since the book gives words and no numbers. For matters the book doesn’t speak of, the art says so.',
        'If the old month turned within 20 minutes of midnight in Japan, calendars can differ, and the reading then shows both stations. The weeks when days change places are shown as a note and are not counted.',
        'In a combined answer Sukuyō stands with Nine Star Ki as one Japanese tradition, so Japan doesn’t get two votes. Life periods, lucky colours and the year ahead aren’t read from it.',
      ],
    },
  ],
  terms: [
    { term: '宿曜 (sukuyō)', plain: 'The name of the art', meaning: 'Stations and shining bodies: the 27 stations, with the Sun, Moon and planets.' },
    { term: '宿 (shuku)', plain: 'A moon station', meaning: 'One of the 27 star groups the Moon passes through in a month.' },
    { term: '本命宿 (honmei-shuku)', plain: 'Your station', meaning: 'The station of your birth date.' },
    { term: '三九の秘法 (sanku no hihō)', plain: 'Three rounds of nine', meaning: 'The count from your own station to another.' },
    { term: '近距離, 中距離, 遠距離', plain: 'Near, middle and far', meaning: 'How far apart two people’s stations are, by the shorter way round.' },
    { term: '宿曜経 (Sukuyō-kyō)', plain: 'The old book', meaning: 'The Buddhist text the art rests on.' },
    { term: '凌犯期間 (ryōhan kikan)', plain: 'Weeks to keep plans simple', meaning: 'Weeks when good and bad days are said to change places.' },
    { term: '鬼宿日 (kishuku-nichi)', plain: 'The 28-day lucky day', meaning: 'A lucky day in the Japanese almanac, from the other count of 28 stations.' },
  ],
  sources: [
    'The 宿曜経, Taishō canon no. 1299, translated by Amoghavajra in 759: the character of each station, the days and 三九の秘法',
    'National Astronomical Observatory of Japan, the month table of 二十七宿',
    'Stellica (stellica.jp), a modern Japanese guide, for the meaning of the six ties and the seven kinds',
    'divination.page and nakshatra.tokyo, for the weeks of 凌犯期間',
  ],
}
