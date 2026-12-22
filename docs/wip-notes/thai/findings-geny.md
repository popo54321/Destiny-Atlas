# Findings: late Gen Y word choice (22 Dec 2026)

Reader: Thai, born about 1990 to 1996. Paths are under /home/user/Destiny-Atlas/src/; line numbers may move. Po's rule: no slang at all.
**A** = agreed with the Gen Z expert. **M** = mine alone. "Culture" = the cultural expert should check the meaning first.

## 1. One word everywhere
| file:line | now | change to | why | |
|---|---|---|---|---|
| core/agree/words.th.ts:14-66; learn/articles/combine.th.ts | มีสายเดียวที่ดูเรื่องนี้ / 3 ใน 5 สายเห็นตรงกัน / สายจีนว่าดี / คุณถือสายไหนมากที่สุด | มีตำราเดียวที่ดูเรื่องนี้ / 3 ใน 5 ตำราเห็นตรงกัน / ตำราจีนว่าดี / เชื่อตำราไหนมากที่สุด | These count traditions, not arts, so ศาสตร์ would make the count false. ศาสตร์ stays for the nine arts | A |
| systems/togetherWords.th.ts:80, 83, 88, 91 | เทียบกับสายอื่น | เทียบกับศาสตร์อื่น | Line 88 compares ซาจู with ดวงจีน: arts, not traditions. | A |
| shared/answer/words.th.ts:5; today/words.th.ts:56; yearahead/words.th.ts:32, and every text that quotes “ปรับ” | ปรับ | เปลี่ยนตัวเลือก | Doesn't say what it changes; also means a fine | A |
| 42 lines of help and buttons | แตะ | กด | What people say. Keep แตะ for touching a real object | A |
| sections/charts/words.th.ts:9; readings/words.th.ts:28; home/words.th.ts:12, 13; people/profileWords.th.ts | อ่านดวง, อ่านดวงเต็ม | ดูดวง, ดูดวงแบบเต็ม | Translated from "reading" | A |
| app/words.th.ts:22; charts/words.th.ts:13; match/words.th.ts:36, 38; export:31 | สมพงษ์, ดวงสมพงษ์ | ดวงคู่ (note: ดวงสมพงษ์) | Alone, สมพงษ์ is a man's name | A |
| app/words.th.ts:25 | หาวันดีสำหรับ… | หาฤกษ์ | One page, one name | A |
| today/words.th.ts:10, 13; today/plainToday.ts:26, 31 | แท็บวันดี | หน้าหาฤกษ์ | No tab has that name | A |
| charts/words.th.ts:11; yearahead/words.th.ts:14 and its title and help | ปีข้างหน้า | tab ดวง 12 เดือน; title ดวง 12 เดือนข้างหน้า | Sounds like next year; it starts this month | A |
| app/words.th.ts:16; match:43; today:20; house:49; profileWords | ข้อมูลเกิด | ข้อมูลวันเกิด | Not a Thai phrase | A |
| cowAlt lines in signs, pray, names, shelf; home | เจ้าวัว | น้องวัว | How people speak of a mascot | A |
| every date shown | 2026-12-22; ธันวาคม 2026; ปี 2021 ถึง 2036 | 22 ธ.ค. 2569; ธันวาคม 2569; ปี 2564 ถึง 2579 | The calendar already uses พ.ศ. Po to confirm | A |
| today:18; yearahead:36; calendar:18; house | ของTester | ของ Tester | Missing space | M |

## 2. Home, menus, settings, export, install
| file:line | now | change to | why | |
|---|---|---|---|---|
| charts/words.th.ts:19; export/words.th.ts:7, 10 | ส่งออก / ส่งออกให้ Claude / สร้างเอกสาร | เอาดวงไปถาม AI / เอาดวงไปถาม Claude / สร้างไฟล์ | ส่งออก is goods trade | A |
| charts/words.th.ts:8 | ช่วงเวลาดีและไม่ดีตอนนี้ จากทุกศาสตร์ | วันนี้ดีไหม ช่วงไหนดี และใส่สีอะไร | People open it for the colour of the day | M |
| charts/words.th.ts:6 | …และวันดีที่จะมาถึง | ดวงของคุณจาก 9 ศาสตร์ ดวงวันนี้ และฤกษ์ดี | Translated | M |
| charts/words.th.ts:16 | หาวันและเวลาที่ดีที่สุดสำหรับเรื่องที่วางไว้ | หาวันและเวลาดี จะย้ายบ้าน เริ่มงาน หรือออกรถ | Says what people use it for | M |
| shared/lens/words.th.ts:5; app/words.th.ts:29 | ดูศาสตร์ไหน | ดูดวงแบบไหน | What people ask | A |
| app/words.th.ts:14 | เกี่ยวกับศาสตร์ | ที่มาของแต่ละศาสตร์ | Says what is inside | A |
| home/words.th.ts:17 | อื่น ๆ | เพิ่มเติม | Same name as the menu; เพิ่มเติม itself stays | A |
| app/words.th.ts (placeMe) | ดวงฉัน | ดวงของฉัน | Clipped. Check it fits the bar | M |
| people/profileWords.th.ts:7, 8 | ดาวน์โหลดทั้งหมด / โหลดจากไฟล์ | บันทึกรายชื่อเป็นไฟล์ / เปิดรายชื่อจากไฟล์ | โหลด = ดาวน์โหลด, so opposite buttons read alike. install/words.th.ts:35: change the second name; the first is a button in the OLD app, so keep that quote | A |
| install/words.th.ts:5, 7; chart/formWords.th.ts:20 | ไม่มีอินเทอร์เน็ต | ไม่มีเน็ต | As elsewhere in the app | M |
| sections/compass/index.ts:19 | แล้วอ่านดวงบ้าน | แล้วดูฮวงจุ้ยบ้าน | Nobody says ดวงบ้าน | M |
| export/words.th.ts:19 | กำหนดเอง | เลือกวันเอง | Says what you pick | A |
| export/words.th.ts (person; includeGoodDays) | บุคคล; ผลวันดีสำหรับ | ดูดวงให้ใคร; ฤกษ์ดีสำหรับ | Form word; not a phrase | first: Gen Z's, I agree; second: M |

## 3. Today, colours, hours, good days
| file:line | now | change to | why | |
|---|---|---|---|---|
| calendar/purposes.ts:51 | เรื่องสำคัญทั่วไป | เรื่องสำคัญ | สำคัญ and ทั่วไป contradict each other | A |
| today/words.th.ts:59 | ทำอะไร: … | ดูวันสำหรับ: … | Reads as a question; good days already says this | A |
| today/plainToday.ts:21-49 | วันนี้ไม่เหมาะกับ “เรื่องสำคัญทั่วไป” | วันนี้ไม่เหมาะกับเรื่องสำคัญ | Menu text dropped into a sentence | A |
| core/agree/words.th.ts:26 | ไม่ใช่วันของการเงิน | วันนี้ไม่เหมาะกับเรื่องเงิน; under a month: เดือนนี้… | **Wrong on year ahead: it says "day" under a whole month.** Needs two forms in code | A |
| core/agree/words.th.ts:26 | ยังไม่ชัดเรื่อง X | เรื่อง X แต่ละตำราเห็นไม่ตรงกัน | Sounds like "wait for news" | A |
| today/today.ts:37 | ดี 0 จาก 1 ศาสตร์ ไม่ดี 0 | กลางๆ when nobody votes; else ศาสตร์ที่ว่าดี 1 · ว่าไม่ดี 0 | Reads like an error | A |
| today:36; yearahead:20 | ไม่เลือกเลย | ล้างทั้งหมด | It is a button | A |
| today:32; gooddays:23 | เฉพาะช่วงตื่น (07:00–21:00) | เฉพาะ 07:00–21:00 น. | "Waking hours" translated | M |
| arts/thai/lucky.ts (colour card); :130, 140; today/plainToday.ts:119 | ห้ามใช้วันนี้; ดาวอับของวันนี้ | สีที่ควรเลี่ยงวันนี้ (กาลกิณี); ไม่ถูกโฉลกกับคุณ (กาลกิณี) | ดาวอับ is unknown; กาลกิณี is what people search | A |
| arts/thai/lucky.ts:34; names/words.th.ts:23 | มีคนอุปถัมภ์; ผู้ใหญ่อุปถัมภ์ | มีคนคอยช่วย | Textbook word | A |
| arts/bazi/lucky.ts:97 | ใส่สีมงคลของคุณเองช่วยถ่วง | ใส่สีมงคลของคุณช่วยได้ | ถ่วง = drag down | A |
| arts/thai/goodDaysWords.th.ts:64 | วันพฤหัสบดีให้ผู้ใหญ่ ที่ปรึกษา และผู้คุ้มครองกับคุณ ช่วยเรื่องนี้ได้ | วันพฤหัสบดีเป็นวันที่ผู้ใหญ่จะช่วยเหลือคุณ เหมาะกับเรื่องนี้ | "Gives you elders" makes no sense in Thai | M |
| same | วันพุธให้ทรัพย์สิน เงินเก็บ รากฐาน และความมั่นคงกับคุณ | วันพุธดีกับคุณเรื่องบ้าน เงินเก็บ และความมั่นคง | Same pattern | M |
| arts/thai/goodDaysWords.th.ts:74 | ดาวประจำช่วงนี้ดีกับคุณ (ผู้อุปถัมภ์) และดวงจันทร์เด่นเรื่องที่ดิน | ช่วงนี้ดีกับคุณเรื่องผู้ใหญ่ช่วยเหลือ และเรื่องที่ดิน | Reason first, stars in the note | M |
| calendar/gooddays/hourUse.ts:35 | ขอร้องอย่างนุ่มนวล | ขอความช่วยเหลือ | Translated | M |
| calendar/gooddays/hourUse.ts:36 | การเจรจาสงบศึก | การคืนดีหรือไกล่เกลี่ย | สงบศึก is about war | M |
| calendar/gooddays/hourUse.ts:37 | เขียนจดหมาย | ส่งข้อความหรืออีเมล | Culture, if it quotes a text | M |
| gooddays/words.th.ts (bestScoreFirstThen) | คะแนนดีสุดก่อน แล้วตามวันที่ | วันที่ดีที่สุดก่อน | Shorter | M |
| purposes.ts:131 | ศัลยกรรม / ทำหน้า | ศัลยกรรม / เสริมความงาม | ทำหน้า also = make a face | M |
| purposes.ts:167 | ไต่แรงก์ / แข่งทัวร์นาเมนต์ | แข่งจัดอันดับในเกม / แข่งทัวร์นาเมนต์ | Gamer slang | M |

## 4. Readings and life periods
| file:line | now | change to | why | |
|---|---|---|---|---|
| reading/viewWords.th.ts:6, 7 | ภาษาง่าย / ละเอียดเต็ม | แบบอ่านง่าย / แบบละเอียด | A clear pair | A |
| reading/viewWords.th.ts:9 | ภาษาง่ายมาก่อน แตะ “ดูรายละเอียด”… | อยากอ่านแบบตำรา กด “ดูรายละเอียด” ใต้หัวข้อนั้น | Translated | M |
| lifeperiods/words.th.ts:30; saju/plainView.ts:162 | เพื่อน แล้วต่อด้วยความรู้เฉพาะ | 5 ปีแรกเรื่องเพื่อน 5 ปีหลังเรื่องความรู้เฉพาะทาง | Two loose words. The 5 + 5 is confirmed: bazi/viewWords.th.ts:20, saju/plainView.ts:98 | A |
| lifeperiods/words.th.ts:29 and 17 more | ต้องออกแรงมากกว่าปกติ | ต้องเหนื่อยกว่าปกติ | ออกแรง is exercise | A |
| arts/thai/yearAheadWords.th.ts:13, 14 | เรื่อง X มีความเคลื่อนไหว | ให้ใส่ใจเรื่อง X | News language, says nothing | A |
| its topics (houseLower) | ความสูญเสีย / เคราะห์ / ศัตรู / บุตร / คู่ครอง | ของหายหรือเสียเงิน / เรื่องไม่คาดคิด / คนที่ไม่หวังดี / ลูก / แฟนหรือคู่ชีวิต | Frightening or formal alone. Culture (first three) | A |
| core/tone/words.ts:31, 32; yearahead:13, 23, 31, 39 | หนัก / ไม่ให้คะแนน | ต้องระวัง / ไม่ได้บอกว่าดีหรือร้าย | Same word as the days; "not rated" reads as a refusal | A |
| ziwei/words.th.ts:122, 131 | คุณมักเปล่งประกายที่สุดเมื่ออยู่ไกลบ้าน | ยิ่งอยู่ไกลบ้านยิ่งไปได้ดี | "Shine" translated | A |
| ziwei/words.th.ts:186, 202 | เรื่องดีไหลผ่านเพื่อน โน้มเข้าหามันได้เลย | เรื่องดีมักมาจากเพื่อน | "Lean into it" word for word | A |
| ziwei/words.th.ts:210, 214 | ลงเวลากับ | ให้เวลากับ | ลงเวลา = clock in at work | A |
| ziwei/words.th.ts:212, 215 | จะแล่นเรืออย่างไรขึ้นอยู่กับคุณ | จะทำอย่างไรต่อขึ้นอยู่กับคุณ | Translated idiom | A |
| ziwei/words.th.ts:176, 185, 189 | บทสิบปี | ช่วงสิบปี | บท belongs to books | A |
| ziwei/texts.th.ts:479 | มีแรงเสียดทาน | ติดขัดบ้าง | Physics word. Same in vedic/words.th.ts:272, 430 and bazi/words.th.ts:703 (M) | A |
| ziwei/words.th.ts:88 | คุณคือส่วนผสมของคนมีหลักการ และคนมีเสน่ห์ | คุณเป็นทั้งคนมีหลักการและคนมีเสน่ห์ | "A mix of" | M |
| ziwei/words.th.ts:160 | คุณได้อิทธิพลผ่าน… และได้ชื่อเสียงดีผ่าน… | เรื่องที่ทำให้คนฟังคุณคือ… เรื่องที่ทำให้คนชื่นชมคือ… | Translated | M |
| ziwei/texts.th.ts:190, 192; plainTexts.th.ts:77, 79 | กระหายชีวิต; กระจายตัวบางเกินไป | อยากลองทุกอย่าง; ทำหลายอย่างพร้อมกันเกินไป | "Hungry for life", "spread too thin" | M |
| vedic/words.th.ts:322, 370, 431 | บทของชีวิต, บทใหม่ที่ว่าด้วย… | ช่วงชีวิต, ช่วงใหม่เรื่อง… | As ช่วงสิบปี | M |
| vedic/words.th.ts:185 and the plain text on birth day | ดวงจันทร์กำลังโต | ข้างขึ้น | Thai has the word | M |
| vedic/words.th.ts:381-384 | ความร้อนแรงเรื่องคู่ที่หมอดูคู่ดั้งเดิมตรวจนั้นไม่มีในดวงคุณ | เรื่องคู่ ดวงคุณไม่มีโทษดาวอังคารที่ตำราอินเดียให้ระวัง | ความร้อนแรง sounds sexual | M |
| vedic/words.th.ts:344 | คุณจะรู้สึกว่าได้ทำสิ่งที่ใช่ที่สุดผ่านเรื่อง… | เรื่องที่ทำแล้วรู้สึกว่าใช่ คือ… | Translated | M |
| vedic/words.th.ts:240, 392 | มีไว้ให้ใคร่ครวญเท่านั้น | อ่านไว้เป็นแง่คิดเท่านั้น | Literary | M |
| vedic/texts.th.ts:63; plainTexts.th.ts:60 | คนชายขอบ | คนด้อยโอกาส | Academic | M |

## 5. Match, names, birth details
| file:line | now | change to | why | |
|---|---|---|---|---|
| match/words.th.ts (helps, strains), 46, 47 | ช่วย / ถ่วง | ข้อดี / ข้อควรระวัง | Sounds as if a partner is a burden | A |
| match/words.th.ts:5; names/words.th.ts:17 | คู่ครองหรือคู่แต่งงาน | แฟนหรือคู่ชีวิต | Works for dating couples too | A |
| pages/match/words.th.ts:13, 25; match/words.th.ts:54 | ทำงานข้างกัน | ทำงานด้วยกัน | "Work alongside" (also in guide.md) | M |
| match/advice.words.ts:199 | สองคนใช้ชีวิตด้วยจังหวะไม่เท่ากัน… ผลัดกันเป็นคนกำหนดจังหวะ | คนหนึ่งเร็ว อีกคนช้า คุยกันตรงๆ แล้วผลัดกันตามใจกัน | Unclear | M |
| names/words.th.ts:24; thai/words.th.ts:142; matchWords.th.ts:17 | อัปมงคล | ไม่ถูกโฉลก (กาลกิณี) | Heavy for a letter in your own name | A |
| names/words.th.ts:21 | หลักฐานมั่นคง | ฐานะมั่นคง | หลักฐาน = evidence. The line below already names the house and savings | A |
| chart/formWords.th.ts:11, 18 | ไม่ทราบเวลาเกิด / สถานที่เกิด (label only) | ไม่รู้เวลาเกิด / เกิดที่ไหน (จังหวัดหรือเมือง) | Government-form words | A |

## 6. Slang to remove
Agreed, line numbers in findings-genz.md section 4: ซวย > โชคร้าย; ลุยคนเดียว > ทำคนเดียว; ลุยงานใหญ่ > เริ่มงานใหญ่; ปิดดีล > ตกลงซื้อขาย (activity list) or ตกลงธุรกิจ (sentences); ความเป๊ะเกินเหตุ > ความเจ้าระเบียบเกินไป; ความเฮง > ความโชคดี; ผัวแก่ > สามีแก่; สายมูนิยมมา > คนนิยมมา. Also ฝรั่ง as a tradition > ตะวันตก. Chants and source titles stay.

## 7. Gen Z's own rows (Z)
I agree with them. Gen Z has no objection to the wording of my M rows, but hasn't read the Zi Wei or Vedic pages. Culture should check thai/words.th.ts:395 "ดวงคุณมีดาวดีคอยคุ้มครอง": it says more than "good stars in the four main places".

## 8. For the coder, not wording
With only Thai chosen, home says "ควรเลี่ยง" and Today says "ดีมาก" for the same person and day. HomePage.tsx's comment says the home line works out every art, so it seems not to follow the choice.

## 9. What was read
On screen, in Thai: home, more, today, settings, export, year ahead, match, names (name part), calendar, festivals (Thai list), birth details, the Thai reading, most of a Zi Wei reading, the plain part of a Vedic reading; good days for signing a contract (first part) and the top results for moving house and a new job; the house list (titles and summaries). In source: names (phone, plate), install, good days, match and export labels; some long lines were cut off in my view.
Not read: Bazi, Saju, Western, Nine Star Ki, numerology and flying stars readings; pray, dreams, signs, charms, compass and learn pages; opened house articles; the printed planner.
