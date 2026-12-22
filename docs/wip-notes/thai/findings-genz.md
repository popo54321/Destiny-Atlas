# Gen Z word choice findings (22 Dec 2026)

Rule from Po: no slang at all; only the app's name and มู (มูเตลู) stay. Paths are under `src/`; line numbers may move. **A** = agreed with the late Gen Y expert. **Z** = my own finding, not discussed.

## 1. Words used across the app
| file:line | now | change to | why | |
|---|---|---|---|---|
| app/words.th.ts:22; sections/charts/words.th.ts:13; pages/match/words.th.ts:36,38; pages/export/words.th.ts:31 | สมพงษ์, ดวงสมพงษ์ | ดวงคู่ (small note: ดวงสมพงษ์) | On a tab, สมพงษ์ alone reads as an older man's name | A |
| shared/lens/words.th.ts:5; app/words.th.ts:29 | ดูศาสตร์ไหน | ดูดวงแบบไหน | What people would ask | A |
| app/words.th.ts:14 | เกี่ยวกับศาสตร์ | ที่มาของแต่ละศาสตร์ | Says what the page has | A |
| core/agree/words.th.ts:14-64; learn/articles/combine.th.ts | มีสายเดียวที่ดูเรื่องนี้ / 3 ใน 5 สายเห็นตรงกัน / สายจีนว่าดี / คุณถือสายไหนมากที่สุด | มีตำราเดียวที่ดูเรื่องนี้ / 3 ใน 5 ตำราเห็นตรงกัน / ตำราจีนว่าดี / เชื่อตำราไหนมากที่สุด | สายเดียว is also a spaghetti-strap top; สาย + word is the pattern of สายมู. These lines count traditions, not arts, so ศาสตร์ would make the count false. systems/togetherWords.th.ts:80,83,88,91 compares arts, so there: เทียบกับศาสตร์อื่น (Gen Y found this) | A |
| sections/charts/words.th.ts:9; pages/readings/words.th.ts:8,14,28; people/profileWords.th.ts:18; pages/home/words.th.ts:12,13 | อ่านดวง, อ่านดวงเต็ม | ดูดวง, ดูดวงแบบเต็ม | People say ดูดวง | A |
| sections/charts/words.th.ts:11; pages/yearahead/words.th.ts:14 | ปีข้างหน้า | tab: ดวง 12 เดือน; title: ดวง 12 เดือนข้างหน้า | ปีข้างหน้า sounds like next calendar year | A |
| app/words.th.ts:25 | หาวันดีสำหรับ… | หาฤกษ์ | One page, one name | A |
| pages/today/words.th.ts:10,13; pages/today/plainToday.ts:31 | แท็บวันดี | หน้าหาฤกษ์ | No tab has the name วันดี | A |
| shared/answer/words.th.ts:5; pages/today/words.th.ts:56; pages/yearahead/words.th.ts:32 (and every line that quotes “ปรับ”) | ปรับ | เปลี่ยนตัวเลือก | ปรับ alone also means a fine | A |
| pages/today/words.th.ts:36; pages/yearahead/words.th.ts:20 | ไม่เลือกเลย | ล้างทั้งหมด | Usual app wording | A |
| everywhere | แตะ | กด | Everyday word on a phone | A |
| everywhere | ข้อมูลเกิด | ข้อมูลวันเกิด | The natural phrase | A |
| everywhere | เจ้าวัว, วัว | น้องวัว | Warmer; one name for the cow | A |
| reading/viewWords.th.ts:6,7 | ภาษาง่าย / ละเอียดเต็ม | แบบอ่านง่าย / แบบละเอียด | A clear pair | A |
| chart/formWords.th.ts:11,18 | ไม่ทราบเวลาเกิด / สถานที่เกิด | ไม่รู้เวลาเกิด / เกิดที่ไหน (จังหวัดหรือเมือง) | Reads like a government form | A |
| people/profileWords.th.ts:7,8 | ดาวน์โหลดทั้งหมด / โหลดจากไฟล์ | บันทึกรายชื่อเป็นไฟล์ / เปิดรายชื่อจากไฟล์ | The two look alike. In install/words.th.ts:35 change only the second: the first names a button in the OLD app | A |
| sections/charts/words.th.ts:19; pages/export/words.th.ts:7,10 | ส่งออก / ส่งออกให้ Claude / สร้างเอกสาร | เอาดวงไปถาม AI / เอาดวงไปถาม Claude / สร้างไฟล์ | ส่งออก is goods trade | A |
| pages/export/words.th.ts:19 | กำหนดเอง | เลือกวันเอง | Says what you pick | A |
| pages/export/words.th.ts:28 | บุคคล | ดูดวงให้ใคร | A form word | Z |
| screens that print 2026-12-22 or a bare 2027 | 2026-12-22; ปี 2021 ถึง 2036 | 22 ธ.ค. 2569; ปี 2564 ถึง 2579 | One page mixes พ.ศ. and ค.ศ. | A |

## 2. Old or formal words that need an everyday one first
For labels and plain text. The detail text under each toggle keeps its terms.
| file:line | now | change to | why | |
|---|---|---|---|---|
| pages/match/words.th.ts:5; pages/names/words.th.ts:17; plain text in arts/thai and arts/bazi | คู่ครอง, คู่ครองหรือคู่แต่งงาน | แฟนหรือคู่ชีวิต | Must also work for people who are dating | A |
| arts/thai/yearAheadWords.th.ts:13,14 (through houseLower) | บุตร | ลูก | Formal | A |
| same | เคราะห์ / ศัตรู / ความสูญเสีย | เรื่องไม่คาดคิด / คนที่ไม่หวังดี / ของหายหรือเสียเงิน | Frightening as bare labels. The cultural expert still has to check these against the houses | A |
| arts/thai/words.th.ts:27-60 | บิดา มารดา สตรี | พ่อ แม่ ผู้หญิง | Formal | A |
| pages/names/words.th.ts:23; arts/thai/lucky.ts; arts/thai/words.th.ts:141 | ผู้ใหญ่อุปถัมภ์, มีคนอุปถัมภ์, ผู้อุปถัมภ์ | มีคนคอยช่วย | อุปถัมภ์ is a textbook word | A |
| pages/names/words.th.ts:24; arts/thai/lucky.ts:130,140 | อัปมงคล, ดาวอับ | in a sentence: ไม่ถูกโฉลกกับคุณ (กาลกิณี); on the colour card: สีที่ควรเลี่ยงวันนี้ (กาลกิณี) | ดาวอับ is unknown; กาลกิณี is what people search | A |
| pages/names/words.th.ts:21 | หลักฐานมั่นคง | ฐานะมั่นคง | หลักฐาน now reads as evidence (Gen Y's wording, better than my บ้านและเงินเก็บ, which repeats the next line) | A |
| pages/readings/words.th.ts:24 | จุดที่มาบรรจบกัน | ตรงไหนที่ตรงกัน | Translated from "where they meet" | Z |
| calendar/purposes.ts:58 | งานเลี้ยงฉลองมงคลสมรส | งานเลี้ยงแต่งงาน | Invitation-card Thai | Z |
| calendar/purposes.ts:133 | เยี่ยมผู้ป่วย | เยี่ยมคนป่วย | Hospital-sign Thai | Z |

## 3. Translated, or trying too hard
| file:line | now | change to | why | |
|---|---|---|---|---|
| pages/today/words.th.ts:59; pages/today/plainToday.ts:31,49 | ทำอะไร: เรื่องสำคัญทั่วไป / วันนี้ไม่เหมาะกับ “เรื่องสำคัญทั่วไป” | ดูวันสำหรับ: เรื่องสำคัญ / วันนี้ไม่เหมาะกับเรื่องสำคัญ (rename the topic to เรื่องสำคัญ, calendar/purposes.ts:51) | Menu text dropped into a sentence | A |
| core/agree/words.th.ts:26 | ไม่ใช่วันของการเงิน / ยังไม่ชัดเรื่อง X | วันนี้ไม่เหมาะกับเรื่องเงิน (under a month: เดือนนี้…) / เรื่อง X แต่ละตำราเห็นไม่ตรงกัน | "Not a day for", also printed under months | A |
| arts/thai/yearAheadWords.th.ts:13,14 | เรื่อง X มีความเคลื่อนไหว | ให้ใส่ใจเรื่อง X | Sounds like a news report and says nothing | A |
| core/tone/words.ts:32; pages/yearahead/words.th.ts:31 | ไม่ให้คะแนน | ไม่ได้บอกว่าดีหรือร้าย | Reads as a refusal | A |
| core/tone/words.ts:31; pages/yearahead/words.th.ts:13,23,39 | หนัก (month mark) | ต้องระวัง | Same word as for days | A |
| lifeperiods/words.th.ts:29; arts/bazi/plainLuck.ts:167,168; planner/words.th.ts:30 | ต้องออกแรงมากกว่าปกติ | ต้องเหนื่อยกว่าปกติ | ออกแรง is lifting or exercise | A |
| lifeperiods/words.th.ts:30; arts/saju/plainView.ts:162 | เพื่อน แล้วต่อด้วยความรู้เฉพาะ | 5 ปีแรกเรื่องเพื่อน 5 ปีหลังเรื่องความรู้เฉพาะทาง | Two loose words mean nothing; Gen Y checked that they are two halves of ten years | A |
| pages/today (score line) | ดี 0 จาก 1 ศาสตร์ ไม่ดี 0 | กลางๆ when nobody votes; else ศาสตร์ที่ว่าดี 1 · ว่าไม่ดี 0 | Reads like an error | A |
| pages/match/words.th.ts:30,31,46,47 | ช่วย / ถ่วง | ข้อดี / ข้อควรระวัง | ถ่วง sounds as if one person is a burden | A |
| arts/bazi/lucky.ts:97 | ใส่สีมงคลของคุณเองช่วยถ่วง | ใส่สีมงคลของคุณช่วยได้ | ถ่วง is negative | A |
| arts/bazi/words.th.ts:574 | อะไรเติมพลังให้คุณ | อะไรช่วยคุณได้ | "What recharges you" | Z |
| arts/bazi/words.th.ts:604 | แรงขับในตัวคุณ | นิสัยที่เด่นของคุณ | "Your inner drive" | Z |
| arts/bazi/words.th.ts:598 | ชีวิตคุณมักเดินแบบไหน | ชีวิตคุณมักเป็นแบบไหน | Not how people say it | Z |
| arts/bazi/words.th.ts:702 | ด้านที่ไปด้วยกันดีและด้านที่เสียดสี | เรื่องที่เข้ากันและเรื่องที่ขัดกัน | เสียดสี also means sarcastic | Z |
| arts/bazi/words.th.ts:709 | เมื่อด้านที่ขรุขระปะทุขึ้นมา ให้พึ่งด้านที่ราบรื่น | เวลามีเรื่องขัดกัน ให้หันไปหาเรื่องที่ไปได้ดี | A mixed metaphor | Z |
| arts/bazi/words.th.ts:421 | มองคำวิจารณ์เป็นการขัดเงา ไม่ใช่การโจมตี และยอมให้ดีพอเป็นดีพอบ้าง | คำติช่วยให้คุณเก่งขึ้น อย่าเพิ่งน้อยใจ และไม่ต้องให้ทุกอย่างสมบูรณ์แบบ | Word-for-word English | Z |
| arts/bazi/plainChart.ts:53; arts/bazi/words.th.ts:474 | รากเหง้าครอบครัว | ครอบครัวที่โตมา | Heavy, old-fashioned | Z |
| arts/bazi/words.th.ts:698 | จนกว่าปีที่ใช่จะมาเติม | จนกว่าจะถึงปีที่ช่วยเรื่องนี้ | Dating-advice tone | Z |
| arts/thai/words.th.ts:365,370 | พลังชีวิตไปทางไหน / พลังชีวิตส่วนใหญ่ของคุณไปอยู่ที่เรื่อง… | คุณทุ่มเทให้เรื่องไหน / เรื่องที่มีผลกับชีวิตคุณมากคือ… | Says what it means | Z |
| arts/thai/words.th.ts:380 | จึงกินพื้นที่ในชีวิตคุณมาก | จึงสำคัญกับชีวิตคุณมาก | "Takes up space in your life" | Z |
| arts/thai/words.th.ts:400,406,407 | ด้านต่างๆ ของคุณทำงานร่วมกันอย่างไร / ใช้คู่นี้ให้เป็นประโยชน์ / ให้เวลาและพื้นที่กับแต่ละด้านแยกกัน | นิสัยแต่ละด้านเข้ากันไหม / สองอย่างนี้ช่วยกัน ใช้ให้เต็มที่ / ทำทีละอย่าง อย่ารีบ | Therapy English | Z |
| arts/thai/words.th.ts:395 | มีพลังดีๆ อยู่ในมุมหลักทั้งสี่ของดวง | ดวงคุณมีดาวดีคอยคุ้มครอง | "Four corners" means nothing to a beginner | Z |
| lifeperiods/words.th.ts:24,25 | ชีวิตสี่บท / อารมณ์ของชีวิต | ชีวิตสี่ช่วง / เรื่องหลักของชีวิต | Book-blurb wording | Z |
| match/plainView.th.ts:83 | ความเข้มข้น | ความจริงจัง | ความเข้มข้น is for coffee | Z |
| pages/signs/words.th.ts:22,26 | แล้วแต่กรณี / ความจริงที่รู้กัน | มีทั้งดีและร้าย / ข้อเท็จจริง | Legal wording; not the usual phrase | Z |

Zi Wei: Gen Y read it and I didn't. I agree with the wording in Gen Y's six fixes (see findings-geny.md).

## 4. Slang to remove (Po's rule), all agreed
| file:line | now | change to |
|---|---|---|
| sections/pray/thailandRegions.ts:29,255 | สายมูนิยมมา… | คนนิยมมา… |
| sections/pray/thailandRegions.ts:255 | ความเฮง | ความโชคดี |
| sections/signs/animals.ts:212,223; sections/signs/home.ts:100 | จะซวย, ยิ่งซวย | จะโชคร้าย, ยิ่งโชคร้าย |
| arts/saju/words.th.ts:131,165,587; arts/vedic/plainTexts.th.ts:14 | ลุยคนเดียว | ทำคนเดียว |
| arts/bazi/words.th.ts:591 | ลุยงานใหญ่ | เริ่มงานใหญ่ |
| calendar/purposes.ts:106 | เซ็นสัญญา / ปิดดีล | เซ็นสัญญา / ตกลงซื้อขาย |
| planner/words.th.ts:10; arts/flyingstars/words.th.ts:141; sections/pray/thailandEast.ts:68; arts/numerology/texts.th.ts:269 | ปิดดีล | ตกลงธุรกิจ (numerology: บีบให้ตัดสินใจซื้อ) |
| arts/western/words.th.ts:64 | ความเป๊ะเกินเหตุ | ความเจ้าระเบียบเกินไป |
| sections/signs/taboos.ts:160 | จะได้ผัวแก่ | จะได้สามีแก่ |

Keep: the spoken blessings "เฮง เฮง" in pray/asiaMore.ts:143 and pray/thailand.ts:158, and article titles in source lists (quotations). guide.md still allowed "มู / สายมู" for shrines and charms when I last looked; สายมู should come out.

## 5. Bug
arts/thai/words.th.ts:396 prints "เรื่องเรื่องรัก และความคิด…", because the label already starts with เรื่อง.

## 6. Good as it is
หาฤกษ์, ทำนายฝัน, ลางบอกเหตุ, แก้เคล็ด, แก้ชง, ที่ขอพร, ร้อยกำไล, เบอร์มงคล, เช็ก, สวัสดีจ้า, "รวมทุกเรื่องมู จากทั่วโลก". Dreams, signs and festivals read naturally.

## 7. What was read
On screen, as text: home, today, names, compatibility, settings, lucky home, compass, festivals (Thai), dreams (first part), signs (most), charms (start), places to pray (about the first 18), year ahead (first 9 months, Thai art), the Thai reading (to the life periods) and the Bazi reading (most of it, to "the ten years you are in").
Words files: app, install, home, people, birth form, lens, today, calendar, good days, year ahead, match, match advice, planner, export, readings, charms, dreams, signs, pray, core/agree; most of names; activities up to line 136.
Not read: Zi Wei, Saju, Vedic, Western, Nine Star Ki, numerology and flying stars readings; learn articles; most of the changelog; detail pages of single dreams, signs, stones and places; good days results; the calendar on screen. Of these, the text in src/ only had word searches.
