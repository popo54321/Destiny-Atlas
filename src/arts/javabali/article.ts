import type { Article } from '../../learn/types.ts'

export const javabali: Article = {
  id: 'javabali',
  name: 'Java and Bali day count',
  native: 'weton · dewasa',
  summary: 'Two islands in Indonesia count a five-day week beside the seven-day one. The two names of your birth day together make a pair that comes back every 35 days.',
  sections: [
    {
      heading: 'What it is',
      paras: [
        'In Java and in Bali every day has two names. One is its weekday, as everywhere. The other comes from a five-day week that once followed the village markets, and is still printed on calendars there. Put together they make a pair, such as Friday Legi.',
        'Seven and five make 35 pairs, so each pair comes back after 35 days. In Java the pair you were born on is called your weton. People look it up for what it says about character, for couples and for choosing a day to start something.',
        'Java and Bali are two islands and two peoples, and each has its own way of reading the days. The app keeps them on two tabs and never adds them up. Neither is the older or the purer form of the other.',
      ],
    },
    {
      heading: 'How the days are counted',
      term: 'pasaran, wuku',
      paras: [
        'The five market days follow each other without a break: Legi, Pahing, Pon, Wage and Kliwon. In Bali the first two are called Umanis and Paing. (Wage is said wah-geh.) No month or year ever interrupts them, so the count can be carried to any date.',
        'There is also a round of 30 weeks, each with a name. Thirty weeks are 210 days, and after that the whole pattern starts again. Bali uses this round for its temple festivals: Galungan comes every 210 days, always on a Wednesday in the eleventh week.',
        'Each weekday and each market day has a value, and the two values added give the day a number from 7 to 18. The number is used in the sums further down. Nothing says that it brings luck.',
      ],
      list: [
        { lead: 'Weekdays', text: 'Sunday 5, Monday 4, Tuesday 3, Wednesday 7, Thursday 8, Friday 6, Saturday 9.' },
        { lead: 'Market days', text: 'Legi 5, Pahing 9, Pon 7, Wage 4, Kliwon 8.' },
      ],
    },
    {
      heading: 'An example',
      paras: [
        'Indonesia declared its independence on 17 August 1945. Sukarno said afterwards that he had chosen the day, a Friday Legi. Friday has the value 6 and Legi 5, so its number is 11.',
        'The next Friday Legi came 35 days later, on 21 September 1945.',
      ],
    },
    {
      heading: 'Why you may have two birth days',
      paras: [
        'In Java a new day starts at sunset, and in Bali at sunrise. Somebody born at seven in the evening is already on the next day in Java. Somebody born at four in the morning is still on the day before in Bali. For births at any hour of the day, about half have two different days, and both answers are right.',
        'Sources from each island say when the day changes. We didn’t find one that works through a birth in the evening or before dawn, so using the sun at your birth place is our own step. Some families simply use the date on the birth certificate, and theirs may differ.',
        'With no birth time the app uses the date, and shows the other day you could have.',
      ],
    },
    {
      heading: 'What the old lists say',
      paras: [
        'Both islands have lists that describe people born on each of the 35 days. The Javanese one here is from an Indonesian newspaper page that draws on three books. The Balinese one is from a page that names a printed calendar by I Ketut Bangbang Gde Rawi. We read both in Indonesian and tell them in our own words.',
        'The two are alike on most days. They seem to come from one older text that we couldn’t find, so their agreement isn’t extra proof. Other Javanese and Balinese lists say different things about the same day.',
        'We softened harsh words. Lines about death, illness, crime and how men and women should behave are left out on every day.',
      ],
    },
    {
      heading: 'Two people',
      term: 'Pegat, Ratu, Jodho, Topo, Tinari, Padu, Sujanan, Pesthi',
      paras: [
        'For a couple, the numbers of both Javanese birth days are added and divided by 9. What is left over gives one of eight results. The table was copied from a villager’s handbook in Bojonegoro, East Java, by two researchers at Universitas Negeri Surabaya, and an Indonesian newspaper prints the same totals.',
        'Another way of counting, by 8, is just as common in Java. We compared every possible total and the two never give the same name. So the app shows no score, keeps the result out of the combined answer and adds a question for the two of you. Nobody should call off a wedding over a sum.',
        'Bali has a couple sum of its own. Its sources disagree about two of the five results, so it isn’t in the app. Many Javanese families choose a wedding date with yet another sum. Each village does it differently, and we don’t offer one.',
      ],
    },
    {
      heading: 'Choosing days',
      term: 'pancasuda, dewasa ayu',
      paras: [
        'For opening a business the app follows a village expert in Tlogorejo, near Malang in East Java. He divides the number of the day by 5. If the rest means clothing, food or luck, the day suits an opening. He also leaves out six days of the 210. He checks family dates too, which the app can’t do.',
        'Bali has long lists of days that suit or don’t suit each kind of task. A Balinese specialist looks at the week, the moon and the month together, and the moon and the month count for more. The app doesn’t choose days by those lists yet.',
        'What it does have from Bali is a count of your own. The number of your birth day is added to the number of the day and divided by 4, which gives a day to act, a day to go ahead, a day to take slowly or a quiet day. It comes from one modern Balinese book, and it never changes the mark of a day.',
      ],
    },
    {
      heading: 'What it can and cannot tell you',
      paras: [
        'The counting is exact, and we checked it against dates printed in Indonesia from 1945 to 2026. What the days mean is an old belief and not a science.',
        'We found no rule we could use for a whole year, for long periods of life, for health, or for lucky colours and numbers, so the app says nothing on those.',
        'Bali also has a beautiful painted star calendar with 35 signs. We don’t show the signs, because the lists we found give different names and we couldn’t translate them all with confidence.',
        'No Javanese or Balinese reader has checked this page yet.',
      ],
    },
    {
      heading: 'In Holy Moo',
      paras: [
        'Readings shows your day on each island, what each list says and when your day comes round again. The Calendar tab has a calendar with a tab for each island. The Balinese one shows the moon as the printed calendar counts it, from March 2010 to March 2030. That count can be a day away from the real moon.',
        'Good days answers for opening a business. Today names the day and, once you have added your birth details, gives your own count from Bali. When arts are combined, this one speaks only about opening a business, with half a voice.',
      ],
    },
  ],
  terms: [
    { term: 'weton', plain: 'Your birth day in Java', meaning: 'The weekday and the market day you were born on, taken together.' },
    { term: 'pasaran', plain: 'The five-day market week', meaning: 'Legi, Pahing, Pon, Wage and Kliwon, in that order.' },
    { term: 'neptu, urip', plain: 'The number of a day', meaning: 'The weekday’s value plus the market day’s, from 7 to 18. Neptu is the Javanese word and urip the Balinese one.' },
    { term: 'wuku', plain: 'One of 30 named weeks', meaning: 'Together they make the round of 210 days.' },
    { term: 'dewasa ayu', plain: 'A good day in Bali', meaning: 'A day that suits a certain task, chosen by a specialist.' },
    { term: 'pancasuda', plain: 'The sum for opening a business', meaning: 'The day’s number divided by 5, in Java.' },
    { term: 'taliwangke', plain: 'Six days left out', meaning: 'Six days of the 210 on which the village expert in Malang wouldn’t open a business.' },
    { term: 'otonan', plain: 'The day comes round in Bali', meaning: 'The ceremony Balinese Hindus hold when a birth day returns after 210 days.' },
    { term: 'purnama, tilem', plain: 'Full moon and new moon in Bali', meaning: 'As the printed calendar counts them.' },
  ],
  sources: [
    'Nachum Dershowitz and Edward M. Reingold, Calendrical Calculations, for the 210-day count, and the table on Wikipedia, Pawukon calendar',
    'detikJateng, the 35 birth days and the market days, October 2025, drawing on Primbon Praktis by Mama Flo and two other books, in Indonesian',
    'sayahindu.com, the 35 days in Bali, 2024, which names Kalender Bali by I Ketut Bangbang Gde Rawi, in Indonesian',
    'Alisa and Susilo, Universitas Negeri Surabaya, on the couple sum in Sidorejo, Bojonegoro, in Indonesian',
    'Iman and Ardhian, Jurnal Bahasa dan Sastra 13 (1), 2025, on the village of Tlogorejo, Malang, in Indonesian',
    'Suradarma and others, 2022, and Sukrawati and Putri, 2021, on the personal count in the book Wariga Belog, in Indonesian',
    'Pangalantaka, Puri Kauhan Ubud, 2023, on the Balinese moon calendar and the start of the day, in Indonesian',
  ],
}
