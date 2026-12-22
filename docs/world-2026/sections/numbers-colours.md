# Lucky numbers, wallpaper colours and reminders, going west

> **Po's rule, 22 December 2026: nothing from the Abrahamic religions** (Christianity, Judaism, Islam and the faiths that grew from them). The exact words are in [world-expansion.md](../../world-expansion.md). This file follows it. What came out, and how 13 and 17 stay without it, is under [Left out by Po's rule](#left-out-by-pos-rule).

Research for J62, 22 December 2026. No app code was changed. It builds on [`fit.md`](fit.md), which already settled three things: numbers from elsewhere go in a separate part with no score, colours from peoples without an art are never called the person's luck, and saved choices must not suddenly bring new notices. The Thai colour table is covered in part 10 of [`core/thai.md`](../core/thai.md).

**How to read the sources.** A plain link is a page or book I opened. *(extract)* means I only saw it quoted in a search result, usually because the page refused me. The Thai wording is a finished draft, but nobody else has read it. My translations from Italian, Spanish, Portuguese, German and Japanese need a second look before anything is quoted.

## The short version

| Part | Ready | Main point |
|---|---|---|
| Numbers | 7 notes; 6 can also appear beside a typed number | The two that affect daily life most are 13 (Britain, Ireland, the United States) and 17 (Italy). None changes the score |
| Colours | 4 week tables with exact rules, 5 festival and New Year sets, 5 pattern ideas | The Khmer table is a living custom close to the Thai one. The English and Persian ones suit people who follow the West |
| Reminders | Which days to send, which never to send | Nothing unlucky is ever sent. One new kind is worth adding, once a year: your birthday year |

---

# Part 1. Numbers

## What the checker does now

`src/sections/names/check.ts` scores phones, plates, house numbers and bank accounts the Thai way. Signs already has 13 with Friday the 13th (including Tuesday in Spain and Greece, and 17 in Italy), 4 in China, Japan and Korea, and 8 and 9 (`src/sections/signs/home.ts`). None of that reaches the checker, so part of this job is only linking to what exists.

**What the Thai lists already say about these numbers.** I ran the app's own tables. This decides where a note is useful and where it would confuse.

| Number | Thai pair | Thai total | A note from elsewhere says |
|---|---|---|---|
| 13 | weak | weak | Same direction |
| 17 | weak | weak | Same direction |
| 39 | good | mixed | **Opposite** in Afghanistan, same in Vietnam |
| 42 | good | good | **Opposite** in Japan |
| 49 | good | weak | **Opposite** in Japan |
| 79 | good | good | Same direction in Vietnam |
| 88 | mixed | mixed | Lucky in China; blocked on some plates in Germany |

Where the two disagree, the note has to say at once that the Thai result stands.

## How to build it

**Yes, these can be added as notes that don't change the score.**

1. A closed line under the result: "This number in other places" / "เลขนี้ในความเชื่อของที่อื่น". It opens the list below, which is the fifth part that `fit.md` asked for.
2. If the number matches an entry exactly, that one note stands first in the list. Show **one note at most** as the match. A people the person follows comes first.
3. For someone who follows only Thai, a matched note stays inside the closed line. Nobody should be told out of the blue that their number is bad in a country they will never drive in.
4. Every match ends the same way: "This doesn't change the Thai result." / "ไม่มีผลกับคะแนนแบบไทย"
5. No note on bank accounts, in Compare, on the share picture or in "What to change". `goodEndings` must never steer someone away from 42 because of Japan.

```ts
// src/sections/names/elsewhere.ts, data only
interface NumberElsewhere {
  id: string
  origins: OriginId[]            // from the regions file in fit.md
  numbers: string[]              // shown as the heading
  tone: 'good' | 'care' | 'info' // a word on screen, never colour alone
  match?: { house?: string[]; plate?: string[]; plateEnd?: string[]; phoneEnd?: string[] }
  text: Both
  since: Both
  sources: Source[]
}
```

**Matching must be exact, or people will be frightened for nothing.**

- `house`: the whole number on one side of the slash. 13 and 13/5 match. 113, 130 and a total of 13 don't.
- `plate`: all the digits after the letters. `plateEnd`: the last two of them.
- `phoneEnd`: the last digits, as many as the entry has. Never look inside a phone number, because any two-digit pair turns up somewhere in many numbers.
- Don't guess a floor from a flat number. The app isn't told the floor.

## The entries

"Strong" means it changes what offices, builders or buyers do. "Alive" means people know it, use it or joke about it.

| # | Number | People | How strong today | Since when | Phone | Plate | House or floor |
|---|---|---|---|---|---|---|---|
| 1 | **13** | Britain, Ireland, United States and much of Europe | **Strong** in buildings, weaker in daily life | Nobody can show where it began. In English print by the 1890s at the latest | Nothing found | Ireland changed its plates before 2013 | Some streets skip it; many towers have no 13th floor |
| 2 | **17** | Italy | **Strong** | Usually traced to Rome, as an explanation and not a proven date | Nothing found | Nothing found | Airline rows skipped |
| 3 | **39** | Kabul and other parts of Afghanistan | **Strong** when last reported, January 2021 | About 2011 | Avoided *(extract)* | Avoided; the government planned to withdraw them | Not checked |
| 4 | **42 and 49** at the end | Japan | **Strong**, by office practice | Long-standing; no year found | Nothing found | Not given out unless you ask | 4 and 49 are in Signs already |
| 5 | **6, 8, 9; 39 and 79** | Vietnam | **Strong**, with real money | No old source opened | Repeated 6, 8 or 9 sell for a lot | The same, and 39 or 79 | Nothing found |
| 6 | **520 and 1314** | China | Alive, romantic | Internet age | Endings | Endings | No |
| 7 | **88 and 18** | Germany | A matter of plate rules, not luck | After 1945 | A bad idea in a username | Blocked beside some letters, by state | No |

Entry 7 has no `match`. It stays in the list only.

### Texts, ready for the builder

**1. Thirteen (13)** · tone care · `house: ['13']`, `plate: ['13']`

> In Britain, Ireland and the United States, many people think 13 is unlucky. Nobody knows for sure how it began. Some streets go from 12 to 14, and many tall buildings have no 13th floor. In Italy and France 13 has also been a lucky number.
>
> ในอังกฤษ ไอร์แลนด์ และอเมริกา หลายคนถือว่าเลข 13 ไม่ดี ไม่มีใครรู้แน่ว่าเริ่มจากอะไร บางถนนข้ามจากบ้านเลขที่ 12 ไป 14 และหลายตึกไม่มีชั้น 13 แต่ที่อิตาลีกับฝรั่งเศสก็เคยใช้ 13 เป็นเลขนำโชค

- British homes numbered 13 were valued about 5,300 pounds under the average, and there were almost twice as many number 14s as 13s ([Rightmove](https://rightmove.co.uk/press-centre/?p=2843)). These are estimates made for a Friday the 13th press release, so don't turn them into house-price advice.
- In a 2007 poll, 13% of Americans said a room on the 13th floor would bother them and 87% said it wouldn't ([Gallup](https://news.gallup.com/poll/26887/thirteen-percent-americans-bothered-stay-hotels-13th-floor.aspx)).
- Ireland's plates began with the year, so 2013 cars would have started with 13. They got 131 and 132 instead ([Christian Science Monitor](https://csmonitor.com/Business/2013/0103/Did-you-buy-that-car-in-2013-Why-Ireland-changed-its-license-plates), a newspaper). The trade also wanted two sales seasons a year, so luck wasn't the only reason *(extract)*.
- Lucky in Italian football pools and on French postcards before the First World War ([Wikipedia](https://en.wikipedia.org/wiki/13_(number)), which also shows that the story about Hammurabi's law code is a myth).
- The bad date is Friday in Britain and the United States but Tuesday in Greece, Mexico and Spain ([AP](https://www.ksl.com/article/29323131)), and in Argentina too ([La Nación](https://www.lanacion.com.ar/lifestyle/por-que-el-martes-13-se-cree-que-trae-mala-suerte-nid13082024/)). Signs already has Spain and Greece: **add Latin America to that line**. Tuesday can be explained as the day of Mars, the Roman god of war *(extract)*.

**2. Seventeen (17)** · tone care · `house: ['17']`, `plate: ['17']`

> In Italy the number to avoid is 17. In Roman numerals it is XVII, and the letters can be moved to make VIXI, Latin for "I have lived". Lufthansa has left rows 13 and 17 off its planes.
>
> ที่อิตาลี เลขที่คนเลี่ยงคือ 17 เพราะเลขโรมัน XVII สลับตัวเป็นคำละตินว่า VIXI แปลว่า “ฉันได้ใช้ชีวิตมาแล้ว” สายการบินลุฟท์ฮันซ่าเคยบอกว่าไม่มีที่นั่งแถว 13 กับ 17

- [Geopop](https://www.geopop.it/venerdi-17-superstione-italiana-origini-significato-storia/) for Italy, [Euronews](https://www.euronews.com/travel/2023/03/21/which-airlines-skip-row-13-and-where-does-the-superstition-come-from) for the airline, which said so in 2017. Some of its planes may still have the rows *(extract)*.
- The airline is quoted as saying 17 is unlucky in Brazil too *(extract)*. A search in Portuguese found nothing to back that up, so it isn't in the text.
- XVII and VIXI are the point of the story, so they stay in Latin letters in the Thai.

**3. Thirty-nine (39)** · tone care · `plateEnd: ['39']`

> In Kabul, 39 is a number many drivers refuse, because people use it as an insult. In Thailand and Vietnam the same number is a good one.
>
> ที่คาบูล ประเทศอัฟกานิสถาน คนขับรถหลายคนไม่เอาเลข 39 เพราะคนใช้ล้อกันในทางไม่ดี แต่เลขเดียวกันนี้ที่ไทยกับเวียดนามถือว่าดี

- [RFE/RL](https://www.rferl.org/a/afghanistan-number-39-pimping-license-plates-retired/31046973.html): drivers paid bribes to avoid it, and the vice-president said the plates would go. NPR, Reuters and AFP reported it in 2011 *(extracts)*.
- The page says **why** it is an insult. The app shouldn't, by part 2 of the culture check. It is street talk about cars and has nothing to do with religion.
- As a match, show it only to someone who follows Afghanistan or Persia. For everyone else 39 matches Vietnam's entry.

**4. Forty-two and forty-nine (42, 49)** · tone care · `plateEnd: ['42', '49']`

> In Japan, plates ending in 42 or 49 aren't given out unless the owner asks, because the numbers sound like unhappy words. Outside Japan this doesn't matter.
>
> ที่ญี่ปุ่น ทะเบียนรถที่ลงท้ายด้วย 42 หรือ 49 จะไม่ออกให้ถ้าเจ้าของไม่ได้ขอ เพราะอ่านแล้วเสียงคล้ายคำไม่ดี อยู่นอกญี่ปุ่นไม่ต้องกังวล

- [Kuruma News](https://kuruma-news.jp/post/716315), in Japanese.
- This is Asian, but the checker lacks it.

**5. Vietnam's 6, 8, 9, and 39 or 79** · tone good · `plateEnd: ['39', '79']`, `phoneEnd: ['39', '79']`

> In Vietnam, 6 stands for things going smoothly, 8 for wealth and 9 for lasting long. On car plates, 39 and 79 are named after Thần Tài, the god of wealth.
>
> ที่เวียดนาม เลข 6 คือราบรื่น 8 คือร่ำรวย 9 คือยั่งยืน ส่วนเลข 39 กับ 79 บนทะเบียนรถ คนเรียกตามชื่อเทพแห่งโชคลาภ

- The digits: [VnExpress](https://e.vnexpress.net/news/travel-life/why-vietnamese-are-paying-six-digits-for-mobile-numbers-3526851.html). The pairs: [Mytour](https://mytour.vn/en/blog/bai-viet/discovering-the-harmony-optimal-feng-shui-car-number-plates-for-luck-and-prosperity.html). The same Mytour page gives other meanings for the same pairs, so the pairs rest on one shaky source.
- A Taiwanese article says the pairs come from an underground lottery table *(extract)*. **Don't print that**, and don't print prices.

**6. 520 and 1314** · tone good · `phoneEnd` and `plate`: 520, 1314

> In China, 520 sounds like "I love you" and 1314 sounds like "for a whole lifetime". Couples like them in messages and on plates.
>
> ในภาษาจีน 520 ออกเสียงคล้าย “ฉันรักเธอ” และ 1314 คล้าย “ตลอดชีวิต” คู่รักจึงชอบใช้ในข้อความและบนทะเบียนรถ

- [That's](https://www.thatsmags.com/gba/post/38639/explainer-chinese-numbers-that-speak-romance) *(extract; the page didn't load)*, and several language sites say the same. **Open one source before building.**

**7. 88 and 18 in Germany** · tone info · list only

> 88 is lucky in China. In Germany, extremists have used 88 and 18 as codes, and some states won't put them on a plate beside certain letters. If you live there, choose another number.
>
> เลข 88 ที่จีนถือว่าเป็นเลขดี แต่ที่เยอรมนีกลุ่มหัวรุนแรงเคยใช้ 88 กับ 18 เป็นรหัส บางรัฐจึงไม่ให้ใช้คู่กับตัวอักษรบางตัวบนทะเบียนรถ ถ้าอยู่ที่นั่นเลือกเลขอื่นดีกว่า

- [Berlin](https://berlin.de/en/news/7381496-5559700-senat-gesperrte-autokennzeichen-in-berli.en.html) (its list) and [Auto Bild](https://www.autobild.de/artikel/nazi-codes-auf-nummernschildern-diese-kennzeichen-sind-tabu-28953333.html). Lists differ by state.
- It isn't a belief about luck, but someone who loves 88 and lives in Germany would want to be told.

### Three that belong on other pages

| Custom | Where | What to say |
|---|---|---|
| **Stairs in the Philippines, "oro, plata, mata"** | **Lucky home** | Filipinos count the steps from the bottom, gold, silver, bad luck, and avoid a number that divides by three ([Bria Homes](https://www.bria.com.ph/?p=67462), a builder). The Thai rule asks for an odd number, and the two can clash: 9 steps are fine in Thailand |
| **Flowers in Russia** | **Signs**, gifts | An odd number for a happy day; an even number is for funerals. [Moscow Times](https://themoscowtimes.com/2015/06/09/11-russian-superstitions-because-we-were-scared-to-do-13-a47241). Useful for anyone bringing flowers |
| **One rupee extra in India** | **Signs**, gifts | Give 101 or 501, so the sum doesn't end in zero. [The Tribune](https://www.tribuneindia.com/news/lifestyle/7-reasons-why-indians-add-one-rupee-in-money-gifting-599818). The reasons people give differ |

### Looked for, and not worth an entry

- **Seven.** The favourite in an online survey of about 44,000 people run by the British writer Alex Bellos in 2014 *(extract)*. One friendly line in the list is enough: "Seven is many people's favourite number." If anyone asks why, the seven planets of the old astrologers explain it without religion. The Thai house list calls 7 "uphill", so never set the line beside a result.
- **Nine for Turks and Mongols.** Gifts to the great khans came in nines ([a scanned history](https://jainqq.org/explore/032503/156) quoting Marco Polo). I found no evidence that it governs phone numbers or plates today. One line in the list at most.
- **Nine in Burma.** General Ne Win thought nine was lucky, and new 45 and 90 kyat notes followed his cancelling of the old money in 1987 ([Global Voices](https://globalvoices.org/2009/03/07/myanmar-withdrawal-of-currency-notes-in-1987/)). People lost their savings. Leave out.
- **Four for the Igbo.** A kola nut with four lobes stands for the four market days ([BusinessDay](https://businessday.ng/bd-weekender/article/why-kolanuts-are-not-grown-in-igboland-but-cherished-by-igbos/)). It is about sharing the nut, not about phones or houses.
- **Four for Hawaiians.** Four great gods, and counting in fours ([Images of Old Hawaiʻi](https://imagesofoldhawaii.com/ha)). Holy, and nothing says "lucky". Leave out.
- **Maya and Andes.** The Maya expert says to keep the day numbers away from this page. No rule was found for the Andes.
- **The Middle East, Africa and the Pacific have no entry.** What I found in the Middle East and North Africa rests on religion, and nothing I found further south or in the Pacific is used for a phone, plate or house. Better empty than weak.
- **Madagascar's 8 as "enemy"**: no source found. **Kazakh 777 plates**: the articles call it status, not luck. **24 in Brazil** and **250 in China** are insults. **Naples dream numbers** are lottery.
- **Any claim that Friday the 13th is truly riskier.** The studies contradict each other *(extracts)*.

---

# Part 2. Colours for the wallpaper

## The rule for this part

`src/pages/wallpaper/colours.ts` offers only colours the person's own arts call lucky. Keep that list exactly as it is, and add a **second group in the same menu**: "Colours of the week" and "Colours of a festival" / "สีประจำวันของที่อื่น" and "สีของเทศกาล". Neither claims to be the person's luck. Neither needs a birth date, so the page would also work for someone who hasn't filled one in, and for someone who chose only Korean.

```ts
// src/pages/wallpaper/sets.ts, data only
interface ColourSet {
  id: string
  kind: 'week' | 'festival'
  origins: OriginId[]
  names: Both
  week?: Swatch[][]   // 0 Sunday to 6 Saturday
  colours?: Swatch[]
  note: Both          // one line: whose, and custom or story
  sources: Source[]
}
```

For a week set, the picture starts on today's weekday and the person can pick another. It isn't "your birth day's colour": none of these four sources says so.

## The four week tables

I ran most of the shades below through `paintOf`. Black and the Khmer dark purple give a dark picture; the others I ran give a soft light one, and white still shows.

### A. Khmer colours of the day (ពណ៌ប្រចាំថ្ងៃ)

A living custom: the traditional cloth in the colour of the day. Thai: สีประจำวันของชาวเขมร. The Khmer name is my proposal and unchecked; the colour words are from the first source.

| Day | Khmer | English | Thai | Shade |
|---|---|---|---|---|
| Sunday | ក្រហម | red | แดง | `#c8312b` |
| Monday | លឿងទុំ | dark yellow | เหลืองเข้ม | `#e0962b` |
| Tuesday | ស្វាយ | purple | ม่วง | `#6b3fa0` |
| Wednesday | ស៊ីលៀប | light green | เขียวอ่อน | `#a9c46c` |
| Thursday | បៃតង | green | เขียว | `#2f8a4f` |
| Friday | ខៀវ | blue | น้ำเงิน | `#2f5fa0` |
| Saturday | ព្រីងទុំ | dark purple, like a ripe java plum | ม่วงลูกหว้า | `#4e2a59` |

Two pages agree: [Phoenix Voyages](https://phoenixvoyages.com/?p=1136), which has the Khmer names, and [a Cambodian blog](https://beautifulplacecambodia.blogspot.com/2019/10). The first one's running text calls Saturday brown while its list says dark purple; follow the list. It also gives each day a meaning. Skip those: Saturday's is "sadness". Neither is a scholarly source, and I can't date the custom.

Never describe it as borrowed from Thailand, or the Thai one as borrowed from the Khmer. That is a sore argument between neighbours, and nothing here settles it.

### B. The Persian poem of the seven domes (هفت پیکر, *Haft Peykar*)

Nizami's poem of about 1197 retells the legend of Bahram, a Persian king from before Islam. He visits one of seven princesses each day, each under a dome in the colour of that day's planet. Thai: เจ็ดโดม เจ็ดสี จากบทกวีเปอร์เซีย. **A story, and say so.** Nothing in it tells the reader what to wear.

| Day | Planet | English | Thai | Shade |
|---|---|---|---|---|
| Saturday | Saturn | black | ดำ | `#1d1d22` |
| Sunday | Sun | yellow | เหลือง | `#e8c547` |
| Monday | Moon | green, "silvery-green" | เขียวเงิน | `#8fb59a` |
| Tuesday | Mars | red | แดง | `#c8312b` |
| Wednesday | Mercury | turquoise blue | ฟ้าเทอร์ควอยซ์ | `#35a7a5` |
| Thursday | Jupiter | sandalwood | น้ำตาลไม้จันทน์ | `#c9a27e` |
| Friday | Venus | white | ขาว | `#f4f1ea` |

Checked in C. E. Wilson's translation of 1924 ([scan](https://archive.org/details/in.ernet.dli.2015.500281), introduction page xix and the chapter headings) and against the table on [Wikipedia](https://en.wikipedia.org/wiki/Haft_Peykar), which also gives the date.

- **Why I think it passes Po's rule.** The king is pre-Islamic and the scheme is the seven planets, which Greek astrologers coloured long before. But the poet was a Muslim and the poem has religious passages. Use only the table and the note below, never verses or Sufi meanings. Po decides (question 1).
- Don't list the princesses' countries. Wikipedia puts China on Sunday and Byzantium on Thursday, but in Wilson's text Thursday's princess is the Chinese one.

> A Persian poem from about 1197 gives each day a planet and a colour. In the story, Monday is the green dome and Tuesday the red one.
>
> บทกวีเปอร์เซียราว ค.ศ. 1197 ให้แต่ละวันมีดาวและสีประจำ ในเรื่อง วันจันทร์เป็นโดมสีเขียว วันอังคารเป็นโดมสีแดง

### C. The English heralds' planets

In the 1500s and 1600s some English writers named the colours on a coat of arms after the planets. Thai: สีดาวบนตราประจำตระกูลอังกฤษ.

| Day, by its planet | Planet | Heralds' word | English | Thai | Shade |
|---|---|---|---|---|---|
| Sunday | Sun | Or | gold | ทอง | `#e0a52b` |
| Monday | Moon | Argent | silver | เงิน | `#b8bcc4` |
| Tuesday | Mars | Gules | red | แดง | `#c8312b` |
| Wednesday | Mercury | Purpure | purple | ม่วง | `#6b3fa0` |
| Thursday | Jupiter | Azure | blue | น้ำเงิน | `#2f5fa0` |
| Friday | Venus | Vert | green | เขียว | `#2f8a4f` |
| Saturday | Saturn | Sable | black | ดำ | `#1d1d22` |

The colours and planets are in [Parker's glossary of heraldry](https://drawshield.net/reference/parker/t/tincture.html). Parker calls the habit whimsical and says such schemes were never much used, so the note should be light: "Some heralds played this game." He says that John Ferne in 1586 listed both "by planets" and "by the days of the week" as ways to name colours. **Joining the two through each day's planet is our step.**

This is the best table for someone who follows the West: a full set of clear colours with no religion in it.

### D. Navratri's nine colours (नवरात्रि)

Women in Mumbai, Maharashtra and Gujarat dress in the day's colour through the nine nights. It is modern: the editor of *Maharashtra Times* told a writer that his newspaper started it to win readers ([The Quint](https://www.thequint.com/voices/blogs/ladies-a-marketing-gimmick-controls-your-clothes-during-navratri-maharashtra-times)), in 2003 by most accounts *(extract)*.

| Weekday | Colour | Thai | Shade |
|---|---|---|---|
| Sunday | orange | ส้ม | `#e0822b` |
| Monday | white | ขาว | `#f4f1ea` |
| Tuesday | red | แดง | `#c8312b` |
| Wednesday | royal blue | น้ำเงินสด | `#2f5fa0` |
| Thursday | yellow | เหลือง | `#e8c547` |
| Friday | green | เขียว | `#2f8a4f` |
| Saturday | grey | เทา | `#8b8d94` |

The first seven days follow the weekday in all three years I looked at on Drik Panchang ([2027](https://www.drikpanchang.com/navratri/colors/navratri-nine-colors.html?year=2027), [2028](https://www.drikpanchang.com/navratri/colors/navratri-nine-colors.html?year=2028), 2029). Days 8 and 9 change: pink and purple in 2027, pink and sky blue in 2028, peacock green and pink in 2029. **Don't guess them.** Offer seven, or type in the last two from that page each year.

Offer it only around the festival, beside the Navratri entry the app has. Don't mix it with the Indian planet colours in `src/arts/vedic/lucky.ts`, which differ.

## Side by side with the Thai colours

| Day | Thai (app) | Khmer | Persian poem | English heralds | Indian planets (app) |
|---|---|---|---|---|---|
| Sunday | red | red | yellow | gold | orange, copper red |
| Monday | yellow, cream | dark yellow | green | silver | white, silver |
| Tuesday | pink | purple | red | red | red |
| Wednesday | green (night: grey) | light green | turquoise | purple | green |
| Thursday | orange | green | sandalwood | blue | yellow |
| Friday | light blue | blue | white | green | white, pale pink |
| Saturday | purple | dark purple | black | black | black, dark blue |

- **Nearest to Thai: Khmer.** Five days are the same colour or a neighbouring shade. Tuesday and Thursday differ.
- **No day has the same colour in all five.**
- **Where they clash with ทักษา.** A colour in these lists may be the reader's own กาลกิณี colour. Blue is Friday's colour for the Khmer and the one to avoid for a Thai born on Sunday. For anyone who follows Thai, add one line under the swatches and leave the choice to them:

  > In the Thai way, blue is the colour you skip. This picture follows the Khmer way.
  >
  > แบบไทย สีฟ้าเป็นสีที่คุณเลี่ยง ส่วนภาพนี้ใช้สีตามแบบเขมร

  The check has to go by colour family, since the shades differ: red Sun, yellow or cream Moon, pink Mars, green Mercury, orange or light brown Jupiter, any blue Venus, purple or black Saturn, grey Rahu. `core/thai.md` lists black under both Saturn and Rahu; I would take Saturn. That file is also adding shades to the Thai swatches, so build the family list there once.

## Older lists, for the "Details" fold

Two astrologers whose books I opened. Both write as astrologers, about planets and nothing else in these passages. They aren't separate wallpapers, because their words are too vague to paint.

| Planet and its day | Vettius Valens, Greek, 2nd century AD | al-Biruni, from Khwarezm, 1029 |
|---|---|---|
| Sun, Sunday | yellowish | shining reddish yellow |
| Moon, Monday | green | blue and white, or a deep colour with some reddish yellow |
| Mars, Tuesday | red | dark red |
| Mercury, Wednesday | blue | sky blue mixed with a darker colour |
| Jupiter, Thursday | grey, close to white | dust colour, white mixed with yellow and brown |
| Venus, Friday | white | pure white leaning to straw, or greenish |
| Saturn, Saturday | like castor, a dark brown; "black" in a later chapter | jet black |

[Valens, book I, chapter 1, and book VI, chapter 3](https://archive.org/details/valens-anthologies-annotated), Mark Riley's translation; [al-Biruni, *Book of Instruction*, sections 401 and 404](https://archive.org/details/albirunibookofinstruction), Wright's translation. Al-Biruni names the weekdays himself. Valens doesn't in these passages.

- These lie close to Nizami's domes, a thousand years after Valens: yellow Sun, green Moon, red Mars, blue Mercury, white Venus, dark Saturn. That is worth one sentence in an article. Don't claim that one copied the other.
- Valens contradicts himself. In book VI Mars is orange, Mercury a pale yellowish green and Venus changeable. Ptolemy, also 2nd century, links [white with Jupiter and yellow with Venus](http://penelope.uchicago.edu/Thayer/E/Roman/Texts/Ptolemy/Tetrabiblos/2B*.html), in a passage about eclipses.
- **Something for the Western art.** The app gives Mercury dove grey and dull yellow. Valens says blue, al-Biruni sky blue, and chapter 14 of an abridged Lilly says "sky colour, or blueish" ([PDF](https://www.globalgreyebooks.com/ebooks/william-lilly_introduction-to-astrology.pdf)). Adding a sky blue to `W_COLOURS.Mercury` looks right. It would change some people's lucky colours, so the astrology expert should decide.

## Festival and New Year sets

Label each "colours of the festival" / "สีของเทศกาล". Only colours, never holy figures.

| Set | People | Colours and shades | Rests on | Ready? |
|---|---|---|---|---|
| **March thread** | Bulgarians, Romanians, Moldovans, Macedonians, Greeks | red `#c8312b`, white `#f4f1ea` | [Wikipedia](https://en.wikipedia.org/wiki/Martenitsa); the festival is source-checked in the gaps file. A spring custom about the weather and good health, with no church in it. **The best of all: one custom, two colours, one date (1 March)** | Yes |
| **Yellow for the New Year** | Colombia, Ecuador, Venezuela, Chile, Mexico, Peru | yellow `#e8c547`, gold `#e0a52b` | [Global Voices](https://globalvoices.org/2022/12/29/welcome-the-new-year-with-these-joyful-traditions-from-latin-america/): sun, new start, money. It is about underwear; the app says "something yellow" | Yes |
| **Red for the New Year** | Spain; Italy *(extract)* | red `#c8312b` | Same page: love and passion | Yes |
| **White for the New Year** | Brazil | white `#f4f1ea`, pale blue `#bcd9ea` for the sea (ours) | [Correio Braziliense](https://www.correiobraziliense.com.br/mundo/2024/12/7023509-a-origem-dos-rituais-de-reveillon-do-brasil.html). It comes from the followers of the sea goddess Iemanjá, a Yoruba goddess, and the note must credit them | Yes. The festivals team should agree, because some of the groups who honour her also mix in Catholic saints |
| **Marigold** | India, Diwali | orange `#e0822b`, yellow `#e8c547` | [National Geographic](https://www.nationalgeographic.com/history/article/how-the-marigold-became-a-global-icon-from-mexico-to-india) | Yes |
| **Red and gold** | Chinese New Year | red `#c8312b`, gold `#e0a52b` | Several pages agree *(extract)* | Open one page first |
| **Round dots** | Philippines, New Year | any colours, with the Dots pattern | Dots look like coins *(extract)* | Open one page first |
| **Nowruz green** | Iran and its neighbours | sprout green `#a9c46c`, red `#c8312b` | I opened no source for the *colours* | Not yet |

**Wedding colours, for interest:** an old English and Irish rhyme says "married in blue, your love will be true" and warns off green. Irish schoolchildren wrote down many versions *(extracts, dúchas.ie)*. It could be a Signs entry with only the kind lines. It isn't for the wallpaper.

## Mourning colours

A wallpaper is private, so no colour has to be blocked. This matters for gifts and clothes, and for one kindness in the app: **don't call white or black "festive" for everybody.**

| Colour | Where it is worn for mourning | Source |
|---|---|---|
| Black | Britain, much of southern Europe, Mexico; Thailand *(extract)* | [Pitt Rivers Museum](https://web.prm.ox.ac.uk/bodyarts/index.php/body-arts-and-lifecycles/death.html) |
| White | East Asia, Cambodia; once, European queens | [Funeral Guide](https://www.funeralguide.net/blog/mourning-colours); Pitt Rivers for the queens |
| Red | South Africa, for those killed under apartheid. In China red is forbidden at a funeral | Funeral Guide |
| Dark blue, purple | Iran in the past, with black | *(extract)* |

Lists on the web add yellow for Egypt. I found nothing to support it.

## No table, and why

| Asked for | Answer |
|---|---|
| **Burmese** | The Mahabote expert found two lists that disagree and dropped them. I found nothing better |
| **Lao** | No list found in Lao or English. Don't reuse the Thai table under a Lao name |
| **Tibetan** | The elements have colours, but no rule for wearing them. Its `fit.md` keeps them off the wallpaper, and I agree. The prayer-flag colours belong to holy flags |
| **Jewish** | Out by Po's rule |
| **Harran's planet temples** | An old star religion, said to have coloured temples. No source opened |
| **Java's market days** | White, red, yellow, black, mixed: exact, but from Wikipedia alone. When the Java and Bali art is built it may show "the colour of your day", never "lucky" |
| **Colours of the orixás by weekday** | A living religion's own practice. Leave out |
| **Birth months** | I didn't look for old sources. Birthstone lists belong with Charms, not here |

## Patterns

`fit.md` asks for no holy writing or peoples' own patterns. "Free to use" here means that the idea is old and shared and **Holy Moo draws its own version**. Don't trace a museum piece or a brand's picture.

| Pattern | Why | Care |
|---|---|---|
| **Dots** / ลายจุด | Coins at a Filipino New Year; plain and pretty for everybody | None. The easiest: **do this first** |
| **Four-leaf clover** / ใบโคลเวอร์สี่แฉก | Luck in Britain and Ireland, in print in 1620 *(extract)*; see [Country Life](https://www.countrylife.co.uk/comment-opinion/curious-questions-why-are-four-leaf-clovers-lucky-224620) | Always four leaves. The three-leaf shamrock belongs to a saint's day |
| **Swallows** / นกนางแอ่น | Home and family in Portugal ([National Geographic](https://www.nationalgeographic.com/travel/article/heres-why-you-see-swallows-everywhere-in-portugal)); seeing one is a sign to take off the March thread | Don't copy Bordallo Pinheiro's ceramic bird, a well-known product |
| **Ladybirds** / เต่าทอง | Luck in Germany, for the seven spots ([NABU](https://www.nabu.de/natur-und-artenwissen/insekten/insektenportraets/der-siebenpunkt-marienkaefer-im-portraet)) | Seven spots. Don't explain the German or English name, which comes from Mary |
| **Eight-pointed star** / ดาวแปดแฉก | On old European knitting and on Middle Eastern tiles, so no one people owns it. The app's star has five points | Call it only that |

**The curved drop of paisley** (*boteh*) is Persian and Indian and has been printed everywhere since the 1800s ([RISD Museum](https://risdmuseum.org/node/1625291)). Harder to draw. Later, if at all.

**Never:** yantra, Buddha images, gods, Om, the wheel of dharma, any sign or writing of the Abrahamic religions, Adinkra, kente (Ghana protected the name in 2025 *(extract)*), Māori koru, tapa, Aboriginal dot painting, Native American designs, dreamcatchers and prayer flags. Keep Dots as plain rows, so that nobody takes them for Aboriginal painting.

---

# Part 3. Reminders

## How many come now

I ran `planNotices` for all of 2027, with Thai chosen and no birth date:

| Turned on | Notices in 2027 |
|---|---|
| Festivals, Thai only | 24 |
| Festivals, Western only | 29, before J67 takes any out |
| Festivals, all six cultures | 138 |
| Buddhist holy day | 50 |
| A good day coming, for any matter | 39 |
| Colour of the day | 365 |

Someone who follows everything already gets a festival notice more than twice a week. **The danger isn't too few days. It is that people switch it all off.**

## The rule

A day earns a notice if it passes all five:

1. It has an exact date, known in advance.
2. There is something pleasant to do or say, and knowing ahead helps.
3. It comes at most about once a month.
4. Nobody could be frightened by it.
5. It passes Po's rule on the Abrahamic religions.

## Worth it

**A. Festivals of a people the person follows.** No new kind: they come through "Festivals". From the source-checked list in [the gaps file](../gaps/festivals-places.md), these earn it best, going west and round. [`festivals.md`](festivals.md) has the last word on which are kept.

| Day | People | 2027 | What the notice is good for |
|---|---|---|---|
| Matariki | Māori | 25 June (holiday) | Remember someone |
| Galungan | Balinese Hindus | 13 January and 11 August | Know why Balinese friends are with their families |
| Losar | Tibetans | 7 February | Say "Tashi Delek" |
| Thingyan | Burma | mid-April | Greet elders |
| Nowruz | Iranians, Kurds, Afghans, peoples of Central Asia | 21 March | Wish friends a happy new year |
| Yalda night | Iran, Afghanistan | night of 21 December | Visit the oldest person in the family |
| March thread | Bulgaria, Romania, Moldova, North Macedonia | 1 March | Buy or make one in time |

- At two notices each, following one of these peoples adds two to four a year. Good.
- **Quiet days need other words.** "There is still time to get things ready" is wrong for Nyepi, a day of silence. Use the "nothing to prepare" mark from `fit.md`.
- For Yalda, print "the night of 21 December". Never "tonight".
- Provisional dates such as Thingyan and Khmer New Year: no notice until the government list is out. "About this time of year" festivals: never.
- **New Year in Ethiopia** (Enkutatash) falls on the church's calendar, so I left it off. The festivals team should decide.

**B. One new kind: "Your birthday year"**, `birthYear`. It comes from the approved year lord (`docs/world-2026/arts/yearlord/`). One notice a year, a week before the birthday, opening Year ahead:

> Your birthday is on 12 August. A new year of your own starts then. See what it is about.
>
> วันเกิดคุณคือ 12 สิงหาคม ปีใหม่ของคุณเริ่มวันนั้น มาดูกันว่าปีนี้เด่นเรื่องอะไร

Never name a planet, a "house" or a hard year in the notice. Send it only to people whose reading can be worked out. The Korean expert's idea of an older relative's lunar birthday could use the same line later.

**C. Your weton (Java), every 35 days: maybe.** Ten or eleven a year. That art's `fit.md` decides. If yes, it is its own switch, off, and never says the day is lucky. Skip the Balinese 210-day birthday: it calls for a ceremony the app can't help with.

## Only annoying, or worse

| Day | Why not |
|---|---|
| Friday 13, Tuesday 13, Friday 17 | Only a worry in your pocket. There are one, two and two of them in 2027. Signs explains them to people who look |
| Medieval unlucky dates; slow Burmese days; Tibetan careful years | Their own experts said no notices, and I agree |
| Northern Thai วันเสีย | Its expert found that a notice of the free days would come twice a week |
| New and full moon, Hawaiian and Baltic moon | Every few days, nothing to do. A mark on the calendar is enough |
| The person's Maya day | The Maya expert wants nothing sent, and Home shows it |
| Akwasidae, every 42 days | A royal day in Kumasi, not something to do at home |
| Weekday colours of other peoples | A second daily line. If someone follows Khmer and not Thai, the colour line could use table A one day, since it needs no birth date |
| Any new luck about something already checked, such as a phone number | Never |
| "You haven't opened the app" | Not a day anybody keeps |

## Three small repairs on the way

1. **Show the count.** If the choices make more than about 10 notices a month apart from the daily colour, say so on the page: "These choices bring about 12 reminders a month." / "ที่เลือกไว้จะมีแจ้งเตือนราวเดือนละ 12 ครั้ง". `planNotices` can count it already.
2. **Followed peoples start silent.** Ticking a people to read about them must not turn on their notices. Ask in place: "Remind me of their festivals too?" / "เตือนวันเทศกาลของเขาด้วยไหม"
3. **"Buddhist holy day" follows the Thai calendar.** Call it "Thai Buddhist holy day" / "วันพระไทย" once other Buddhist peoples are in the app.

Both sides of the app follow by themselves: `planNotices` feeds the Android notices and the web's calendar file. Nothing here needs a new Android version.

---

# Left out by Po's rule

**How 13 and 17 stay.** Both are avoided today by people of any faith or none, on floors, plates and plane seats.

- **13:** say that nobody knows for sure how it began, which is true, and describe what buildings and offices do. **Never give the usual religious stories** (a famous supper, the arrest of the Templars). If a reason is wanted, "one more than a dozen" is enough. Friday the 13th may be named as a date, without saying why Friday.
- **17:** the Roman numeral explains it by itself. Leave out "Friday the 17th" reasons, which are Christian.

| Taken out | Why |
|---|---|
| **666** | From the Bible |
| **18 (chai)** and gifts in multiples of 18 | Jewish, from Hebrew letters. So the only 18 left is the German plate code |
| **40** among Turks, Persians and Kazakhs | Older folk stories use it too, but today's customs and their explanations lean on the holy books |
| **5 and the open hand, and the counting customs of Morocco** | The hand is tied to Islam and Judaism, and the farmers' counting words are prayers |
| **786** | Stands for a verse of the Qur'an |
| **3 as the number of the Trinity** (Russia) | Christian |
| **13 as a lucky or grown-up number for Jews** | Jewish |
| **Jewish planet colours** (Ibn Ezra), **church season colours** (purple, white, red, green), and any colour "of" a saint or prophet | Religious |
| **Christmas red and green, St Patrick's green, the Day of the Dead's orange and purple** | Church days. The last has older Mexican roots, but it is kept on All Saints' and All Souls' days |
| **Nazar and hamsa as wallpaper patterns; crosses, stars, crescents, holy writing** | Religious, or tied to it |
| **Reminders for** Christmas, Easter, Lent, Ramadan, the two Eids, Passover, Shabbat, saints' and name days, fasts and prayer times | Religious |
| **Hıdırellez** (6 May), Timkat, St Sarah and other saints' feasts as reminders | Hıdırellez is a spring feast, but it is explained by two prophets |

**In the app today, for J67.** The 13 entry in Signs (`src/sections/signs/home.ts`, `number-thirteen`) says that 13 people at a table means one will die within the year. That line comes from the supper story, and part 2 of the culture check rules out death lines as well. Take it out and keep the rest.

---

# For the builder

| Order | Work | Size | Waits for |
|---|---|---|---|
| 1 | Wallpaper: Dots, then clover and swallows | Small | Nothing |
| 2 | Wallpaper: `sets.ts` with tables A and C, B if Po agrees, and the ready festival sets; the page works with no birth date | Small to medium | Region names (W2 to W5 in `fit.md`) |
| 3 | Numbers: `elsewhere.ts`, the closed line, the exact matches | Small to medium | The same |
| 4 | Signs: Latin America on the 13 line, the table line out, Russian flowers, the extra rupee. Lucky home: Filipino stairs | Small | J67 for the table line |
| 5 | Reminders: count shown, silent start for followed peoples, `birthYear` | Small | The year lord for the last |

**Tests.** 13 and 13/5 match; 113 and a phone with 13 in it don't. A matched note never changes `grade`, `score`, `weak` or `goodEndings`. No note for a bank account. Every week set has seven days. Every set and note has a source and both languages. No Thai text has English letters, apart from the Roman numerals in entry 2. A year of notices never holds the words unlucky, ไม่ดี or โชคร้าย.

**Still to check before release.** 520 and 1314, Chinese red and gold, and Filipino dots rest on extracts. The Khmer table needs a scholarly source. Nobody has looked at the new colour sets on a real phone.

# Only Po can decide

1. **The Persian poem's colours:** the king and the planets are older than Islam, but the poet was Muslim. Keep it or not? I would keep the table alone. If the answer is no, table C covers the West by itself.
2. **Germany's 88 and 18:** include the note or leave it out? I would include it, in the list only.
3. **Festival and poem colours on the lucky wallpaper page:** all right under their own heading, though they aren't the person's luck? I would say yes.
4. **"Your birthday year":** one new reminder a year. I recommend it.
