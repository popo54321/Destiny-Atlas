# Lanna days: culture and wording check

Written 22 December 2026 for J52 and J57 by the culture reader, who had no part in [rules.md](rules.md) or [calculation.md](calculation.md). I'm not from the north and don't speak for northern people. This check uses what Chiang Mai University, Rajamangala University of Technology Lanna (RMUTL), Wat That Kham and มรดกล้านนา have published; the links are in [sources.md](sources.md).

**Verdict: fine to build once section 1 is done.** Where the wording here differs from `rules.md`, use this file.

## 1. What has to change before building

| # | Change | Why |
|---|---|---|
| 1 | Never show วันเสีย as the main label | In Bangkok it sounds like a wasted or broken day, and เสีย is also the everyday word for "passed away" |
| 2 | Show วันเก้ากอง in one place only: when someone picks **Cremation** in Good days | It means nothing for any other plan. The other six choices under "endings" share its rules in the code, so test for `cremation` itself |
| 3 | Never let วันเก้ากอง block a day | Northern calendars place it on two different days, and a grieving family often can't choose. Make it a note, or a light minus with the switch on |
| 4 | Leave the วันเสีย line out of Cremation, and Tuesday, Wednesday and "died on Saturday" too | One maker, "not strict", and it would add a warning on a quarter of all days to people in mourning |
| 5 | Hold back the wedding mark on the days in sources.md, section 5 | Chiang Mai's calendar calls some of them the "day of death". Nobody should find that beside a day we recommended |
| 6 | Leave out วันทุน | One maker, since dropped. ทุน also means money to invest, so people would read it as a day to buy shares |
| 7 | Say "northern custom" or "northern calendars", not "northern families don't" | Not every family follows it, and nobody has counted |
| 8 | Name both customs when a wedding day is good in one and not in the other | It happens often: see section 5 |

## 2. Does วันเก้ากอง belong in the app?

**Yes, but only when someone is choosing a cremation date.**

*For:*
- It is about when to hold a ceremony. It says nothing about who will die, or when. Part 2 of the culture check forbids tying a birth day, sign, year or couple to death, and this does none of that.
- The app already offers Funeral rites and Cremation in Good days, and has the central customs about Friday and the 15th lunar day. A northern family gets only the central answer today.
- Chiang Mai University prints it on every month page, under "ไม่ควรเผาศพ". A relative may well raise it, and it helps to have heard of it.

*Against:*
- The printed reason is that relatives will follow. That is a death reading for the living, and it is cruel to someone in mourning.
- The calendars disagree by a day. A firm "no" could be wrong by the family's own calendar.
- The person using the app is grieving, and temples, monks, relatives and a free crematorium decide the date more than an app does.

**Conditions**
1. It shows only for `cremation`. Not for funeral rites, burial, graves, moving remains, ending mourning or preparing a coffin in life.
2. Never on the day panel, the month view, the home page, notifications, a birth date, search results for other subjects, or an export that isn't about a cremation.
3. No reason is given, in Details either. If someone asks why, "it is an old custom" is the whole answer.
4. No red colour, no warning sign, no cow, no joke.
5. Never praise the day either. Two makers call it good for everything else. Beside a wedding, the name would only raise the question of cremations.
6. The word for "burning" is softened: พิธีฌาปนกิจ, as in the app's own list, and not เผาศพ.

## 3. Does วันเสีย need a gentler label?

**Yes.** Lead with what people do on the day. The name follows as a small note, because northern readers know it and will look for it.

| Place | Thai | English |
|---|---|---|
| Label | **ทางเหนือเว้นงานมงคล** | **Northern custom: no celebrations** |
| Small note after it | วันเสีย | *wan sia* |
| Details, one line | คนเหนือเรียกว่า วันเสีย หมายถึงวันที่เว้นไว้ ไม่จัดงานมงคล ใช้ชีวิตตามปกติได้ | Northern people call it *wan sia*, a day kept free of weddings and other celebrations. Everyday life goes on as usual |

- เว้น comes from the calendar's own advice, "ควรงดเว้นการจัดงานมงคล". It carries no threat, unlike ห้าม, วันร้าย or วันอัปมงคล.
- "Northern Thai day to skip" in `rules.md` doesn't say what is skipped. Some people would skip the whole day.
- Don't write "bad day", "spoiled day" or "unlucky day", in the code's visible names either.

## 4. The northern words

| Word | Meaning for a Bangkok reader | On screen |
|---|---|---|
| วันเสีย, วันเสียประจำเดือน | วันที่เว้นงานมงคล เปลี่ยนไปตามเดือน | Small note |
| ปรัสสทา, พละสัททา | Learned names for the same day | No. Two spellings, and few people would know them |
| วันหัวเรียงหมอน | วันที่ปฏิทินเหนือแนะนำสำหรับงานแต่ง ภาคกลางเรียก "ดิถีเรียงหมอน" แต่วันไม่ตรงกันทั้งหมด | Small note |
| วันเก้ากอง | วันที่ทางเหนือเว้นพิธีฌาปนกิจ | Small note, cremation only. Don't translate it as "nine heaps": no source explains the name |
| วันพญาวัน | วันขึ้นปีใหม่เมือง ปกติตรงกับ 16 เมษายน | Yes, with the explanation |
| เกี๋ยง, ยี่ | เดือน 1 และเดือน 2 แบบเหนือ | Write เดือนเกี๋ยง (เดือน 1 แบบเหนือ). ML explains เกี๋ยง as เดือนอ้าย, which a central reader takes for December, so always give the northern number |
| ออก, แรม | ข้างขึ้น ข้างแรม | Use the app's ขึ้น and แรม. RMUTL writes ขึ้น too |
| ปากเล้ม, โหรา | สองวิธีนับเดือนของทางเหนือ | No. Use the names in section 6. โหรา looks like โหราศาสตร์ to everyone else |
| ลูกมื้อ, วันเม็ด, วันสะง้า… | ชื่อวันในรอบ 12 วัน | No |
| ล้านนา | ภาคเหนือตอนบน | Yes. "ทางเหนือ" is the plain word; say ล้านนา once in Details |

**Spelling.** The makers differ: ใค้ or ไค้, ใส้ or ไส้, ฟ้าตีแส่ง or ฟ้าตี๋แส่ง. None of these go on screen, so nothing has to be settled.

**The rhyme.** Keep it in Details at most, with the plain Thai beside it. ติ๊ด, จั๋น and ปุ๊ด are northern speech, not mistakes. Don't have the cow say it, and never write fake northern dialect for colour.

**Words for people.** คนเหนือ and ทางเหนือ are ordinary and polite. Write ไทลื้อ and ไทขืน, in English Tai Lue and Tai Khuen, as RMUTL does. Don't write ชาวเขา, พื้นบ้านโบราณ, "hill tribe" or "ancient".

## 5. What a reader from Bangkok needs to be told

1. **It is another custom, and they haven't missed anything.** Most of what they know, such as วันธงชัย, comes from the central books.
2. **It is about parties and ceremonies.** They can work, travel and see a doctor as usual.
3. **It comes round about twice a week.** A quarter of all days are วันเสีย. Without this, the first one looks like a warning meant for them.
4. **The months are counted differently.** Songkran is in central month 5 and northern month 7.
5. **When to care.** If one side of the family is northern, ask them before fixing the date. This is the useful part.
6. **A booked date is fine.**

**The two customs often disagree about weddings.** In 2025 and 2026, of the 203 days on the Chiang Mai wedding list that aren't วันเสีย, 30 fall on the 7th lunar day, which the app's central custom (สมรส 7) avoids, and 28 on a Wednesday, which it also avoids. Show the two lines side by side with their names. Don't present the pair as an error.

## 6. Final wording

Use these in place of the text in `rules.md`. The labels follow the no-jargon rule: everyday words first, the northern name in brackets.

### Lines on a day

| When | Thai | English |
|---|---|---|
| วันเสีย, for a wedding, house-warming, shop, new car or other celebration | ตามธรรมเนียมเหนือ วันนี้เว้นงานมงคล (วันเสีย) | Northern Thai custom keeps this day free of celebrations (*wan sia*) |
| Central good, northern no | ตำราภาคกลางว่าวันนี้ดี แต่ธรรมเนียมเหนือเว้นงานมงคลวันนี้ (วันเสีย) ถ้ามีญาติผู้ใหญ่ทางเหนือ ลองถามท่านก่อนเลือกวัน | The central Thai books like this day, but northern custom keeps it free of celebrations (*wan sia*). If you have older relatives from the north, ask them before you choose |
| Central bad, northern clear | ตำราภาคกลางให้เลี่ยงวันนี้ ส่วนทางเหนือไม่ได้เว้น | The central Thai books say to avoid this day. Northern custom doesn't |
| Wedding list | ปฏิทินเหนือแนะนำวันนี้สำหรับงานแต่ง (วันหัวเรียงหมอน) | Northern calendars suggest this day for weddings (*wan hua riang mon*) |
| Wedding list, but the central custom says avoid | ปฏิทินเหนือแนะนำวันนี้สำหรับงานแต่ง (วันหัวเรียงหมอน) ส่วนธรรมเนียมภาคกลางให้เลี่ยง สองทางนี้นับวันคนละแบบ เลือกตามที่บ้านถือได้เลย | Northern calendars suggest this day for weddings (*wan hua riang mon*), while central custom avoids it. The two count days differently, so go with what your family follows |
| วันพญาวัน | วันพญาวัน ปีใหม่เมืองของทางเหนือ ถือเป็นวันดี | Phaya Wan, the northern New Year, counted as a good day |
| Already booked | จองวันไว้แล้วก็จัดได้ตามเดิม เรื่องนี้เป็นธรรมเนียม แต่ละบ้านถือไม่เหมือนกัน | If the date is already booked, keep it. This is a custom, and families differ |

Give a day off the wedding list no line at all.

### Cremation only

| When | Thai | English |
|---|---|---|
| The day by Chiang Mai's calendar | ปฏิทินของมหาวิทยาลัยเชียงใหม่เว้นพิธีฌาปนกิจวันนี้ (วันเก้ากอง) ปฏิทินเหนือบางฉบับนับวันต่างกัน ถามวัดหรือผู้ใหญ่ในบ้านได้เลย | Chiang Mai University's calendar leaves this day free of cremations (*wan kao kong*). Other northern calendars count it differently, so ask the temple or an older relative |
| The day by the other count | ปฏิทินเหนือบางฉบับเว้นพิธีฌาปนกิจวันนี้ (วันเก้ากอง) แต่ละฉบับนับวันต่างกัน ถามวัดหรือผู้ใหญ่ในบ้านได้เลย | Some northern calendars leave this day free of cremations (*wan kao kong*). They don't all count it the same way, so ask the temple or an older relative |
| Under either line | ถ้ากำหนดวันไว้แล้ว จัดตามนั้นได้เลย | If the date is already set, it's fine to keep it |

Don't write "a day later", as `rules.md` does: at some month changes it isn't.

### The setting

| Part | Thai | English |
|---|---|---|
| Switch, off at first | นับธรรมเนียมเหนือด้วย | Count northern Thai customs |
| Help | เปิดไว้ถ้าที่บ้านถือธรรมเนียมล้านนา คะแนนของวันจะนับวันที่ทางเหนือเว้นงานมงคลด้วย ถ้าปิดไว้ ยังเห็นข้อความแต่คะแนนไม่เปลี่ยน | Turn this on if your family follows Lanna custom. Days the north keeps free of celebrations will then count in the score. When it's off, you still see the note but the score stays the same |
| Month count, shown when the switch is on | วิธีนับเดือน | How months are counted |
| Choice 1 | แบบเชียงใหม่ ใช้กันทั่วไปในภาคเหนือ | Chiang Mai count, used in most of the north |
| Choice 2 | แบบไทลื้อและไทขืน | Tai Lue and Tai Khuen count |
| Help for choice 2 | ใช้ในแม่สาย เชียงของ เชียงคำ บางส่วนของปง และน่านตอนเหนือ ถ้าไม่แน่ใจ เลือกแบบเชียงใหม่ | Used in Mae Sai, Chiang Khong, Chiang Kham, part of Pong and northern Nan. If you're not sure, choose Chiang Mai |

### "What is this?" for someone who has never heard of it

> **วันที่ทางเหนือเว้นงานมงคล**
> ทางภาคเหนือมีธรรมเนียมเลือกวันของตัวเอง ไม่เหมือนกับตำราภาคกลาง ในแต่ละเดือนมีบางวันที่เว้นไว้ ไม่จัดงานแต่ง ขึ้นบ้านใหม่ เปิดร้าน หรือออกรถใหม่ คนเหนือเรียกว่า วันเสีย
> วันแบบนี้มีเกือบทุกสัปดาห์ รวมแล้วประมาณหนึ่งในสี่ของปี และไม่เกี่ยวกับวันเกิดของใคร ทำงาน เดินทาง หรือไปหาหมอได้ตามปกติ
> ถ้าคุณหรือคู่ของคุณมีญาติผู้ใหญ่ทางเหนือ ลองถามท่านก่อนเลือกวันงาน ถ้าจองวันไว้แล้วก็จัดได้ตามเดิม

> **Days the north keeps free of celebrations**
> Northern Thailand has its own way of choosing dates, separate from the central Thai books. Each month has certain days with no weddings, house-warmings, shop openings or first drives in a new car. Northern people call them *wan sia*.
> They come round almost every week, about one day in four over the year, and have nothing to do with anyone's birthday. Work, travel and doctor's visits go on as usual.
> If you or your partner have older relatives from the north, ask them before you choose a date. If it's already booked, keep it.

**Details, under a tap**

> วันเหล่านี้ดูจากเดือนแบบล้านนากับวันในสัปดาห์ เดือนล้านนานับเร็วกว่าภาคกลาง 2 เดือน เช่น สงกรานต์อยู่ในเดือน 5 ของภาคกลาง แต่เป็นเดือน 7 ของทางเหนือ เทียบกับปฏิทินล้านนาของมหาวิทยาลัยเชียงใหม่และมหาวิทยาลัยเทคโนโลยีราชมงคลล้านนาแล้ว แต่ละบ้านและแต่ละวัดอาจถือต่างกัน

> These days depend on the Lanna month and the day of the week. The Lanna month number runs two ahead of the central Thai one: Songkran falls in central month 5 and northern month 7. We checked the dates against the Lanna calendars of Chiang Mai University and Rajamangala University of Technology Lanna. Families and temples may differ.

## 7. Never on screen

- The roof and pot verse, or any hint that a home or marriage won't last.
- The reason given for วันเก้ากอง.
- The names มัจจุ, วอดวาย and ไหม้ as northern marks, or a line saying that something was hidden on this day.
- วันเสีย next to a birth date, a person, a couple's score or a baby's birth. มรดกล้านนา says it isn't set by birth.
- "Avoid", "danger", "ห้าม" or a red mark for the northern lines when the switch is off.
- Pages, pictures or sentences from the calendars. Chiang Mai University reserves all rights and forbids commercial use of them.

## 8. For Po to decide

1. **วันเก้ากอง:** the cremation note as in section 2 (my advice), or nothing about it at all. Leaving it out does no harm to the rest.
2. **Tai Lue and Tai Khuen count:** include it in the first version (my advice, since the other count gives those families entirely different days), or add it later.
