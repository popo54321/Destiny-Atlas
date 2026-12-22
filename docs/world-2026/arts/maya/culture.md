# Maya day count: culture and respect

Written 22 December 2026 for J52 and J61. I'm not Maya and don't speak for Maya people. No Maya person has read this file, `rules.md` or the present page. What follows comes from what Maya groups have published, and from studies that name the daykeepers they worked with.

**Verdict: fine to build, once the changes below are made.** `rules.md` already leaves out most of what could hurt a reader. The present page needs correcting even if the larger art is never built.

## 1. Must change before it is built

1. **The title.** Use "Maya day count (Cholq'ij)" and "ปฏิทินนับวันของชาวมายา (โชลกิฆ)". The present page has neither (part 4).
2. **The four lines** on illness and accidents (part 3).
3. **The mention of 2012** in the present "how it is counted" text (part 4).
4. **Four Thai day names.** กาเม is the word that opens the Buddhist precept on sexual misconduct, and อาฆ is the start of อาฆาต, "vengeful" (part 5).
5. **Two Thai headings** that read as "today" when they mean this Maya day (part 4).
6. **A love line and a family line that aren't fair to the sources.** Tz'i' must not have "jealousy" under Love. Ajmaq's "family forgives them" comes from a sentence about adultery (part 6).
7. **Proposal days:** leave Kame out, and say that a ceremonial guide leads the real custom (part 7).
8. **The credit "daykeepers in other towns add" is wrong.** One of those four daykeepers is from Zunil, the same town as the first list (part 8).
9. **The page has to say whose count this is**, and that no Maya reader has checked it (part 9).

## 2. What I opened

| Source | Read how | Used for |
|---|---|---|
| Komon Tohil's list, [English](https://maya.nmai.si.edu/sites/default/files/resources/The%20Meaning%20of%20the%20Days%20in%20the%20Maya%20Sacred%20Calendar.pdf) and [Spanish](https://maya.nmai.si.edu/sites/default/files/resources/Significado%20de%20los%20dias%20del%20calendario%20sagrado%20maya.pdf) | Both, in full | Every line on the present page |
| [Van den Akker's thesis](https://hdl.handle.net/1887/61632), pp. 32 to 38, 61, 62 and 239 to 245 | In full | Character, numbers, years |
| Tedlock, *El tiempo y los mayas del altiplano*, pp. 94 to 107 | The scan; pp. 96, 101 and 106 checked by eye | Proposals, Ajmaq, Kame |
| [Estrada Peña, 2013](https://www.mesoweb.com/Simposio/pdf/26/Estrada.2013.pdf), pp. 505 and 506 | Read | 9 B'atz' and 1 Ajmaq |
| [Statement of the Western People's Council](https://nisgua.org/?p=12418), 30 November 2012 | Read | Misuse of the calendar |
| [AFP report on Oxlajuj Ajpop](https://phys.org/news/2012-10-maya-demand-doomsday-myth.html), October 2012 | Read | The 2012 stories |
| [ALMG Sakapulteko calendar for 2026](https://almg.org.gt/wp-content/uploads/2026/03/Calendario-Maya-2026-CL-Sakapulteka.pdf) and the ALMG [calendar page](https://almg.org.gt/calendario/) | Seen | Spelling |
| [Ministry of Culture, 2016](https://mcd.gob.gt/wp-content/uploads/2017/02/Armonizacion-Maya.pdf), table of day names | Read | Spelling |

**What they say about outsiders.**

- The Western People's Council called on everyone "to not use the cycles of time marked by our calendar in a subjective, or apocalyptic way". It called the government's tourist shows of 2012 offensive to the Maya people. A character reading can be called subjective, so this counts against us, and no wording removes the objection.
- Felipe Gomez of Oxlajuj Ajpop spoke against "turning us into folklore-for-profit" (AFP).
- On the other side, Komon Tohil let the Smithsonian publish its list. Don Rigoberto Itzep has worked for about 30 years on Spanish wording, so that more people, Maya and not, can share the calendar (thesis, p. 35).

I found no Maya statement for or against an app like this. Finding none is not permission. The Smithsonian's permission is also not ours: the app may retell the list in its own words and link to it, but must not copy it or suggest that Komon Tohil or the Smithsonian approved the app.

## 3. The four lines on the present page: final text

These go in `tzolkinText.ts`. I checked each one against both versions of the Zunil list.

| Day | Now | Final English | Final Thai |
|---|---|---|---|
| **Iq'**, day | "ask for illness and trouble at home to blow away" | A day when people ask for trouble at home to blow away. | วันที่ผู้คนขอให้เรื่องวุ่นวายในบ้านผ่านไป |
| **Kan**, day | "to ask for strength, health and work" | A day of justice, truth and peace, when people ask for strength and for work. | วันของความยุติธรรม ความจริง และความสงบ ผู้คนขอความเข้มแข็งและขอเรื่องงาน |
| **Kame**, day | "shows both good and bad ahead, to ask to be kept from accidents" | A day that holds both good and bad, when people ask to be kept from bad choices. | วันที่มีทั้งเรื่องดีและเรื่องไม่ดี ผู้คนขอให้ไม่เลือกทางผิด |
| **Kej**, born | "strong, and rarely ill" | Stands up for others, and strong. A hot temper needs watching. | ชอบปกป้องคนอื่น เข้มแข็ง แต่ใจร้อนอยู่บ้าง |

Why these differ from the proposals in `rules.md`:

- **Kame.** "Wrong turns" sounds like driving. The list's own English is "bad choices". "Ahead" goes too: told to someone about their birth day, it sounds like an omen. The English list says "encompasses the good and the bad". The present Thai says "ขอให้เดินทางปลอดภัย", a safe journey, which is in neither version.
- **Kan and Kej in Thai.** แข็งแรง often means "in good health", so it would let the health line back in. เข้มแข็ง doesn't.
- **"When people ask"** tells the reader what is done. "A day to ask for" sounds like telling them to pray.

## 4. The rest of the present page

### Lines that need changing

| Where | Now | English | Thai | Why |
|---|---|---|---|---|
| Title | Your Maya day / วันเกิดแบบมายา | Maya day count (Cholq'ij) | ปฏิทินนับวันของชาวมายา (โชลกิฆ) | A condition of the culture check. In Thai, มายา alone means "illusion", so always write ชาวมายา |
| Note under it | The day you were born in the 260-day count kept in Guatemala | Your birth day in the 260-day count that Maya people in Guatemala use today | วันเกิดของเราในปฏิทิน 260 วันที่ชาวมายาในกัวเตมาลายังใช้อยู่ | Names the people |
| `day` | What the day is for / วันนี้เหมาะกับอะไร | What people do or ask for on this day | วันแบบนี้ผู้คนทำอะไรหรือขออะไร | วันนี้ reads as "today" |
| `born` | People born on it / คนที่เกิดวันนี้ | What daykeepers in Zunil say about people born on it | ผู้ดูแลปฏิทินเมืองซูนิลพูดถึงคนที่เกิดวันแบบนี้ว่า | The same slip in Thai. It also puts the credit beside the reading |
| `head`, Thai | วัน 2 เอ | 2 E · the road | วัน 2 เอ (ถนน) | On their own, เอ and ซี look like the letters A and C. Show the meaning beside all twenty names |
| `names`, Thai | The names are set inside a Thai sentence | K'iche': Kej · Yucatec Maya: Manik' | กิเช: Kej · มายายูกาตัน: Manik’ | A label, so English letters don't sit in a Thai sentence |
| `count` | "with 21 December 2012 as 4 Ajpu" | Dates are matched so that 18 January 2025 is 8 B'atz', the day it was celebrated in Guatemala. | แอปเทียบวันโดยให้วันที่ 18 มกราคม 2568 เป็นวัน 8 บัตซ์ ซึ่งเป็นวันที่กัวเตมาลาจัดพิธีจริง | 2012 has no place here, and the new date is one people kept. The app should still write the year through `yearIn` and `thaiYear` |
| `respect`, third line | A real reading comes from a daykeeper, who will ask about you as well as your date. | This is only an introduction. Daykeepers know much more about each day than a page like this can hold. | หน้านี้เป็นแค่การแนะนำเบื้องต้น ผู้ดูแลปฏิทินรู้เรื่องของแต่ละวันลึกกว่านี้มาก | The old line nudges people to go and get a reading. The new one follows the thesis, p. 239 |
| Tz'i', born, Thai | อาจหวงคนรักบ้าง | (unchanged) | ฉลาด แต่อาจขี้หวงบ้าง | The list says only "jealous". The Thai added a lover |
| Tijax, day | protection from harm | A day when people ask for protection from wrongdoing, for themselves and for everyone. | วันที่ผู้คนขอให้พ้นจากเรื่องไม่ถูกต้อง ทั้งของตัวเองและของทุกคน | "Harm" can be heard as accidents. The list says social and personal wrongs |

Rewrite the other "A day to ask for..." lines the same way as "A day when people ask for...", in Thai "วันที่ผู้คนขอ...". That covers Imox, Aq'ab'al, K'at, Toj, Tz'i', No'j and Kawoq.

### Lines that pass

- The other day and birth lines follow the Spanish list fairly, including Iq' ("a life that changes often").
- Q'anil ("Does best with people who encourage them") and Kame ("used to carrying a lot. Let others help") soften hard originals. "Let others help" is the app's own advice, which is fine.
- Ajmaq's thanks "for being well" is a general thanksgiving and can stay.
- The first two respect lines are good. In the second, use **Komon Tohil**, the group's name.

### Kame's meaning

The word comes from "death". The card should show "endings and the ancestors", as now, laid out like the other nineteen. Give the origin once, in About, in a list of what all twenty names mean:

> **Kame.** The word comes from "death". One study describes it as the time to rest after hard work. It is the name of a day, not a forecast.

> **คาเม** ชื่อนี้มาจากคำว่าความตาย งานวิจัยเล่มหนึ่งอธิบายว่าเป็นช่วงพักหลังทำงานหนัก เป็นแค่ชื่อวัน ไม่ใช่คำทำนาย

(Thesis, p. 243.) Don't put a special note on the card of someone born on Kame.

## 5. Names and spelling

### K'iche'

**I couldn't find a K'iche' list of the twenty days from the Academy of Mayan Languages (ALMG).** Its calendar page has Akateko, Chuj, Kaqchikel, Poqomchi', Sakapulteko and Tz'utujil, but no K'iche'. Its K'iche' vocabulary turned up only on two other sites. One has an expired security certificate and the other blocks automatic readers, so I left both. The names below are therefore **not confirmed as the ALMG's own**.

What I can say:

- All twenty of the app's names match Komon Tohil's K'iche' list, apart from an extra mark after Ajpu.
- They are written with the letters of the ALMG alphabet, as compared in a [University of New Mexico chart](https://laii.unm.edu/assets/documents/2019_kiche-alphabet-comparison.pdf).
- **Keep all twenty.** The differences are small:

| App | Also written | Where |
|---|---|---|
| E | E', B'e | Thesis; Ministry |
| I'x | Ix | Thesis; Ministry |
| Ajmaq | Ajmak | Thesis |
| Kawoq | Kawuq | Estrada; Tedlock |
| Ajpu | Ajpu' | Komon Tohil; Ministry |

- **Don't swap in another language's names.** The ALMG's Sakapulteko calendar has Kyeej, Kamek, Tz'e' and B'aatz'. Those are correct Sakapulteko, not better K'iche'.
- **Cholq'ij** as one word. "Chol Q'ij" is Komon Tohil's spelling and stays only in their title. Sakapulteko has Cholq'iij.
- **Wajxaqib' B'atz'** is the K'iche' for 8 B'atz' (thesis, p. 34). The regional report and the state news agency write Waqxaqib'. Keep that only in the news agency's title.
- **ajq'ij**, plural **ajq'ijab'**, with the last mark.
- Use the curly mark ’ throughout, as the app and the ALMG calendars do. Search should also find names typed with ' or with no mark.
- Don't call the days "gods", "spirits" or "energies". The thesis (p. 32) says each day is a living being for daykeepers. So don't draw the cow as a day sign, or let it joke with one.

### Thai

These are the app's own spellings. I found no Thai standard for K'iche'. The notes on how they read are my judgement as a reader of Thai, not from a source.

| Day | Now | Reads as | Verdict |
|---|---|---|---|
| Imox | อิโมช | อิ-โมด | Keep |
| Iq' | อิก | อิก | Keep |
| Aq'ab'al | อักอาบัล | อัก-อา-บัน | Keep |
| K'at | กัต | กัด | Keep |
| Kan | กัน | กัน, also "each other" | Keep, with the meaning beside it |
| **Kame** | กาเม | กา-เม, as in กาเมสุมิจฉาจาร | **Change to คาเม** |
| Kej | เกฆ | เกก | Keep |
| Q'anil | กานิล | กา-นิน | Keep |
| Toj | โตฆ | โตก | Keep |
| Tz'i' | ซี | the letter C | Keep, with the meaning beside it |
| B'atz' | บัตซ์ | บัด | Keep |
| E | เอ | the letter A | Keep, with the meaning beside it |
| **Aj** | อาฆ | อาก, and looks like the start of อาฆาต | **Change to อัฆ** |
| I'x | อีช | อีด | Keep |
| Tz'ikin | ซีกิน | ซี-กิน | Keep |
| **Ajmaq** | อาฆมัก | as for Aj | **Change to อัฆมัก** |
| No'j | โนฆ | โนก | Keep |
| Tijax | ติฆัช | ติ-คัด | Keep |
| Kawoq | กาโวก | กา-โวก | Keep |
| **Ajpu** | อาฆปู | as for Aj | **Change to อัฆปู** |

`rules.md` says the Thai names stay as they are. I disagree on these four. Change them everywhere at once, including 4 Ajpu and 1 Ajmaq. The new ones are still twenty different names, which the present test checks.

Other Thai words:

| Word | Use | Not |
|---|---|---|
| Cholq'ij | โชลกิฆ | โชลคิฆ. The app writes q' as ก everywhere else |
| Maya | ชาวมายา, ของชาวมายา | แบบมายา, ดวงมายา, ราศีมายา |
| Daykeeper | ผู้ดูแลปฏิทิน, explained once: คนที่เรียนมานานเพื่ออ่านปฏิทินนี้ให้คนในชุมชน | หมอดู, ร่างทรง, หมอผี |
| Year bearer | วันแรกของปี ซึ่งใช้เป็นชื่อปี | วันประจำปี, which sounds like a yearly event, and มัม, which sounds like "mum" |
| K'iche' | กิเช | |
| Momostenango, Zunil, Chichicastenango | โมโมสเตนังโก, ซูนิล, ชิชิกัสเตนังโก | |

In English, say "the day that gives the year its name" before "year bearer" or "Mam".

## 6. The new readings in `rules.md`

Lines not listed here pass. They are mild and match the pages I read.

### The number

The bands "light, middle, strong" give trouble. In Thai, เบา and อ่อน beside a birth day suggest a weak person or someone easily troubled by ghosts, and "strong" sounds like a prize. K'iche' daykeepers already have better words: small day, middle day and big day (thesis, p. 36). Use those.

**Line for every card**

> A big number isn't luckier, and a small one isn't unlucky. The number says how clearly the day's character shows. It isn't a lucky number.

> เลขมากไม่ได้แปลว่าโชคดีกว่า เลขน้อยก็ไม่ได้แปลว่าโชคร้าย เลขบอกแค่ว่านิสัยของวันนั้นเห็นชัดแค่ไหน และไม่ใช่เลขนำโชค

| No. | English | Thai |
|---|---|---|
| 1 | A small day. The first step of something new. | วันเล็ก ก้าวแรกของเรื่องใหม่ |
| 2 | A small day, new and gentle. | วันเล็ก ใหม่และนุ่มนวล |
| 3 | A small day, liked for doing business. | วันเล็ก ผู้คนชอบใช้ทำการค้า |
| 4 | A small day, steady like something on four legs. | วันเล็ก แต่มั่นคงเหมือนของที่มีสี่ขา |
| 5 | The last of the small days. | วันสุดท้ายของกลุ่มวันเล็ก |
| 6 | A middle day, well balanced. | วันกลาง สมดุลดี |
| 7 | A middle day, right at the centre of the thirteen. | วันกลาง อยู่ตรงกลางของทั้งสิบสามพอดี |
| 8 | A middle day of discipline and leading. | วันกลาง เรื่องวินัยและการเป็นผู้นำ |
| 9 | The first of the big days, linked with new life and with ancestors. | วันแรกของกลุ่มวันใหญ่ เกี่ยวกับชีวิตใหม่และบรรพบุรุษ |
| 10 | A big day. | วันใหญ่ |
| 11 | A big day, fully ripe. | วันใหญ่ที่สุกงอมแล้ว |
| 12 | A big day, fully ripe. | วันใหญ่ที่สุกงอมแล้ว |
| 13 | The biggest day. One round is complete and another is about to begin. | วันใหญ่ที่สุด ครบหนึ่งรอบและกำลังจะเริ่มรอบใหม่ |

- **Cut "easily tipped either way" for 7.** It's the same single-source warning about odd numbers that `rules.md` already leaves out.
- **Don't tell someone born on 9 that it is a women's number.** Leave that to the 9 B'atz' entry.
- **Keep the numbers away from lucky numbers and from the lottery talk in Dreams.** Many Thai readers look for lottery numbers in anything like this.

### Character, love, family and work

| Line in `rules.md` | Problem | Use |
|---|---|---|
| Ajmaq: "family forgives them" (character and family) | Tedlock's sentence (p. 106) is about forgiving adultery and other wrongs. Without that it hints at something hidden | Cut from both. "Makes peace in the family" (thesis) is enough |
| Tz'i', love: "jealousy is something to watch" | The list doesn't speak of love, and this would be the only love line that is a warning | Nothing under Love. It stays in the general reading |
| Kan: "can be lazy" | An insult on a birthday card | "Can be slow to get going" / อาจเริ่มลงมือช้าบ้าง |
| Kej: "Strong in body, mind and words" | "Body" is a health line | "Strong in mind and words" / ใจเข้มแข็ง พูดมีน้ำหนัก |
| Ajpu: "holds a grudge" | Too blunt | "May take time to let go of a hurt" / อาจใช้เวลาหน่อยกว่าจะหายโกรธ |
| Q'anil, Tz'ikin: "can envy" | Too blunt | "Comparing yourself with others is the thing to watch" / ระวังเรื่องชอบเปรียบเทียบตัวเองกับคนอื่น |
| Ajmaq: "can be vain" | Too blunt | "Likes to be admired" / ชอบให้คนชื่นชม |
| E, family: "Often on the road, so make time for home" | Fine, but the second half is the app's advice | Keep |
| Work: Kawoq "midwifery", Tijax "medicine", No'j "medicine" | Fine as jobs | Keep, and never as "you can heal people" |
| Money: "Lucky with money" | Sourced | Add "This is an old belief, not money advice" / เป็นความเชื่อเก่า ไม่ใช่คำแนะนำเรื่องการเงิน |

**Don't give "Something to work on" its own box.** Some days have no such line, and an empty box would stand out. Put it at the end of the general paragraph.

### The line near the top

"Your day shows things you can work on. It doesn't fix who you are." The wording is fair to p. 34 of the thesis. But that is **the researcher explaining, not a daykeeper quoted**, and `rules.md` says otherwise. The same page also calls the birth day "a determining factor" in how a person develops. Don't write "daykeepers say" in front of it.

> วันเกิดบอกเรื่องที่เราฝึกให้ดีขึ้นได้ ไม่ได้กำหนดว่าเราต้องเป็นคนแบบไหน

### What each day suits

| Line in `rules.md` | Problem | Use |
|---|---|---|
| Imox: "thinking of someone far away" | The list says people ask for that person to come home | People ask for rain, and for someone far away to come home / ผู้คนขอฝน และขอให้คนที่ไปไกลได้กลับบ้าน |
| Aq'ab'al: "introducing a new baby to the family's ancestors" | A ceremony led by a lineage priest | Cut |
| Kame: "proposals and weddings" | See part 7 | Cut |
| Tz'i': "Settling a legal matter" | Could push someone to pick a court date by it | Settling a disagreement fairly / ตกลงเรื่องที่ขัดแย้งกันอย่างเป็นธรรม |
| Ajpu: "planning a house with the family's blessing" | The blessing is a ceremony | Planning a house / วางแผนสร้างบ้าน |
| Tijax: "Cutting away what isn't good for you" | Healers' work in the source. "Cutting" is also a poor word for someone who is struggling | Letting go of bad feelings / ปล่อยวางเรื่องที่ค้างใจ |
| Details: traders avoiding high Iq', no deals on Tz'i', no planting on Tijax | They mark days as ones to avoid, inside Details, where the same rules apply | Cut all three |

### The year

One year is for everybody, and the page must say so. Never write "your year", ปีของคุณ or anything like ปีชง. "Destroying", "crisis" and "chaos" stay out.

| Year | English | Thai |
|---|---|---|
| Kej, the deer / เกฆ กวาง | A forceful year, when new people take the lead. Spend with care. | ปีที่มีแรงผลักดัน คนใหม่ขึ้นมาเป็นผู้นำ ใช้เงินอย่างระวัง |
| E, the road / เอ ถนน | A calm year, good for making plans and for trade. | ปีที่สงบ เหมาะกับวางแผนและค้าขาย |
| No'j, thought / โนฆ ความคิด | A year for thinking and for carrying out plans. Check an idea before you follow it. | ปีของความคิดและการลงมือทำตามแผน คิดอะไรได้ให้ทบทวนก่อนทำ |
| Iq', the wind / อิก ลม | A changeable year, when old things make way for new ones. Leave yourself some room. | ปีที่เปลี่ยนแปลงบ่อย ของเก่าหลีกทางให้ของใหม่ เผื่อเวลาและเงินไว้บ้าง |

**Line under it:**

> This is about the whole year, for everyone. It comes from don Rigoberto Itzep of Momostenango, as told to Paul van den Akker, and from Barbara Tedlock's study there in the 1970s. The advice is ours.

> เรื่องนี้พูดถึงทั้งปีและเหมือนกันสำหรับทุกคน มาจากดอน ริโกแบร์โต อิตเซป เมืองโมโมสเตนังโก ที่เล่าให้พอล ฟาน เดน อักเกอร์ฟัง และงานศึกษาของบาร์บารา เทดล็อก ในเมืองเดียวกันช่วงปี ค.ศ. 1970–1979 ส่วนคำแนะนำเป็นของแอป

## 7. Does it cross into daykeepers' work?

The line I used: **a calendar entry that says what people do on a day is public knowledge. Answering "will it go well for me?", choosing the day for a person, or telling them how to do a ceremony is a daykeeper's work.**

| Part | Crosses? | Condition |
|---|---|---|
| Birth day and character | No. Komon Tohil published this | Keep the credit beside it |
| Next-day finder | Not if it lists dates and nothing more | No score, "best day", number grades or link to the reader's birth day |
| Finder: asking for a project to succeed (Kawoq) | Yes, it is a petition | Cut from the finder. It can stay in the day's description |
| Finder: legal matters | Not a ceremony, but unsafe advice | Cut |
| Finder: remembering family | No | Leave out the special number (9 Kame) |
| Finder: business on Ajmaq, "the higher the better" | It grades days | List all Ajmaq days alike |
| Proposal and wedding days | **Close.** See below | Show as a custom of one town |
| What kind of year | No. It is told in public and is the same for all | No altars, helpers or personal forecast |
| 8 B'atz', 9 B'atz', 1 Ajmaq, new year | No. They are public days | Say what the day is, not how to take part |
| Couples by birth day, seeds, signs in the body, Maya cross, "you are called to be a daykeeper" | Yes | Out, as `rules.md` has it |

### Proposal days

Tedlock (p. 101) describes a ceremony. The groom's family goes to the bride's house with a *k'amal b'e*, a "road guide". The ceremony includes hours of formal speech. It is often on a low B'atz' day. Aj, Aq'ab'al and Kame can also be used. A wedding then follows 40 days later, on the next number.

- **Leave Kame out.** Her reason for it (p. 96) is that a marriage also joins the two families' dead, who must agree or they will send illness and even death. We can't print that, and a proposal day called "endings and the ancestors" with no reason given would only puzzle people.
- **Show dates only.** Don't let the reader enter a wedding date and get a verdict, and don't use either person's birth day.
- **Name the town and the time.** Chichicastenango didn't do this (`rules.md`, part 9). E for a first proposal comes from Zunil, so credit it separately and don't apply the 40-day rule to it.

> **Proposal days in one Maya town.** In the 1970s, families in Momostenango, Guatemala, often made a formal marriage proposal on a B'atz' day with a low number. Aj and Aq'ab'al days were used too. The wedding came 40 days later, when the same day name returned with the next number. A ceremonial guide led the visit. These dates only show when the days fall. They don't say how a marriage will go, and nobody should put off or call off a wedding over them.

> **วันสู่ขอของชาวมายาเมืองหนึ่ง** ช่วงปี ค.ศ. 1970–1979 หลายครอบครัวในเมืองโมโมสเตนังโก ประเทศกัวเตมาลา ไปสู่ขอกันในวันบัตซ์ที่เลขน้อย บางครอบครัวใช้วันอัฆหรือวันอักอาบัล ถ้าตกลงกันได้ก็แต่งงานอีก 40 วันถัดมา ซึ่งเป็นวันชื่อเดิมที่เลขเพิ่มขึ้นหนึ่ง การไปสู่ขอมีผู้นำพิธีไปด้วย วันที่ในหน้านี้บอกแค่ว่าวันเหล่านั้นตรงกับวันไหน ไม่ได้บอกว่าชีวิตคู่จะเป็นอย่างไร และไม่ควรเลื่อนหรือยกเลิกงานแต่งเพราะเรื่องนี้

### Finder heading

> **When people there use this day.** These are customs from Maya towns in Guatemala. Any other day is fine too.

> **วันที่คนที่นั่นนิยมใช้** เป็นธรรมเนียมของเมืองชาวมายาในกัวเตมาลา จะใช้วันอื่นก็ได้เหมือนกัน

### Calendar entries

| Day | English | Thai |
|---|---|---|
| 8 B'atz' | A new round of the 260 days begins. New daykeepers are presented to their community. | เริ่มนับ 260 วันรอบใหม่ และเป็นวันแนะนำผู้ดูแลปฏิทินคนใหม่ให้ชุมชนรู้จัก |
| 9 B'atz' | A day that honours women's work, kept in many Maya towns. | วันให้เกียรติงานของผู้หญิง หลายเมืองของชาวมายาจัดกันทุกรอบ |
| 1 Ajmaq | Children's day, a time to be thankful for small children. | วันของเด็กๆ ผู้คนขอบคุณที่มีลูกหลานตัวเล็กๆ |
| Five days before the new year | Five quiet days before the K'iche' new year. | ห้าวันเงียบๆ ก่อนปีใหม่ของชาวกิเช |
| First day of the year | New year for the K'iche' and several other Maya peoples. Others begin a day or 40 days later. | ปีใหม่ของชาวกิเชและชาวมายาอีกหลายกลุ่ม บางกลุ่มเริ่มช้ากว่านี้หนึ่งวันหรือ 40 วัน |

Leave out Estrada's link between 9 B'atz' and childbirth, and 1 Ajmaq and the dead. Never write "**the** Maya New Year": 8 B'atz' and the February new year are both called that.

### Note for births after dark

> You were born after dark. Some Maya communities start the next day at nightfall, and would count your day as 9 E.

> เกิดหลังฟ้ามืด ชาวมายาบางชุมชนเริ่มวันใหม่ตั้งแต่ค่ำ จึงอาจนับเป็นวัน 9 เอ (ถนน)

## 8. Credit lines

Beside the readings, not only at the bottom:

| Block | English | Thai |
|---|---|---|
| First reading | Daykeepers of Komon Tohil, in Zunil, say | กลุ่มผู้ดูแลปฏิทินโกโมน โตฆิล เมืองซูนิล บอกว่า |
| Second reading | Four K'iche' daykeepers, as summed up by a researcher | สรุปจากคำบอกเล่าของผู้ดูแลปฏิทินชาวกิเชสี่คน โดยนักวิจัย |
| Third reading | In Momostenango in the 1970s, a researcher was told | นักวิจัยที่ไปเรียนในเมืองโมโมสเตนังโกช่วงปี ค.ศ. 1970–1979 บันทึกไว้ว่า |

- **Not "Daykeepers in other towns add".** The four include don Roberto Poz Pérez of Zunil. Nobody can tell which of them said which line, so don't put a name beside one.
- **Not "the Maya say", "the ancient Maya" or "Maya wisdom".**
- Tedlock trained as a daykeeper, but the third reading is still her account.

Source list for the page:

1. Komon Tohil, daykeepers of Zunil, Guatemala. *The Meaning of the Days in the Maya Sacred Calendar*. Published with their permission by the Smithsonian's National Museum of the American Indian. Retold here in our own words. (Link to both PDFs, and put this first.)
2. Paul van den Akker, *Time, History and Ritual in a K'iche' Community*, Leiden University, 2018. With don José Angel Xeloj and don Rigoberto Itzep Chanchavac (Momostenango), don Miguel Chan (Chichicastenango) and don Roberto Poz Pérez (Zunil).
3. Barbara Tedlock, *Time and the Highland Maya*. No link, since the scan may not be authorised.
4. Canek Estrada Peña, 2013, for 9 B'atz' and 1 Ajmaq.
5. Academy of Mayan Languages of Guatemala, calendars for 2026 to 2028, for dates.

**Drop AtitlanVida** from the present list. It is a visitors' site, and the page says its meanings come from Zunil. If a line does rest on it, take that line out as well.

## 9. What the page should say about itself

### Whose it is

> **Whose count is this?** It belongs to Maya peoples. The names and readings here come from K'iche' communities in the highlands of Guatemala, where people use the count today. Other Maya peoples have their own names for the days and tell some of them differently. We aren't Maya, and no Maya reader has checked this page yet. If you want to know more, start with the daykeepers' own text, linked below.

> **ปฏิทินนี้เป็นของใคร** เป็นของชาวมายา ชื่อวันและความหมายในหน้านี้มาจากชุมชนชาวกิเชบนที่สูงในกัวเตมาลา ซึ่งยังใช้ปฏิทินนี้อยู่ทุกวันนี้ ชาวมายากลุ่มอื่นมีชื่อวันของตัวเอง และบางวันก็เล่าไม่เหมือนกัน คนทำแอปไม่ใช่ชาวมายา และยังไม่มีชาวมายาช่วยตรวจหน้านี้ ถ้าอยากรู้มากกว่านี้ ลองเริ่มจากข้อความที่ผู้ดูแลปฏิทินเขียนเอง มีลิงก์อยู่ข้างล่าง

Take the "no Maya reader" sentence out only when one has read it.

### Some Maya people object

> In 2012 a council of Maya authorities in western Guatemala asked people not to use their calendar in a "subjective, or apocalyptic way". Other daykeepers have published the meanings of the days so that more people can know them.

> ปี ค.ศ. 2012 สภาผู้นำชาวมายาทางตะวันตกของกัวเตมาลาขอให้ผู้คนอย่าใช้ปฏิทินของพวกเขาตามใจตัวเองหรือเอาไปโยงกับวันสิ้นโลก ส่วนผู้ดูแลปฏิทินบางกลุ่มพิมพ์ความหมายของวันออกมาเอง เพื่อให้คนรู้จักมากขึ้น

### The 2012 stories

The culture check bars 2012 from titles, and it shouldn't be a hook. One answer in About is right, because many readers will know only that story.

> **Is this the calendar that said the world would end in 2012?** No. That story grew up around a different, much longer Maya count, which finished one round that year and began another. Maya groups spoke out against it and against turning their calendar into a tourist show. This page uses the 260-day count, which doesn't predict the end of anything.

> **ใช่ปฏิทินที่บอกว่าโลกจะแตกปี ค.ศ. 2012 หรือเปล่า** ไม่ใช่ เรื่องนั้นมาจากการนับวันอีกแบบของชาวมายาที่ยาวกว่านี้มาก ซึ่งปีนั้นครบรอบหนึ่งแล้วก็เริ่มรอบใหม่ กลุ่มชาวมายาหลายกลุ่มออกมาค้านข่าวลือนี้ และไม่พอใจที่ปฏิทินของพวกเขากลายเป็นโชว์ให้นักท่องเที่ยวดู หน้านี้ใช้ปฏิทิน 260 วัน ซึ่งไม่ได้ทำนายวันสิ้นโลก

### Two more lines for About

> We left out old lines about death, illness and crime, on every day.

> แอปไม่ได้ใส่คำเก่าๆ เรื่องความตาย ความเจ็บป่วย และอาชญากรรม ไม่ว่าจะเป็นวันไหน

> "Dreamspell" and the "13 Moon calendar" are modern inventions and give a different day.

> ปฏิทินที่ชื่อดรีมสเปลล์หรือปฏิทิน 13 จันทร์ เป็นของที่คิดขึ้นสมัยใหม่ และให้วันไม่ตรงกับหน้านี้

## 10. Rules for the builder

- Never use "Mayan horoscope", "Mayan zodiac", "prophecy", "ancient wisdom", ดวงมายา, ราศีมายา or คำทำนายมายา, including in search words, share pictures, print and the change notes.
- Sell nothing beside it.
- Don't copy the day glyphs from Komon Tohil's PDF or the ALMG calendars. Someone drew those. Plain names are enough.
- Don't mix in the Aztec day count, even though the days run side by side.
- The rules on harsh lines cover Details, tooltips, exports and prints too.

## 11. Not settled

1. The ALMG's own K'iche' list of day names. If someone finds it, check Kawoq, I'x, E and Ajpu first.
2. The Thai wording here is new. Read it on a phone before release, above all the day names beside numbers.
3. A Maya reader. The culture check advises asking one, and Po has said nobody outside is to be contacted, so the page says plainly that none has read it.
4. I read Tedlock in the Spanish edition, so the page numbers are that edition's.
