import { getLang, type Lang } from '../i18n/lang.ts'
import { SYSTEMS_TH } from './systems.th.ts'
import type { ArtId } from '../arts/ids.ts'
import type { SystemInfo } from './systems.types.ts'

export type { SystemInfo } from './systems.types.ts'

export const SYSTEMS: SystemInfo[] = [
  {
    id: 'bazi',
    name: 'Bazi',
    native: '八字 · Four Pillars of Destiny',
    ready: true,
    origin: 'China. Grew out of Tang dynasty fate calculation (Li Xuzhong, 8th century) and took its modern form under Xu Ziping in the Song dynasty (10th century), which is why it is also called Ziping astrology. Still the main fate system used across China, Hong Kong, Taiwan, Singapore and Malaysia.',
    how: 'Your birth year, month, day and two-hour period are each written as a pair of Chinese characters, eight in all. Every character belongs to one of five elements: wood, fire, earth, metal or water. The reading weighs how the others help or tire the element of your birth day, which stands for you.',
    goodAt: [
      'Character and inner drives, in great detail',
      'Timing: how each ten-year stretch and each year is likely to go',
      'Practical guidance: elements that help you, with colours, directions and kinds of work',
      'Picking good days, through the Chinese almanac',
    ],
    limits: [
      'The year starts around 4 February, not 1 January, because it follows the sun',
      'The hour part changes every two hours, so a wrong birth time can change the reading',
      'Teachers disagree on fine points, such as which day 23:00 belongs to',
    ],
    needs: 'Date and time of birth, birth place for the time zone, and gender for the ten-year stretches.',
  },
  {
    id: 'thai',
    name: 'Thai astrology',
    native: 'โหราศาสตร์ไทย',
    ready: true,
    origin: 'Thailand. Came from Indian Jyotish through Khmer and Mon courts and was adapted at the Ayutthaya and Rattanakosin courts, where court astrologers (โหรหลวง) set royal ceremonies. Still used across Thailand for names, weddings, ordinations and house moves.',
    how: 'The planets are placed among the stars at the moment you were born. The sign rising in the east then (ลัคนา) decides which planet looks after which part of your life. The weekday you were born on gives each planet a second job (ทักษา), which is where your lucky colours come from.',
    goodAt: [
      'Lucky colours and directions from your birth weekday',
      'Life chapters that show what each stage is about (มหาทักษา)',
      'Choosing good days and times (ฤกษ์)',
      'Fits Thai customs and the temple calendar',
    ],
    limits: [
      'Teachers disagree on the exact star positions, so two readers can give different charts',
      'Many rules are taught by teachers rather than written down in one standard',
      'Most material is in Thai only',
    ],
    needs: 'Date, time and place of birth.',
  },
  {
    id: 'western',
    name: 'Western astrology',
    native: 'Your birth chart',
    ready: true,
    origin: 'Babylon and Hellenistic Egypt. Babylonian sky omens were joined with Greek geometry in Alexandria around the 2nd century BC; Ptolemy wrote it down in the Tetrabiblos (2nd century AD). Passed through Persian and Arabic scholars to medieval Europe, and revived as psychological astrology in the 20th century.',
    how: 'The Sun, Moon and planets are placed in the twelve star signs, counted from the first day of spring. The sign rising in the east when you were born shows how you come across, and it sets which part of life each planet affects. The angles between planets show which sides of you help each other and which pull apart.',
    goodAt: [
      'What drives you, how you feel and how you relate to people',
      'Exact planet positions, including the outer planets',
      'Timing, from where the planets are now compared with your chart',
      'What each year of your life is about, from one birthday to the next',
      'Far more modern writing in English than any other art here',
    ],
    limits: [
      'The signs have drifted about 24° from the star groups they are named after',
      'The parts of life need an accurate birth time and place',
      'Less of a practical "what to do" tradition than Bazi or Thai astrology',
    ],
    needs: 'Date, exact time and place of birth.',
  },
  {
    id: 'ninestar',
    name: 'Nine Star Ki',
    native: '九星気学 · Kyūsei Kigaku',
    ready: true,
    origin: 'Japan, from Chinese roots. Based on the Lo Shu magic square and the nine stars of Chinese Flying Star feng shui; Sonoda Shinjirō shaped it into Kyūsei Kigaku in the 1920s. Widely used in Japan for moving house, travel directions and timing.',
    how: 'Your birth year and month each give one of nine stars, linked to the eight trigrams and the five elements. Every year, month and day the stars move round the nine squares, which shows lucky and unlucky directions and times.',
    goodAt: [
      'Quick, clear character types from your birth date alone',
      'Which directions to move or travel in this year and month',
      'Relationship compatibility between stars',
      'The Japanese calendar of lucky days (六曜, such as 大安)',
    ],
    limits: [
      'Less detailed than Bazi, as it ignores the birth hour',
      'Year starts around 4 February, like Bazi',
      'The six-day 六曜 cycle is popular custom rather than deep theory',
    ],
    needs: 'Date of birth. Time and place are not needed.',
  },
  {
    id: 'saju',
    name: 'Korean Saju',
    native: '사주팔자 · 四柱八字',
    ready: true,
    origin: 'Korea, from Chinese Bazi. In the Joseon dynasty it was taught to court fortune-tellers and tested in a state exam (음양과). Today it is the most consulted fortune system in Korea, from saju parlours (철학관) to phone apps, and is checked before weddings, house moves and the new year.',
    how: 'It uses the same eight characters as Bazi, taken from your birth year, month, day and hour, but reads them the Korean way. Each character plays a part in your life, such as money, work or support. The reading then looks for the one element that helps you most (용신), by checking how strong your own element is and how hot or cold your chart is.',
    goodAt: [
      'A detailed, practical reading of character, work, money and marriage',
      'Timing: ten-year stretches (대운), each year (세운) and the three careful years Koreans still watch (삼재)',
      'The Korean calendar: moon dates, lucky days for moving house (손 없는 날) and holidays',
      'Lucky elements, colours and directions, from the element that helps you most',
    ],
    limits: [
      'Needs an accurate birth time, as Bazi does',
      'Teachers disagree on some of the extra stars and on how to find your helpful element; this app follows the mainstream school (자평)',
      'Korean apps count ages in two ways, which can confuse',
    ],
    needs: 'Date and time of birth, birth place (Korean readers count the time by the sun where you were born), and gender for the ten-year stretches.',
  },
  {
    id: 'numerology',
    name: 'Numerology',
    native: 'Pythagorean · Chaldean · เลขศาสตร์',
    ready: true,
    origin: 'Greece and Babylon. The idea that numbers carry meaning goes back to Pythagoras (6th century BC); the letter values used today were set out in the early 20th century by L. Dow Balliett and refined by Hans Decoz. The older Chaldean system was made famous by the palmist Cheiro in the 1920s. Thailand has its own popular number lore, เลขศาสตร์, used for names, phone numbers and car plates.',
    how: 'Your birth date and the letters of your full birth name are turned into numbers and added until one digit is left (11, 22 and 33 are kept as master numbers). Each number from 1 to 9 has a character, and yearly, monthly and daily cycles show the timing.',
    goodAt: [
      'A clear, memorable picture of character and purpose',
      'Yearly timing through the nine-year Personal Year cycle',
      'Choosing or checking names, phone numbers and car plates (Thai เลขศาสตร์)',
      'Works without a birth time',
    ],
    limits: [
      'Depends on the exact spelling of the birth name, and Thai names have to be romanised',
      'Schools differ on small rules, such as when Y is a vowel',
      'Says little about the outer events of life compared with astrology',
    ],
    needs: 'Date of birth and the full name at birth. A Thai-script name is optional.',
  },
  {
    id: 'flyingstars',
    name: 'Feng shui Flying Stars',
    native: '玄空飛星 · Xuan Kong',
    ready: true,
    origin: 'China. Grew from the Lo Shu square and the Yellow River map; Jiang Dahong wrote down Xuan Kong in the 17th century, and Shen Zhurong\'s school (沈氏玄空, about 1900) gave the method most teachers use today. The Eight Mansions school (八宅) that gives your Gua number is older and simpler, and the two are often used together.',
    how: 'The way a home faces and the twenty-year period it was built or moved into decide how each part of the home does: some parts are good for people and health, some for money. Each year and month shifts the picture a little. Your birth year and sex also give you a Gua number, with four good and four bad directions of your own.',
    goodAt: [
      'Which room suits sleep, work or the front door, and which to keep quiet',
      'Seeing how each year and month changes a home, and where not to renovate',
      'Simple personal directions for your desk and bed from your Gua number',
      'Choosing days to move, renovate or start work with the Tong Shu almanac',
    ],
    limits: [
      'Needs an accurate compass reading of the way the home faces, and the right period',
      'Teachers disagree on some cases, such as homes that face between two directions, and flats',
      'Says nothing about the land outside unless you look at it yourself',
    ],
    needs: 'Date of birth and sex for your own directions. For a home, the way it faces in compass degrees and the year it was built or moved into.',
  },
  {
    id: 'ziwei',
    name: 'Zi Wei Dou Shu',
    native: '紫微斗數 · Purple Star',
    ready: true,
    origin: 'China. Traditionally credited to the Taoist Chen Tuan (陳摶) in the 10th century and written down in the Ming dynasty book 紫微斗數全書. It spread through Taiwan and Hong Kong in the 20th century and is now, with Bazi, the most used Chinese birth chart.',
    how: 'Your birth date in the Chinese moon calendar and your two-hour period place over 100 stars, led by the Purple Star (紫微), in twelve boxes. Each box is one area of life, such as work, money or marriage. Four of the stars bring gain, power, fame or an obstacle, and the focus moves round the boxes every ten years and every year.',
    goodAt: [
      'A detailed picture of each area of life, box by box',
      'Relationships, work and money, each read on its own',
      'Timing through ten-year periods, years, months and days',
      'Star combinations with names of their own in the classical books (格局)',
    ],
    limits: [
      'Needs the birth time: a different two-hour period changes the whole chart',
      'The year starts at Chinese New Year, not 4 February',
      'Teachers disagree on some fine points, such as how bright a star is and what to do with leap months',
    ],
    needs: 'Date and time of birth, birth place for the time zone, and gender for the ten-year periods.',
  },
  {
    id: 'vedic',
    name: 'Indian astrology',
    native: 'ज्योतिष · Jyotish',
    ready: true,
    origin: 'India. In English it is often called Vedic astrology. It is rooted in the Vedanga Jyotisha (about 1000 BC) and shaped by Parashara’s Brihat Parashara Hora Shastra and Varahamihira’s Brihat Jataka (6th century AD). Still consulted across India and Nepal for marriages, naming, house moves and festivals.',
    how: 'The planets are placed among the stars at the moment you were born. The sign rising in the east then (lagna) sets out twelve parts of life. The group of stars the Moon was in (nakshatra, one of 27) decides the order and dates of your life chapters, each ruled by a planet.',
    goodAt: [
      'Timing: life chapters with dates, and smaller chapters inside them (dasha)',
      'Feelings and instincts, from the Moon and its stars',
      'Special strengths in a chart (yoga) and checks before marriage',
      'The Indian calendar: moon days, times of day to avoid and choosing good days',
    ],
    limits: [
      'Needs an accurate birth time: the rising sign changes about every two hours',
      'Teachers measure the stars from slightly different points; this app uses Lahiri, the Indian standard',
      'Some popular ideas, such as Kaal Sarp, are not in the main old textbook, and nobody has shown how old they are',
    ],
    needs: 'Date, time and place of birth.',
  },
  {
    id: 'sukuyo',
    name: 'Sukuyō moon stations',
    native: '宿曜占星術 · Sukuyō Senseijutsu',
    ready: true,
    origin: 'Japan, from India by way of China. The text it rests on (宿曜経) was put into Chinese in 759 by the monk Amoghavajra, and Kūkai is said to have brought it to Japan in 806. Buddhist monks practised it, and it had a strong place at the Japanese court from the 10th to the 14th century.',
    how: 'Every date has one of 27 moon stations, counted from the old Japanese calendar and not from the sky. Your birthday gives your own station. Counting from it to another person’s station, or to the station of a day, says what the two are to each other.',
    goodAt: [
      'Couples, friends and workmates: what kind of tie the two of you have, and one thing to do about it',
      'What each day is for you: travel, study, friends, big plans or rest',
      'A short portrait of your character, from your birth date alone',
    ],
    limits: [
      'It uses the same 27 star names as Indian astrology but counts them another way, so your star here is seldom your Indian one',
      'It says nothing about hours of the day or about years in your life',
      'Its picture of character is short, and was written for nobles 1,200 years ago',
    ],
    needs: 'Date of birth. Time and place are not needed.',
  },
  {
    id: 'mahabote',
    name: 'Burmese Mahabote',
    native: 'မဟာဘုတ် · Mahabote',
    ready: true,
    origin: 'Myanmar (Burma). A Buddhist Burmese tradition, credited to Jivaka, the Buddha’s physician. Nobody has shown how old its chart of seven houses is. The weekday planets and the rhymes about pairs of birth days that go with it were in print by 1882.',
    how: 'The Burmese year you were born in is divided by 7. What is left over says how the seven weekdays are placed in seven houses, and the house with your weekday in it is yours. The same sum with this year’s number gives your house for the year. Beside it, the Burmese calendar marks good days and slow days in each month.',
    goodAt: [
      'Which of seven kinds of people you are, from your birth date alone',
      'Good days for starting something, and days to go slowly, by the Burmese calendar',
      'What old Burmese rhymes say about two birth days, for a couple or for business partners',
    ],
    limits: [
      'There are seven answers for everyone, so it describes you in broad strokes',
      'It has little on money, love and family, and nothing on health, lucky colours, lucky numbers or single months',
      'It splits Wednesday at noon and Thai astrology splits it at 18:00, so your birth day can differ between the two',
      'No Burmese reader has checked it yet',
    ],
    needs: 'Date of birth. The time matters for people born on a Wednesday, just before sunrise, or on the last day of the Burmese New Year festival.',
  },
  {
    id: 'tibetan',
    name: 'Tibetan elements',
    native: 'འབྱུང་རྩིས · Jungtsi',
    ready: true,
    origin: 'Tibet, and also used in Bhutan and Mongolia. The five elements and twelve animals came from China, by Tibetan tradition in the 7th century, and the star calendar from India. The basic handbook, the White Beryl, is dated to 1687.',
    how: 'Your birth year gives an element to five parts of life: vitality, body and rest, work and goals, luck, and peace of mind. Each Tibetan year has five elements too, and comparing them shows where the year backs you and where to go gently. Days are read from a pair of elements in the Tibetan calendar and from your birth animal.',
    goodAt: [
      'How your drive, rest, work, luck and peace of mind stand this year',
      'Your good weekdays, and days that suit building, trips, business or meeting people',
      'Good directions for the year',
    ],
    limits: [
      'Everyone born in the same Tibetan year gets the same five results',
      'It has no rule for love, family, lucky colours, lucky numbers, good hours or single months',
      'The year turns at the Tibetan New Year, so your animal can differ from the Thai or Chinese one if you were born from January to early March',
      'No Tibetan astrologer has checked it',
    ],
    needs: 'Date of birth. The time matters only for a birth on Tibetan New Year’s Day.',
  },
  {
    id: 'javabali',
    name: 'Java and Bali day count',
    native: 'weton · dewasa',
    ready: true,
    origin: 'Java and Bali, two islands in Indonesia. Both use a five-day market week beside the seven-day one, and calendars there still print it. The lists of what each birth day means come from popular handbooks, and we couldn’t find the older text behind them.',
    how: 'The weekday and the market day of your birth make one of 35 pairs, and each island has a list of what people born on that pair are like. In Java a new day starts at sunset and in Bali at sunrise, so many people have a different day on each island. The values of the two days add up to a number that is used in sums, for a couple or for opening a business.',
    goodAt: [
      'Your birth day has a second name in Java and in Bali, and it comes round every 35 days',
      'What an old list from each island says about people born on your day',
      'Days for opening a business, and something for a couple to talk about',
    ],
    limits: [
      'It chooses days for opening a business and nothing else, by one village expert’s count. Bali’s own lists of days for each task aren’t in the app yet',
      'It has nothing on the year ahead, health, lucky colours or lucky numbers',
      'Java has several couple sums and they give different answers, so there is no score',
      'No Javanese or Balinese reader has checked it yet',
    ],
    needs: 'Date of birth. With the time and place the app can tell which side of sunset or sunrise you were born on.',
  },
]

export const systemInfo = (id: ArtId) => SYSTEMS.find((s) => s.id === id)!

/** An art's details in the reader's language: the Thai text over the English, with the same id and ready flag. */
export const systemText = (id: ArtId, lang: Lang = getLang()): SystemInfo => {
  const s = systemInfo(id)
  return lang === 'th' ? { ...s, ...SYSTEMS_TH[id] } : s
}

