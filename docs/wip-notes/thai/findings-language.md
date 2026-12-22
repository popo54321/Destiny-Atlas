# Thai language findings (stage 1)

Other builders are merging while this was written, so line numbers can drift by a few lines: find each row by its "now" text. "…" and joined "/" mean several strings or a filled-in template. Sections A to L and O were checked by the cultural expert.

## A. Shell, install, settings, people
| file:line | now | change to | why | severity |
|---|---|---|---|---|
| src/app/words.th.ts:22 (bottom tab) | สมพงษ์ | ดวงคู่ | alone it reads as an older man's name | wrong |
| src/app/words.th.ts:20 | ดวงฉัน | ดวงของฉัน | clipped, not said | better |
| src/app/words.th.ts:16 (26 places in all) | ข้อมูลเกิด | ข้อมูลวันเกิด | not a Thai phrase | weird |
| src/app/words.th.ts:25 | หาวันดีสำหรับ… | หาฤกษ์ | half a sentence as a label; the page is called หาฤกษ์ | weird |
| src/app/words.th.ts:11 | ทุกอย่างคำนวณในเบราว์เซอร์ของคุณ | คำนวณในเครื่องคุณ ไม่ส่งข้อมูลไปไหน | few say เบราว์เซอร์, and the Android app shows none | weird |
| src/app/words.th.ts:15 | แต่ละศาสตร์มาจากไหนและทำงานอย่างไร | แต่ละศาสตร์มาจากไหน ดูกันอย่างไร | "how it works" word for word | better |
| src/app/words.th.ts:29 | ภาษา (Language) ดูศาสตร์ไหน และอัปเดตแอป | ภาษา ศาสตร์ที่ใช้ และอัปเดตแอป | keep "Language" only on the language switch, for people who can't read Thai | better |
| src/app/words.th.ts:30 | ทุกหน้าจะแสดงเป็นภาษาที่เลือก | เปลี่ยนแล้วทุกหน้าจะเป็นภาษานี้ | stiff | better |
| src/install/words.th.ts:5, :7; changelog.ts:47 | ใช้ได้แม้ไม่มีอินเทอร์เน็ต | ไม่มีเน็ตก็ใช้ได้ | English order | better |
| src/install/words.th.ts:16, :32; changelog.ts:48 | จะดาวน์โหลดอัปเดตไว้เบื้องหลัง แล้วเปลี่ยนให้ตอนเปิดแอปครั้งหน้าหรือตอนพักแอป | จะดาวน์โหลดอัปเดตไว้ให้เอง เปิดแอปครั้งหน้าก็เป็นเวอร์ชันใหม่ | "เบื้องหลัง" and "พักแอป" are engineers' words | weird |
| src/install/words.th.ts:35 | ต้องย้ายครั้งเดียว: ในแอปตัวเก่า ไปที่ข้อมูลเกิดแล้วกด… | ย้ายเองครั้งเดียวก็พอ เปิดแอปตัวเก่า ไปที่ข้อมูลวันเกิด กด “บันทึกรายชื่อเป็นไฟล์” แล้วเปิดแอปใหม่ กด “เปิดรายชื่อจากไฟล์” | unclear; name the buttons | better |
| src/people/profileWords.th.ts:11 | ลบ ${label} ออกจากเบราว์เซอร์นี้ไหม | ลบข้อมูลของ ${label} ใช่ไหม ลบแล้วเอาคืนไม่ได้ | say what is lost | weird |
| src/people/profileWords.th.ts:13 | ข้อมูลทั้งหมดอยู่ในเบราว์เซอร์นี้ ไม่ได้ส่งไปที่ไหน | ข้อมูลทั้งหมดเก็บอยู่ในเครื่องนี้ ไม่ได้ส่งไปไหน | same | weird |
| src/people/profileWords.th.ts:14 | ข้อมูลเกิดจึงไม่ถูกแก้หรือลบโดยไม่ตั้งใจ | จะได้ไม่เผลอแก้หรือลบ | passive | better |
| src/people/profileWords.th.ts:15 | มีเสาละหนึ่งเสาสำหรับปี เดือน วัน และยามที่เกิด | มี 4 เสา คือ ปี เดือน วัน และยามที่เกิด | "one pillar per pillar": broken Thai | wrong |
| src/people/people.ts:88 | คนที่${n} | คนที่ ${n} | missing space before the number | better |
| src/chart/formWords.th.ts:27, :29 | ไปทางตะวันออกหรือตะวันตกแค่ไหน | ตำแหน่งตะวันออก-ตะวันตก (ลองจิจูด) | no subject, reads as a question | weird |
| src/chart/formWords.th.ts:31 | เวลาออมแสง | การปรับนาฬิกาหน้าร้อนของต่างประเทศ | almost nobody knows เวลาออมแสง | weird |
| src/chart/formWords.th.ts:33 | ใกล้รอยต่อระหว่างยาม | ใกล้เวลาเปลี่ยนยาม | seam metaphor | better |
| src/chart/formWords.th.ts:17; systems.th.ts; togetherWords.th.ts; match; planner | กว้า / กั้ว / กัว | เลขกัว | one term, three spellings | wrong |
| lens/words.th.ts:6, :8, :13, :21; core/agree/words.th.ts (whole file); readings; good days; systems/togetherWords.th.ts; learn/articles/combine.th.ts | ชาติ / สาย / กลุ่มศาสตร์ / สายศาสตร์ / วัฒนธรรม | ตำรา: "ตำราจีน", "3 ใน 5 ตำราเห็นตรงกัน", "มีตำราเดียวที่ดูเรื่องนี้" | five names for one thing; "สายเดียว" looks like สายเดี่ยว (a strappy top) | weird |
| src/shared/pageGuardWords.th.ts:5 | หน้านี้มีข้อผิดพลาด | หน้านี้เปิดไม่ได้ | "has an error" | better |
| src/shared/pageGuardWords.th.ts:8 | ล้างการตั้งค่าการแสดงผลแล้วลองใหม่ | กลับไปใช้ค่าเดิมของหน้านี้ แล้วลองใหม่ | two การ | better |
| home:7, :18; shelf:13; charms:9; names:9; signs:8; pray:8; dreams:8; festivals:8 (words.th.ts of each page) | เจ้าวัว / วัว | น้องวัว | one mascot, three names | weird |
| src/pages/home/words.th.ts:14, :16 | จะมีตามมา / ที่ว่างไว้ ยังไม่เริ่มทำ | เร็วๆ นี้ | a literal "placeholder" | weird |
| everywhere | แตะ and กด mixed | กด | one verb for one action | better |

## B. Today, year ahead, compatibility, good days, calendar, export
| file:line | now | change to | why | severity |
|---|---|---|---|---|
| src/pages/today/words.th.ts:10, :13; plainToday.ts:26, :31 | แท็บวันดี | หน้าหาฤกษ์ | no tab has that name, so people can't find it | wrong |
| today:20, yearahead:15, match:38 and :43, gooddays:41, planner/words.th.ts:31 | แท็บข้อมูลเกิด | หน้าข้อมูลวันเกิด | it is under เพิ่มเติม, not a tab | wrong |
| today:43; export/ExportPage.tsx:197; gooddays:42 (หน้าคำทำนาย) | แท็บอ่านดวง | หน้าดวงของฉัน | same | wrong |
| src/pages/today/words.th.ts:16 | นับศาสตร์ที่ให้ดี แล้วหักศาสตร์ที่ให้ไม่ดีออก | เอาจำนวนศาสตร์ที่ว่าดี ลบด้วยจำนวนที่ว่าไม่ดี | "ให้ดี" is not Thai | wrong |
| src/pages/today/words.th.ts:18 | เวลาตาม${placeName} | เวลาของ${placeName} | "time following Bangkok" | weird |
| src/pages/today/words.th.ts:24 | แถบสีให้คะแนนชั่วโมงของแต่ละศาสตร์สำหรับเรื่อง “…” … | แถบสีบอกว่าแต่ละช่วงดีแค่ไหนสำหรับ “…” อยากดูเรื่องอื่น กด “เปลี่ยนตัวเลือก” | too long; a bar doesn't give a score | weird |
| src/pages/today/words.th.ts:25 | ใช้เป็นความเชื่อไว้ประกอบการคิด ไม่ใช่คำสัญญาว่าจะเป็นอย่างนั้น | เป็นความเชื่อส่วนบุคคล โปรดใช้วิจารณญาณ | "a promise that it will be so" | weird |
| src/pages/today/words.th.ts:39, :40 | คำนวณสำหรับ ${x2} โดยเฉพาะ ทุกศาสตร์เทียบวันนี้กับดวงของคนนี้ | คิดจากดวงของ ${x2} โดยเฉพาะ | says it twice; "คนนี้" about the reader | weird |
| src/pages/today/words.th.ts:41, :42 | ใส่ข้อมูลวันเกิดเพื่อให้เป็นของคุณเอง | อยากได้สีของตัวเอง ใส่วันเกิดก่อน | "to make it yours" | better |
| src/pages/yearahead/words.th.ts:7-13 | ให้เครื่องหมายของเดือน … ฝั่งหนึ่งต้องนำอีกฝั่งสองศาสตร์ | แต่ละเดือนมีป้าย ดี กลางๆ หรือต้องระวัง ตามที่ศาสตร์ส่วนใหญ่ว่าไว้ ถ้าสูสีกันให้เป็นกลางๆ | reads like a rulebook; the counting goes under Details | weird |
| src/pages/yearahead/words.th.ts:23, :39, :40 | เดือนที่หนักที่สุด / หนัก | เดือนที่ต้องระวังที่สุด / ต้องระวัง | "หนัก" alone is unclear, and grim | better |
| src/pages/yearahead/words.th.ts:14; sections/charts/words.th.ts:11 | ปีข้างหน้า | ดวง 12 เดือนข้างหน้า | a time, not a page name | weird |
| src/pages/yearahead/words.th.ts:26 | แต่ละศาสตร์อ่านปีอย่างไร | แต่ละศาสตร์ดูดวงปีอย่างไร | object missing | weird |
| src/pages/yearahead/words.th.ts:28 | ดาวเหินอ่านบ้าน ไม่ได้อ่านคน | ฮวงจุ้ยดูบ้าน ไม่ได้ดูคน | "อ่านบ้าน" | weird |
| match page :13, :19, :25; src/match/words.th.ts:54 | ทำงานข้างกัน | ทำงานด้วยกัน | "side by side" word for word | weird |
| match page :17 (20 uses app-wide: planner:30, lifeperiods:29, plainDay.ts:148, match/words.th.ts:53) | ต้องออกแรง | couples: ต้องปรับเข้าหากัน; days, months, periods: ต้องเหนื่อยกว่าปกติ | ออกแรง is physical | weird |
| match page :21 | มีเรื่องกระทบกระทั่งที่ต้องดูแล | มีขัดใจกันบ้าง ค่อยๆ คุยกัน | you don't look after friction | weird |
| match page :23 | ศาสตร์ส่วนใหญ่เห็นเรื่องกระทบกระทั่งมากกว่าความราบรื่น … | ศาสตร์ส่วนใหญ่ว่าคู่นี้ขัดกันง่าย ต้องใจเย็นและใส่ใจกันหน่อย แต่ไม่ได้แปลว่าไปด้วยกันไม่ได้ | noun pile | weird |
| match page :26; match/words.th.ts:54 | มิตรภาพนี้ต้องออกแรงรักษา | เป็นเพื่อนกันได้ แต่ต้องคอยใส่ใจกัน | "takes work" | weird |
| match page :30, :31 | ช่วย / ถ่วง | ข้อดี / ข้อควรระวัง | ถ่วง alone is unclear | weird |
| match page :42 | ดูคู่แบบ | ดูในฐานะ | followed by เพื่อน, หุ้นส่วน | better |
| src/match/plainView.th.ts:23 | สัญชาตญาณสวนทางกัน จึงมีปะทะและเรื่องเปลี่ยนกะทันหันได้ | คิดกันคนละทาง ทะเลาะกันง่าย และมักมีเรื่องพลิกกะทันหัน | "มีปะทะ" is ungrammatical | wrong |
| src/match/plainView.th.ts:55 | ในชีวิตส่วนตัวด้วยกัน | เวลาอยู่ด้วยกันสองคน | glued prefix | weird |
| src/match/plainView.th.ts:78, :94, :95 | แรงขับ | สิ่งที่อยากทำ | psychology word; many read it as sex drive | weird |
| src/match/plainView.th.ts:91 | ${pa}ของ ${a} ${verb}${pb}ของ ${b}: "วิธีรักของ A สวนทางกับแรงขับของ B" | a written sentence for each common pair, e.g. "A รักแบบใจเย็น แต่ B ใจร้อน" | glued parts make a sentence nobody says | weird |
| src/match/advice.words.ts:144 | ติที่ปัญหา ไม่ใช่ที่ตัวคน … อย่าคุยกลางการทะเลาะ | ว่ากันที่เรื่อง อย่าว่าที่ตัวคน เรื่องใหญ่รอให้ใจเย็นก่อนค่อยคุย | "กลางการทะเลาะ" | weird |
| src/match/advice.words.ts:164 | เผื่อที่ให้ปรับ | เผื่อเปลี่ยนแผนไว้บ้าง | "leave room" | weird |
| src/match/advice.words.ts:199 | ใช้ชีวิตด้วยจังหวะไม่เท่ากัน … ผลัดกันเป็นคนกำหนดจังหวะ | คนหนึ่งใจร้อน อีกคนใจเย็น คุยกันตรงๆ แล้วผลัดกันตามใจบ้าง | "set the pace" | weird |
| src/match/advice.words.ts:205 | อย่าให้อารมณ์ส่วนตัวมีผลกับการตัดสินใจ | เรื่องงานอย่าเอาอารมณ์มาตัดสิน | stiff | better |
| src/pages/gooddays/words.th.ts:27, :28, :31, :35 | เอา 10 วันที่ดีที่สุดไปเลย / แต่ละนัดใช้ / ดาวน์โหลด ${x} วันที่ดีที่สุด | เลือกวันที่ดีที่สุด 10 วันเลย / ลงปฏิทินเป็น / ดาวน์โหลดวันที่ดีที่สุด ${x} วัน | number before noun; "แต่ละนัดใช้" is no label | wrong |
| src/pages/gooddays/words.th.ts:43 | จะข้ามหลักที่ดูเฉพาะตัวไป (การชงกับดวงของคุณ วันเกิดในสัปดาห์ …) | ถ้าไม่ใส่วันเกิด จะไม่ได้ดูเรื่องเฉพาะตัว เช่น วันไหนชงกับคุณ | "วันเกิดในสัปดาห์" = weekday of birth | weird |
| src/pages/gooddays/words.th.ts:52 | แต่ละศาสตร์ตัดสินทุกวันด้วยหลักเลือกวันแบบดั้งเดิมของตัวเอง … | แต่ละศาสตร์มีวิธีเลือกวันของตัวเอง วันที่ศาสตร์ส่วนใหญ่ว่าดีอยู่บนสุด อยากรู้เหตุผล กดที่วันนั้น | about 8 lines on a phone | weird |
| src/pages/gooddays/words.th.ts:68 | เพื่อค้นให้หลายวันขึ้น | เพื่อค้นหลายวันกว่านี้ | wrong word order | wrong |
| src/pages/gooddays/words.th.ts:46 | ใส่วันที่ ${iso} (2026-12-22) | ใส่วันที่ 22 ธ.ค. 2569 | raw date, read out by screen readers | wrong |
| src/calendar/purposes.ts:106 | เซ็นสัญญา / ปิดดีล | เซ็นสัญญา / ตกลงธุรกิจ | business slang; planner/words.th.ts:10 too | wrong |
| src/calendar/purposes.ts:169 | ไต่แรงก์ / แข่งทัวร์นาเมนต์ | แข่งจัดอันดับในเกม / แข่งทัวร์นาเมนต์ | gamers' slang | wrong |
| src/calendar/purposes.ts:79 | รีโนเวท | รีโนเวต | spelling; systems.th.ts has รีโนเวต | better |
| src/pages/gooddays/CalendarFileCard.tsx:35, :36 | กด Add All … เมนู Settings แล้วเลือก Import & export | กด “เพิ่มทั้งหมด” … เมนู “การตั้งค่า” แล้วเลือก “นำเข้าและส่งออก” | a Thai phone shows Thai buttons | weird |
| src/pages/gooddays/AlmanacDetails.tsx:28 | วันทางเหลือง / วันทางดำ | วันดี (ทางเหลือง 黃道) / วันไม่ค่อยดี (ทางดำ 黑道) | means nothing alone | better |
| src/calendar/plainDay.ts:139, :157, :160; systems/togetherWords.th.ts | วันอ่อน / ยามอ่อน / ทิศอ่อน | ไม่ค่อยดี | "weak" word for word | weird |
| src/calendar/plainDay.ts:51, :147; planner/words.th.ts:20 | หนักกับคุณ | วันนี้ต้องระวังหน่อย | "hard on you" | weird |
| src/calendar/plainDay.ts:154 | แตะเรื่อง${a}ของคุณ | เกี่ยวกับเรื่อง${a} | "touches your…" | weird |
| src/calendar/plainDay.ts:158 | ชี้ค้างที่ยาม | กดที่ยาม | no pointer on a phone | wrong |
| src/calendar/gooddays/hourUse.ts:36 | การเจรจาสงบศึก | การคืนดีกัน | war talk | weird |
| src/pages/calendar/words.th.ts:19 | จุดเขียว วันดีสำหรับคุณ จุดแดง วันที่ต้องระวัง วงเทา มีทั้งดีและไม่ดี … | จุดเขียวคือวันดีของคุณ จุดแดงคือวันที่ต้องระวัง วงเทาคือกลางๆ จุดสองสีคือแต่ละศาสตร์เห็นไม่ตรงกัน | spaces don't show which goes with which | weird |
| src/pages/export/words.th.ts:28 | บุคคล | คน | form language | better |
| src/pages/export/words.th.ts:9 | ทำใหม่อีกครั้ง | สร้างใหม่ | the button is สร้างไฟล์ | better |
| src/pages/export/words.th.ts:39 | ผลวันดีสำหรับ | วันที่เหมาะกับ | dangling | weird |
| src/core/agree/words.th.ts:22 | ควรเลี่ยงสำหรับ${p} | ไม่เหมาะกับ${p} | "avoid for…" | wrong |
| src/core/agree/words.th.ts:26 | ไม่ใช่วันของ${…} | ไม่เหมาะกับ${…} | "not a day of love" | weird |
| src/core/agree/words.th.ts:50; learn/articles/combine.th.ts:15 | ให้อารมณ์เดียวทั้งวัน | ให้ผลเดียวทั้งวัน | "mood" word for word | wrong |
| src/core/agree/words.th.ts:42 | นับเป็นเสียงค้านหนักของสายนั้น แต่ไม่ได้กดผลรวมลงเอง | มีตำราเดียวที่ห้าม จึงเตือนไว้ แต่ไม่ได้เปลี่ยนผลรวม | mechanism, not meaning | weird |
| src/yearahead/words.th.ts:51, :52 | เดือนที่นิ่ง / ไม่มีแรงใหญ่จากข้างนอกมากระทบ เดือนนี้จึงไปตามแรงของคุณเอง | เดือนเรียบๆ / ไม่มีเรื่องใหญ่มากวน ทำตามแผนที่วางไว้ได้ | outside forces | weird |
| src/yearahead/words.th.ts:58 | ชีวิตจะขอให้คุณรับผิดชอบแบบผู้ใหญ่ในอีกขั้น | ช่วงนี้ต้องรับผิดชอบมากขึ้น | "life will ask you" | weird |
| src/lifeperiods/words.th.ts:24, :25 | ช่วงรุ่ง (pinnacle) / อารมณ์ของชีวิต / โปรเกรส | โอกาสของช่วงนี้ / เรื่องที่ใส่ใจในช่วงนั้น / ดาวอาทิตย์เดินตามอายุ | English letters; unknown words | weird |
| src/lifeperiods/words.th.ts:39-45 | การเริ่มอะไรใหม่อย่างกล้าๆ / ความมั่นใจและการให้คนเห็น / งานและการทำให้ถูกต้อง | กล้าเริ่มอะไรใหม่ / มั่นใจ กล้าแสดงออก / งานและความเรียบร้อย | การ/ความ lists; "กล้าๆ" sounds hesitant | weird |
| every art but Thai: lifeperiods:47-54, yearahead:35, match, gooddays, compass:15-24 | bare 2027 | พ.ศ. 2570 | settled rule | wrong |
| src/systems/systems.th.ts:18, :57 (11 uses with groups.th.ts) | จังหวะชีวิต / บอกจังหวะ | ช่วงไหนดี ช่วงไหนต้องระวัง | "timing" as จังหวะ | weird |
| src/systems/systems.th.ts:34 | บทบาทแปดอย่างที่ดาวแต่ละดวงเล่นในชีวิตคุณ | ดาวไหนดูแลเรื่องไหนในชีวิต มี 8 เรื่อง | "roles planets play" | weird |
| src/systems/togetherWords.th.ts:68 | จึงเหมาะกับคุณเป็นสองเท่า … ไม่ได้ช่วยและไม่ได้ทำร้าย | จึงยิ่งเหมาะกับคุณ … ไม่ดีไม่ร้าย | "doubly", "does no harm" | weird |
| systems, vedic, match, gooddays | กุชะโทษ / วิมโศตรี / อุจจ์ / โยค (for yoga) / ดาวเก้าดวง | กุชโทษ / วิมโศตตรี / อุจ / โยคะ / เก้าดาว | one term, two spellings | wrong |
| all pages | ดวงฮินดู, โหราศาสตร์ฮินดู | ดวงอินเดีย, โหราศาสตร์อินเดีย | a religion's name for a country's art | weird |

## C. Numerology
The most translated-sounding art. src/arts/numerology/texts.th.ts needs rewriting in full, not patching. All 12 numbers open with "ทางของคุณคือการ…", "บทเรียนคือ…", "ลึก ๆ คุณอยาก…", "คนมองว่าคุณ…", "มีพรสวรรค์ในการ…". Rule: advice to one person, two sentences, verbs first.
| file:line (texts.th.ts unless named) | now | change to | why | severity |
|---|---|---|---|---|
| :13 | ทางของคุณคือการเป็นตัวของตัวเอง … ยืนได้โดยไม่แข็งกระด้างหรือโดดเดี่ยว | คุณเหมาะกับการเป็นตัวของตัวเอง กล้าคิดกล้าทำก่อนใคร ช่วงแรกของชีวิตมักต้องสู้เอง ระวังอย่าแข็งจนไม่มีใครกล้าช่วย | path/lesson formula | weird |
| :23 | ความเครียดจะออกมาเป็นความตึงและปวดหัว | เครียดแล้วมักปวดหัว ปวดไหล่ | nominalised | weird |
| :24 | ผลงานที่ดีที่สุดมาจากแรงผลักของคุณบวกกับจุดแข็งของคนอื่น | งานจะออกมาดีที่สุดเมื่อคุณนำ แล้วให้คนอื่นช่วยเรื่องที่เขาถนัด | formula | weird |
| :29 | อ่านบรรยากาศในห้องออก … พลังของเลขนี้เงียบ ๆ คือการทูต | รู้ว่าใครรู้สึกอย่างไรโดยไม่ต้องพูด คุยให้คนที่ไม่ลงรอยกันได้ | "read the room" | weird |
| :31 | งานที่ดีที่สุดของคุณมักเกิดตอนอยู่ข้างคนอื่น ไม่ใช่ยืนเดี่ยวบนยอด | คุณทำงานเป็นทีมได้ดีกว่าทำคนเดียว | metaphor | weird |
| :40, :91, :143, :144, :147, :150, :154, :301, :338 | ระบบประสาท / พลังประสาทสูง / ประสาทตึง | คิดมาก พักผ่อนยาก; ใจไว รับอารมณ์คนง่าย | "nervous energy"; in Thai it suggests mental illness | inappropriate |
| :47 | การทำให้ห้องสว่างขึ้น | อยู่ที่ไหนคนก็อารมณ์ดี | "light up a room" | wrong |
| :63 | เลข 4 คือสี่เหลี่ยม | เลข 4 คือความมั่นคง | "four-square" | wrong |
| :73 | เปิดพื้นที่ให้ความไม่คาดฝันบ้าง | ทำอะไรให้คนรักแปลกใจบ้าง | "room for surprise" | wrong |
| :75 | คลายมือที่กำแน่นลงบ้าง | อย่ายึดแผนเดิมมากไป | "loosen your grip" | weird |
| :79 | ประสาทสัมผัส | ชอบกิน ชอบเที่ยว | "the senses" | wrong |
| :81 | ลิ้มรสชีวิตให้เต็มที่ แล้วหาวินัยที่ทำให้อิสรภาพสร้างสรรค์ ไม่ใช่วุ่นวาย | ออกไปเจออะไรใหม่ๆ ให้เต็มที่ แต่ต้องมีวินัยด้วย ชีวิตจะได้ไม่วุ่น | word for word | weird |
| :84 | คนอาจไม่แน่ใจว่าคุณจะอยู่ยาว | คนอาจกลัวว่าคุณจะเบื่อแล้วไป | "อยู่ยาว" can mean living long | wrong |
| :91 | นอนดึกเกินพอดีจะตามมาเก็บทีหลัง | กินดื่มหรือนอนดึกมากไป ร่างกายจะฟ้องทีหลัง | "catch up with you" | wrong |
| :92 | คำมั่นไม่กี่อย่างที่เลือกเองจะให้ทิศทางกับความอยู่ไม่สุข | เลือกเรื่องสำคัญไม่กี่เรื่องแล้วทำให้จริงจัง | unreadable | wrong |
| :82, :98, :149, :167, :172 and more (14 uses) | รับใช้ / การรับใช้ | ช่วยเหลือคนอื่น | รับใช้ is what a servant does | inappropriate |
| :121 | ความสมบูรณ์แบบที่ทำให้ไม่ได้ลงมือ | รอให้พร้อมทุกอย่างจนไม่ได้เริ่ม | noun pile | weird |
| :138 | บ้างาน | ทำงานหนักเกินไป | slang | wrong |
| :160 | บทต่อไปของคุณต้องการมือที่ว่าง | วางเรื่องเก่าก่อน ถึงจะรับเรื่องใหม่ได้ | "needs free hands" | wrong |
| :188, :189 | อัจฉริยะเชิงปฏิบัติ / แรงกดดันท่วมท้น | ทำเรื่องใหญ่ให้เกิดขึ้นจริงได้ / กดดันตัวเองเกินไป | "practical genius" | wrong |
| :210 | การขีดเส้นปกป้องพลังของคุณ | พักให้พอ และหัดปฏิเสธบ้าง | "boundaries protect your energy" | wrong |
| :232-280 (9 titles) | ปีแห่งการเริ่มต้นใหม่ … | ปีเริ่มใหม่ / ปีค่อยเป็นค่อยไป / ปีสนุกและเข้าสังคม / ปีทำงานหนัก / ปีเปลี่ยนแปลง / ปีบ้านและครอบครัว / ปีพักและเรียนรู้ / ปีเงินและตำแหน่ง / ปีปิดเรื่องเก่า | slogans | weird |
| :239, :251, :275, :290-296 | ปีหนึ่ง / ปีสี่ / ปีแปด | ปีก่อน / ปีนี้ | ปีหนึ่ง and ปีสี่ mean first-year and fourth-year students | wrong |
| :235 | ปล่อยให้คนอื่นกำหนดวาระให้ | ปล่อยให้คนอื่นคิดแทน | "set the agenda" | weird |
| :251, :292 | ถึงเวลาพับแขนเสื้อ | ปีนี้ต้องตั้งใจทำงาน ค่อยๆ สร้างฐานไว้ | "roll up your sleeves" | wrong |
| :263, :294 | ขึ้นมาอยู่กลางเวที | ปีนี้เรื่องบ้านกับครอบครัวเด่นที่สุด | "centre stage" | wrong |
| :269, :295 | ผลภายนอกอาจมาช้า และนั่นคือประเด็นของปีนี้ | งานอาจเห็นผลช้า ไม่เป็นไร ปีนี้ไว้พักและเรียนรู้ | "that is the point" | wrong |
| :277 | เอื้อมเกินตัว ตัดมุม | ทำเกินกำลัง ทำแบบลวกๆ | "cut corners": no meaning in Thai | wrong |
| :339 | ปล่อยสิ่งที่โตเกินไปแล้ว | ปล่อยเรื่องที่ไม่เหมาะกับคุณแล้ว | "outgrown" turned round | wrong |
| :346 | อุปสรรคแบบปกติไม่มีข้อไหนตายตัวสำหรับคุณ … | ไม่มีเรื่องไหนยากเป็นพิเศษ เลือกแล้วไปให้สุดก็พอ | unreadable | wrong |
| :373 | การล่มสลายของอัตตา | เรื่องที่ทำให้ต้องลดความถือตัว | "collapse of the ego" | wrong |
| :404-411 | เชื่อมด้วยเลข 1 กล้าลงมือตาม… | สิ่งที่ช่วยให้ลงตัวคือกล้าลงมือตามที่คิด | "bridge number" | weird |
| :443 | ผู้ถูกบูชายัญ | ผู้เสียสละ | frightening | inappropriate |
| words.th.ts:49; texts.th.ts:463 | 4, 8 หรือ 9 | 4 8 หรือ 9 | English commas | better |
| words.th.ts:68 | ใส่ชื่อภาษาไทยในช่องของมัน | ใส่ชื่อไทยในช่องชื่อภาษาไทย | "its box" | weird |
| words.th.ts:76 | จึงควรตั้งใจเว้นที่ไว้ให้มัน | หาเวลาให้เรื่องนี้บ้าง | "make room for it" | weird |
| words.th.ts:88 | เติมรสชาติที่ต่างออกไปให้เรื่องหลักของคุณ | ทำให้คุณมีหลายมุม | "flavour" | weird |
| words.th.ts:93 | ไม่มีนิสัยเก่าข้อไหนเด่นเป็นก้อนหิน | ไม่มีนิสัยที่ต้องแก้เป็นพิเศษ | "stands out like a stone" | wrong |
| words.th.ts:122 | เดือนนี้เหมาะกับการ${t} | เดือนนี้เหมาะจะ${t} | t is a command, so the glued sentence breaks | wrong |
| words.th.ts:98, :134 | เอนไปทาง${t} | เด่นเรื่อง${t} | "leans towards" | weird |
| words.th.ts:139 | แต่แต่งสีให้ภาพที่คนอื่นเห็น | แต่มีผลกับภาพที่คนอื่นเห็น | "colours" | weird |
| words.th.ts:215 | พิมพ์เขียวดั้งเดิม | ต้นแบบ | "blueprint" | weird |
| words.th.ts:227, :266 | ด้านมืด | ข้อที่ต้องระวัง | sounds sinister | inappropriate |
| words.th.ts:255 | เลขเส้นทางชีวิต 4 คือถนน เลขแสดงออก 6 คืออุปกรณ์ที่คุณพกมา | เลขเส้นทางชีวิตบอกว่าจะไปทางไหน เลขแสดงออกบอกว่าถนัดอะไร | road and kit metaphor | weird |
| words.th.ts:319 | ช่วงรุ่งและบททดสอบ | โอกาสและเรื่องที่ต้องฝึกในแต่ละช่วงชีวิต | ช่วงรุ่ง is unknown | weird |
| plainTexts.th.ts:46, :50, :142, :158 and all 12 "want" lines | ลึก ๆ คุณอยาก… | ในใจคุณอยาก…, and vary the openings | same opening 12 times | better |
| plainTexts.th.ts:7-183 (12 "like" lines) | …โดยธรรมชาติ / …โดยกำเนิด / คนเกิดมาเพื่อความสำเร็จ | เป็นผู้นำมาแต่เกิด / พูดเก่งมาแต่เกิด / คนมุ่งความสำเร็จ | "a natural leader" | weird |
| plainTexts.th.ts:32 (12 "work" lines) | คุณทำได้ดีที่สุดเมื่อ… | งานที่เหมาะกับคุณคือ… | "you do best when" | better |
| plainTexts.th.ts:49 | เงินมาง่ายไปง่าย ทำงบง่าย ๆ ไว้สักชุด ความสนุกจะได้ไม่สะดุด | เงินมาง่ายไปง่าย จดรายรับรายจ่ายไว้บ้าง | nobody "makes a set of budget" | weird |
| plainTexts.th.ts:52, :84 | อารมณ์ของคุณดูได้จากพลังที่มี / พลังของคุณสูง | วันไหนอารมณ์ดีคุณจะมีแรงมาก / คุณแรงเยอะ แต่ต้องนอนให้พอ | "energy" | weird |
| plainTexts.th.ts:60 | เผื่อที่ว่างให้เรื่องไม่คาดฝันบ้าง | เผื่อใจไว้บ้าง แผนเปลี่ยนได้เสมอ | "leave room" | weird |
| plainTexts.th.ts:62 | ชีวิตที่สร้างบนพื้นที่แน่น | ชีวิตที่มั่นคง | "solid ground" | wrong |
| plainTexts.th.ts:75 | การทำเรื่องดี ๆ มากเกินพอดี | การทำอะไรเกินพอดี | "too much of a good thing" | wrong |
| plainTexts.th.ts:76 | คิดให้ดีก่อนผูกมัดเรื่องใหญ่ตามอารมณ์ | เรื่องใหญ่อย่าตัดสินใจตามอารมณ์ | unclear who binds what | weird |
| plainTexts.th.ts:113, :129, :145 | คุณมีหัวเรื่องเงิน เล่นให้แฟร์ … / ทำให้ขาดมือ | คุณเก่งเรื่องเงิน ซื่อตรงกับคนอื่นไว้ แล้วจะได้ดี / เงินไม่พอใช้ | "play fair" | weird |
| plainTexts.th.ts:140 | การจบลงเปิดที่ให้สิ่งที่ดีกว่า | เรื่องเก่าจบ เรื่องดีๆ ถึงจะเข้ามา | | wrong |
| plainTexts.th.ts:144, matchWords:17 | งานที่รับใช้คนจำนวนมาก / การรับใช้ด้วยความเมตตา | งานที่ช่วยคนได้มาก / การช่วยเหลือคนอื่น | รับใช้ = servant | inappropriate |
| plainTexts.th.ts:158 | ยกใจคนอื่นให้สูงขึ้น | ให้กำลังใจคนอื่น | "uplift" | wrong |
| plainTexts.th.ts:177 | เมื่อเงินรับใช้แผนที่ใหญ่กว่า | เมื่อใช้เงินตามแผนระยะยาว | "money serves"; also reads "แผนที่" (map) | wrong |
| plainTexts.th.ts:178 | ดูให้ดีว่าคู่ไม่ถูกงานทิ้งไว้ข้างหลัง | อย่าทำงานจนลืมคนรัก | | wrong |
| plainTexts.th.ts:188 | ให้จากความเข้มแข็ง ไม่ใช่จากความรู้สึกผิด | ช่วยเพราะอยากช่วย อย่าช่วยเพราะรู้สึกผิด | "give from strength" | wrong |
| plainTexts.th.ts:196 | การพักและการขีดเส้นให้ชัดปกป้องพลังของคุณ | พักให้พอ และหัดปฏิเสธบ้าง | | wrong |
| plainTexts.th.ts:210 | ความขยันอาจออกดอกออกผล | ที่ขยันมาจะเริ่มเห็นผล | | better |
| plainTexts.th.ts:260 | การตัดมุม | การทำงานลวกๆ | "cutting corners" again, on the plain page | wrong |
| goodDaysWords.th.ts:12, :27 | วันนี้จะรู้สึกเป็นวันของตัวเอง | วันนี้เป็นวันของคุณ ทำอะไรก็คล่อง | | weird |
| goodDaysWords.th.ts:14, :29 | ปีของการปิดงานมากกว่าการตั้งต้น เรื่องใหม่ให้ทำแต่เล็ก ๆ ไปจนถึงมกราคม | ปีนี้เหมาะกับสะสางเรื่องเก่า เรื่องใหม่ที่ใหญ่ๆ รอหลังปีใหม่ | | weird |
| matchWords.th.ts:27, :37, :38 | ช่วงแห่ง${THEME} จังหวะชีวิตจึงไปทางเดียวกัน → "ช่วงแห่งการทำงาน ความเป็นระเบียบ และ…" | ปีนี้ทั้งคู่เด่นเรื่องเดียวกันคือ${…} | glued slogan | weird |
| viewWords.th.ts:46 | ไม่มี (key noLessons) | ไม่มีเรื่องที่ต้องฝึกเพิ่ม | bare | better |
| plainView.ts:115 | ของขวัญที่ติดตัวมาแต่เกิด | ความสามารถที่ติดตัวมาแต่เกิด | "gift" read as a present | wrong |
| plainView.ts:135, :137, :138 | แรงขับที่แรงที่สุดของคุณ / เลขความหลงใหลซ่อนเร้น | เรื่องที่คุณถนัดและชอบที่สุด / เลขเด่นในชื่อ | "ความหลงใหลซ่อนเร้น" sounds like a secret affair | inappropriate |
| plainView.ts:132 | เพราะเรียกร้องจากคุณมากกว่า … ซึ่งเจอระหว่างทางก่อนได้เลขนั้น | เพราะเป็นเลขพิเศษ … ป้ายสีแดงคือนิสัยที่ควรแก้ (เลขหนี้กรรม 13 14 16 19) | long and mechanical | weird |
| plainView.ts:150 | อะไรแต่งสีให้แต่ละปีของชีวิต | แต่ละปีมีเรื่องอะไรเด่น | "colours" | wrong |

## D. Nine Star Ki (9 stars). Readable, mostly nominalised lists
| file:line (src/arts/ninestar/) | now | change to | why | severity |
|---|---|---|---|---|
| words.th.ts:28 | อยู่คนเดียวนาน ๆ อาจจมกับอารมณ์หม่น | อยู่คนเดียวนานๆ แล้วมักเศร้า | | weird |
| words.th.ts:49 | ตับ ระบบประสาท และลำคอ | ตับ เส้นประสาท และลำคอ | here it is the body part, so a medical word is right | better |
| words.th.ts:62 | มุ่งมั่น … และเอาสุดหรือไม่เอาเลย (also :157) | มุ่งมั่น … ทำอะไรทำสุดทาง ไม่ทำครึ่งๆ | "all or nothing" | weird |
| words.th.ts:71 | ชอบนำจากข้างหน้า | ชอบเป็นคนนำ | "lead from the front" | wrong |
| words.th.ts:81 | มีตาดีเรื่องความงามและเงิน | ดูของสวยเป็น หาเงินเก่ง | "a good eye for" | wrong |
| words.th.ts:99 | มองทะลุ | มองคนออก | | weird |
| words.th.ts:108, :140 | มองเข้าข้างใน | ทบทวนตัวเอง | "look inward" | wrong |
| words.th.ts:109 | ความตั้งใจให้ผลตอบแทน | ตั้งใจทำแล้วได้ผล | | weird |
| words.th.ts:113, :145 | การทำงานกับใจตัวเอง / ความรักแบบเงียบ ๆ | ดูแลใจตัวเอง / ค่อยๆ คบกันไป | "inner work" | wrong |
| words.th.ts:115, :147 | คนฟังเสียงคุณ | พูดอะไรคนก็ฟัง | "hear your voice" | weird |
| words.th.ts:116, :148 | ชื่อเสียงของคุณกระจายออกไป / ตอบรับคำชวนที่ใช่ | คนเริ่มรู้จักคุณมากขึ้น / งานไหนใช่ก็ตอบรับ | | weird |
| words.th.ts:136, :233, :236 | แรงเสียดทานหรือบทเรียน | อาจขัดใจกันบ้าง | "friction" word for word | wrong |
| words.th.ts:190 and palace lines | วัง${palace} | ช่อง${palace} (วัง) | วัง is a palace to most readers; yearAheadWords already says ช่อง | weird |
| words.th.ts:211 (note), plainView.ts:83 | วังเอียง / แรงขับลึกๆ ในใจ | นิสัยลึกๆ ในใจ | | weird |
| words.th.ts:235 | คนที่เกิดใต้เลข ${o.feeds} | คนเลข ${o.feeds} | "born under" | wrong |
| words.th.ts:241, :239, :288 | 4 กุมภาพันธ์ 2027 ถึง… | พ.ศ. 2570 | settled rule | wrong |
| words.th.ts:255, :257 | วังที่ดาวของคุณไปอยู่กำหนดบรรยากาศของเดือน | เดือนนั้นจะเป็นอย่างไรดูจากช่องที่ดาวของคุณไปอยู่ | "sets the mood" | weird |
| words.th.ts:265 | เคล็ดลับในชีวิตประจำวัน | วิธีเสริมดวงง่ายๆ | | better |
| goodDaysWords.th.ts:9 | วันพระพุทธเจ้าดับ | วันบุทสึเมตสึ (วันที่ควรเลี่ยง) | "พระพุทธเจ้าดับ" is disrespectful | inappropriate |
| goodDaysWords.th.ts:32, :104 | ตามผู้ตายไป | ตามผู้ล่วงลับไป | | better |
| goodDaysWords.th.ts:38, :40; plainCalendar.ts:14 | วันที่โชคร้ายที่สุด / โชคน้อยสุด | วันที่ควรเลี่ยงที่สุดในรอบหกวัน / ควรเลี่ยง | gentler, and one phrase | better |
| goodDaysWords.th.ts:53, :125 | เทพีเบ็นไซเท็นขี้หึง | เชื่อกันว่าเทพีเบ็นไซเท็นไม่โปรดงานแต่งในวันนี้ | rude about a goddess | inappropriate |
| goodDaysWords.th.ts:138, :140 | พลังของวันหนุนคุณ / พลังของวันกดคุณ | วันนี้หนุนดวงคุณ / วันนี้ไม่ค่อยเข้ากับดวงคุณ | | better |
| matchWords.th.ts:23 | ในท่าทีที่มีต่อโลก | เวลาอยู่กับคนอื่น | "stance toward the world" | wrong |
| plainView.ts:97-99 | เรื่องร้ายจากคนอื่น / แผนพลาดเป้า | ระวังเรื่องไม่ดีจากคนอื่น / แผนอาจไม่เป็นไปตามคิด | | better |
| plainCalendar.ts:19, :20 | ทวีคูณ / เงินวนกลับ | งอกเงยหลายเท่า / เงินกลับมา | too clipped | weird |

## E. Saju (Korean chart)
"พลัง" (190 uses app-wide) and "แกน" stand for "energy" and "core" here. Rule: say what the person is like or should do.
| file:line (src/arts/saju/) | now | change to | why | severity |
|---|---|---|---|---|
| plainView.ts:111, :112 | พลังในตัวคุณแข็งมาก ควรหางานหรือเป้าหมายให้พลังนี้ได้ใช้ | คุณเป็นคนแข็งแกร่งมาก เหมาะกับงานหรือเป้าหมายที่ท้าทาย | พลัง isn't "แข็ง" | weird |
| plainView.ts:124 | แรงของคุณในเสานี้ | ช่วงนี้แข็งแรงแค่ไหน | "your strength in this pillar" | weird |
| plainView.ts:141 | ได้ผลหลังลงแรง | เหนื่อยก่อนแล้วสบาย | natural phrase | better |
| plainView.ts:158 | แต่ละช่องคือสิบปี … คำบน … คำล่าง … ขอบสีเขียว … | แต่ละช่องคือ 10 ปี ขอบเขียวคือช่วงดี ขอบแดงคือช่วงที่ต้องระวัง ช่องที่มีกรอบคือตอนนี้ | too long; the rest goes under details | weird |
| words.th.ts:74 | เข้าห้องไหนห้องนั้นก็สว่าง | อยู่ที่ไหนที่นั่นก็สดใส | "lights up a room" | wrong |
| words.th.ts:75 | ทำให้คนเห็นเป็นตัวอย่าง | เป็นตัวอย่างที่ดี | word order | weird |
| words.th.ts:96 | เหมือนใบมีดที่คมที่สุดเมื่อผ่านการขัดเกลาด้วยความท้าทาย | ยิ่งเจอเรื่องยากยิ่งเก่งขึ้น | long metaphor | weird |
| words.th.ts:101 | การถูกปฏิบัติหยาบ ๆ ระวังความสมบูรณ์แบบ | คนพูดไม่ดีใส่ อย่ากดดันให้ทุกอย่างต้องสมบูรณ์แบบ | "beware perfection" | wrong |
| words.th.ts:106 | เป้าหมายที่ชัดคือร่องให้น้ำไหลไป | ตั้งเป้าให้ชัด จะได้ไม่ฟุ้งซ่าน | metaphor | weird |
| words.th.ts:123 | คุณอาจไล่ตามความสมบูรณ์แบบ | คุณอยากให้ทุกอย่างสมบูรณ์แบบเกินไป | "chase perfection" | weird |
| words.th.ts:131, :165 | ลุยคนเดียว | ทำทุกอย่างคนเดียว | slang | wrong |
| words.th.ts:145, :181 | โจทย์คือเก็บให้อยู่ ไม่ใช่หาให้เจอ | หาเงินเก่ง แต่ต้องหัดเก็บเงินให้อยู่ | "the real job is" | weird |
| words.th.ts:226 | แต่งตัวออกงานและอยากให้โลกยอมรับ | อยากดูดีและอยากให้คนยอมรับ | "the world" | weird |
| words.th.ts:227, :586 | ยืนได้ด้วยขาตัวเอง | พึ่งตัวเองได้ | the Thai idiom is ยืนด้วยลำแข้งตัวเอง | wrong |
| words.th.ts:243 | ระวังอย่าดันจนเกินไป | อย่าฝืนหรือบังคับคนอื่นมากไป | "push too hard" | wrong |
| words.th.ts:272 | เรื่องเลือดตกยางออกมาสู่ญาติที่เสานั้นหมายถึง | ให้ระวังอุบัติเหตุของตัวเองและคนในครอบครัว | frightening | inappropriate |
| words.th.ts:274, :378 | ประสาทไว | คิดมาก นอนไม่ค่อยหลับ | suggests mental illness (as a body part, :310, use เส้นประสาท) | inappropriate |
| words.th.ts:276 | เสน่ห์ทางเพศที่ดึงดูดคน | มีเสน่ห์ดึงดูดใจ | too blunt for an app for everyone | inappropriate |
| words.th.ts:285, :293 | การลงทัณฑ์ครบชุด | เรื่องหนักๆ ที่ทำให้แกร่งขึ้น (삼형 ลงทัณฑ์) | plain words first | weird |
| words.th.ts:300 | คำพูดอาจทิ่มแทง | พูดแรงใส่กันง่าย ใจเย็นๆ | literary | weird |
| words.th.ts:304 | นำระเบียบและหน้าตาทางสังคมมาให้ | ช่วยให้ชีวิตเป็นระเบียบและมีหน้ามีตา | "brings" | weird |
| words.th.ts:364 | ความผูกพันแน่นแฟ้นจนบางทีรู้สึกเข้มข้น | รักกันมาก แต่บางทีก็อึดอัด | "intense" | wrong |
| words.th.ts:376 | คุณมีพลังแรงและเข้มข้นที่เหมาะกับงานหนักที่ต้องแม่นยำ … ตามสมควร | คุณเหมาะกับงานที่ต้องแม่นยำ แต่ระวังอุบัติเหตุไว้หน่อย | noun pile | weird |
| words.th.ts:380, :388, :705 | มีเสน่ห์ที่ดึงคนเข้าหา | มีเสน่ห์ ใครๆ ก็อยากเข้าใกล้ | "draws people in" | weird |
| words.th.ts:402, :732, :747 | โดยรวมดูหนัก / บทที่หนัก | โดยรวมต้องระวังหน่อย | glued, and grim | wrong |
| words.th.ts:585, :649 | แต่งสีพลังของทั้งเดือน / แต่งสีให้ดวง | มีผลกับทั้งเดือน / ไว้ดูเสริม | "colours" | wrong |
| words.th.ts:586 | แกนของคุณแข็งแรงและพึ่งตัวเองได้ แข็งมากเสียด้วย … ต้องการที่ระบายพลังมากกว่าแรงหนุนเพิ่ม | คุณเป็นคนเข้มแข็งและพึ่งตัวเองได้ เหมาะกับงานที่ได้ใช้แรงเต็มที่ | "core", "outlet" | wrong |
| words.th.ts:587 | แกนของคุณค่อนไปทางอ่อนโยน อ่อนมากเสียด้วย | คุณเป็นคนอ่อนโยน จะไปได้ดีเมื่อมีคนช่วยและได้พักพอ | "อ่อนมากเสียด้วย" sounds like mockery | inappropriate |
| words.th.ts:594 | สิ่งที่ดึงด้านดีของคุณออกมา | อะไรช่วยให้ชีวิตคุณดีขึ้น | "bring out the best" | weird |
| words.th.ts:628 | ตัวช่วยของมันคือ… | ที่ช่วยรองลงมาคือ… | "its helper" | weird |
| words.th.ts:634 | เรื่องที่ดึงกันและเรื่องที่ไหลลื่น | เรื่องที่ขัดกันและเรื่องที่ราบรื่น | ดึงกัน is unclear | wrong |
| words.th.ts:637, :639 | เรื่องติดขัดในชีวิตส่วนใหญ่วิ่งผ่าน… ซึ่งเสียดสีกับ… | เรื่องที่ติดขัดบ่อยคือ… มักขัดกับ… | "runs through"; เสียดสี means sarcastic | wrong |
| words.th.ts:641 | เรื่องต่าง ๆ ในชีวิตก็ช่วยดึงกันไปด้วย แรงหนุนจึงอยู่ไม่ไกล | เรื่องอื่นๆ ในชีวิตช่วยหนุนกันดี | word for word | wrong |
| words.th.ts:658 | อาจรู้สึกช้าหรือว่างในช่วงแรก | ช่วงแรกอาจยังไม่ค่อยเห็นผล | "feel empty" | weird |
| words.th.ts:659 | เรื่องราวของคุณจึงเล่าผ่านตัวตนและสมดุลเป็นหลัก | ให้ดูจากนิสัยและธาตุเป็นหลัก | "your story is told" | wrong |
| words.th.ts:671 | บันไดอาชีพที่ชัด | มีตำแหน่งให้เติบโต | "career ladder" | weird |
| words.th.ts:682 | ดวงคุณให้รางวัลกับความอดทน | ยิ่งอดทนยิ่งได้ผล | "rewards patience" | wrong |
| words.th.ts:712-719 | ด้านธาตุดินที่แรงในตัวคุณโยงกับกระเพาะ … ควรดูแลอย่างนุ่มนวลและสม่ำเสมอ | ตำราให้ระวังเรื่องกระเพาะ กินให้ตรงเวลา | glued, with nothing to do | weird |
| words.th.ts:731, :733 | ชีวิตเดินเป็นบทละสิบปี แต่ละบทมีบรรยากาศของตัวเอง | ดวงเปลี่ยนทุกสิบปี แต่ละช่วงเด่นคนละเรื่อง | "chapters" | weird |
| words.th.ts:745 | ${year} นำ…มา โดยมี…อยู่ข้างใต้ | ปี … เด่นเรื่อง… รองลงมาคือ… | "beneath" | wrong |
| words.th.ts:748 | ระวังดีลเสี่ยง | ระวังการลงทุนที่เสี่ยง | business slang | wrong |
| goodDaysWords.plain.th.ts:15-18; SajuCalendar.tsx:143 | วันที่ผีเร่ร่อนไม่อยู่ | วันย้ายบ้านดี (เชื่อว่าไม่มีสิ่งไม่ดีรบกวน) | a scary label for the best moving day | inappropriate |
| goodDaysWords.plain.th.ts:19 | วันแตก | วันที่ควรเลี่ยง | means nothing alone | weird |
| goodDaysWords.plain.th.ts:37 | แต่ละช่วงจึงเริ่มหลังชั่วโมงคี่ของนาฬิกาที่นี่ 32 นาที | ยามที่นี่เริ่มช้ากว่าปกติ 32 นาที เช่น 23:32 น. | unreadable | weird |

## F. BaZi (Chinese chart). Better Thai than saju; the same fixes apply to แกน, พลัง, เสียดสี, ออกแรง
| file:line (src/arts/bazi/) | now | change to | why | severity |
|---|---|---|---|---|
| plainAnalysis.ts:68, :69 | พลังในตัวคุณมีเหลือเฟือ ดวงหนุนคุณอยู่ 62% | คุณเป็นคนเข้มแข็ง พึ่งตัวเองได้ (ดวงหนุน 62%) | "your energy is plentiful" | weird |
| plainAnalysis.ts:77; words.th.ts:321 | ความลื่นไหล | การปรับตัว | "flow" | weird |
| plainAnalysis.ts:85; words.th.ts:692, :698 | อาจรู้สึกว่างหรือช้าไปพักหนึ่ง จนกว่าจะถึงปีที่มาเติมให้เต็ม | เรื่องนี้อาจช้ากว่าคนอื่น แต่จะดีขึ้นในบางปี | "feel empty until a year fills it" | wrong |
| plainAnalysis.ts:87; words.th.ts:702, :703, :705, :708 | เสียดสีกัน / แรงเสียดสี / แรงเสียดทาน | ขัดกัน / ติดขัดบ้าง | เสียดสี means to be sarcastic | wrong |
| plainChart.ts:52 | ส่วนตัวอื่นๆ อ่านจากว่าเกี่ยวกับคุณอย่างไร | ตัวอื่นๆ บอกเรื่องรอบตัวคุณ เช่น งาน เงิน และครอบครัว | "read from how" | weird |
| plainChart.ts:53; words.th.ts:474 | รากเหง้าครอบครัว | พ่อแม่ปู่ย่าตายาย | รากเหง้า is heavy | better |
| plainLuck.ts:167, :168; yearAheadWords.th.ts:15, :23; words.th.ts:479, :534 | ต้องออกแรงมากกว่าปกติ | ต้องเหนื่อยกว่าปกติ | rule | weird |
| viewWords.th.ts:20 | แตะช่วงไหนก็ได้เพื่อดูทีละปีในช่วงนั้น คำบน… คำล่าง… สีทอง… | กดช่วงไหนก็ได้เพื่อดูทีละปี เขียวคือช่วงดี ทองคือกลางๆ แดงคือช่วงที่ต้องระวัง | long | better |
| viewWords.th.ts:15 | เห็นได้ คือก้านฟ้าและ… (6/3/1, 7/3 หรือ 10) | show under รายละเอียด only | nobody without the art can read it | weird |
| matchWords.th.ts:13 | สัญชาตญาณสวนทางกัน จึงมีปะทะและเรื่องเปลี่ยนกะทันหันได้ | คิดกันคนละทาง ทะเลาะกันง่าย และมักมีเรื่องพลิกกะทันหัน | "มีปะทะ" is ungrammatical | wrong |
| matchWords.th.ts:35, :59 | ${me} รู้สึกว่าต้องรับผิดชอบ ${o} | ${me} อยากดูแล ${o} ให้ดี | รับผิดชอบ + a person hints at an unplanned pregnancy | inappropriate |
| matchWords.th.ts:36, :60 | ${o} กดดัน ${me} หนัก | ${me} อาจรู้สึกเกรงหรือกดดันเวลาอยู่กับ ${o} | accuses a real person | inappropriate |
| matchWords.th.ts:76 | สัญชาตญาณเรื่องจะลงมือเมื่อไรและอย่างไรต่างกัน | คนหนึ่งทำเร็ว อีกคนอยากคิดก่อน | unreadable | wrong |
| matchWords.th.ts:81, :83 | ดวงของ A ถูกดึงดูดเข้าหา B | A สนใจ B ได้ง่าย | English passive | wrong |
| matchWords.th.ts:84 | A ได้แรงเติม | B ช่วยเติมสิ่งที่ A ขาด | not Thai | wrong |
| calendarWords.th.ts:12, :27 | คัดลอก…เป็น Markdown แล้ว / เป็น CSV | คัดลอกแล้ว เอาไปวางใน AI ได้เลย / ดาวน์โหลดเป็นไฟล์ตาราง (CSV) | few know Markdown | weird |
| words.th.ts:70 | ท้าทาย | ต้องระวัง | "challenging" | weird |
| words.th.ts:93 | ดาวเทพมรณะ | ดาวหวังเสิน (亡神), always with its plain meaning beside it | "god of death" on a reader's own chart | inappropriate |
| words.th.ts:95 | ทำให้ความใกล้ชิดต้องใช้แรง | สนิทกับใครต้องใช้เวลา | "takes effort" | wrong |
| words.th.ts:108 | ดาวสิบชั่วพ่ายใหญ่ / อาจรั่วไหล | ดาวเก็บเงินยาก (十惡大敗) / เก็บไว้ไม่ค่อยอยู่ | frightening name | inappropriate |
| words.th.ts:223, :419 | ควรขีดเส้นให้ตัวเอง ดินจะได้ไม่หมดแรง | หัดปฏิเสธบ้าง จะได้ไม่เหนื่อยเกินไป | "draw a line" | wrong |
| words.th.ts:333 | แต่อย่าเอาเงินไปตัดสินใจตามอารมณ์ | แต่เรื่องเงินอย่าตัดสินใจตามอารมณ์ | word order | wrong |
| words.th.ts:396, :454 | อย่าปล่อยตัวจนเฉื่อย / อย่าปล่อยตัวลอยไปเรื่อยๆ | อย่าพักจนเพลิน | "drift" | weird |
| words.th.ts:406, :477 | ประตูเปิดง่ายขึ้น / ลงแรงแล้วมักได้ผล | ทำอะไรก็ง่ายขึ้น / ตั้งใจทำแล้วมักได้ผล | "doors open" | weird |
| words.th.ts:421 | มองคำวิจารณ์เป็นการขัดเงา … ยอมให้ดีพอเป็นดีพอบ้าง | มีคนติก็ฟังไว้ และไม่ต้องให้ทุกอย่างสมบูรณ์แบบ | "let good enough be good enough" | wrong |
| words.th.ts:427 | ส่งพลังออกไปข้างนอก | ใครเห็นก็รู้ว่าคิดอะไร | "send energy outward" | weird |
| words.th.ts:584, :604 | มีพลังและแรงขับในตัวเองเหลือเฟือ / แรงขับในตัวคุณ | มีแรงทำอะไรได้มาก / อะไรทำให้คุณอยากทำสิ่งต่างๆ | แรงขับ reads as sex drive | weird |
| words.th.ts:584 | เกิดในช่วงปีที่เรียกร้องจากคุณมากหน่อย | เกิดในฤดูที่ไม่ค่อยหนุน | "demands"; and it is the season, not years | wrong |
| words.th.ts:589, :591 | หาที่ให้พลังนั้นได้ไป / ก่อนลุยงานใหญ่ | หางานหรือกิจกรรมที่ได้ใช้แรง / ก่อนเริ่มงานใหญ่ | the second is slang | wrong |
| words.th.ts:629, :635 | การไล่ตามเงิน / อย่าเอื้อมเกินตัว | ตั้งใจหาเงิน / อย่าทำเกินตัว | "chasing money" sounds greedy | weird |
| words.th.ts:684, :685 | ไม่มีช่วงไหนได้มาฟรีๆ / ชีวิตคู่เรียกร้องจากคุณมากกว่า … | ทุกช่วงต้องขยันแล้วจะได้ผล / ช่วงชีวิตคู่ต้องใช้ความอดทนมากกว่าช่วงอื่น | "nothing comes free", "demands more" | wrong |
| words.th.ts:709 | เมื่อด้านที่ขรุขระปะทุขึ้นมา ให้พึ่งด้านที่ราบรื่น | ถ้าเรื่องไหนมีปัญหา ให้ใส่ใจเรื่องที่ไปได้ดีก่อน | "the rough side erupts" | wrong |
| words.th.ts:758, :761 | ชั้นลึกของดวง / ยังมีชั้นลึกอีกไม่กี่ชั้น | เรื่องอื่นๆ ในดวง | "deeper layers" | weird |
| words.th.ts:766 | ความเห็นแรกที่หนักแน่น | ผลเบื้องต้น | "a firm first opinion" | wrong |
| goodDaysWords.plain.th.ts:43 | วันนี้เป็นวันอ่อน ไม่ดีกับการเริ่มเรื่องใหม่ | วันนี้ไม่เหมาะจะเริ่มเรื่องใหม่ | "weak day" | weird |
| goodDaysWords.plain.th.ts:56 | วันนี้นำเรื่องเงินมา ช่วยเรื่องที่จะทำ | วันนี้ดีเรื่องเงิน เหมาะกับเรื่องที่จะทำ | "brings" | weird |

## G. Zi Wei (ziwei). Whole of plainView, matchWords, goodDaysWords.plain, plainTexts and words read
| file:line (src/arts/ziwei/) | now | change to | why | severity |
|---|---|---|---|---|
| plainView.ts:71 | 地空 ความว่าง / 地劫 เสียของกะทันหัน | ความคิดแปลกใหม่ / เงินออกกะทันหัน | "emptiness" says nothing; matches words.th.ts:42-43 | weird |
| plainView.ts:70 | คนช่วยเงียบๆ | คนช่วยอยู่ห่างๆ | "quiet helper" | better |
| plainView.ts:73 | แข็ง / อ่อน / อ่อนที่สุด | แรง / เบา / เบาที่สุด | แข็ง is "hard" | weird |
| plainView.ts:80 | ด้านที่ชีวิตดึงคุณเข้าไปหลังอายุราว 30 | เรื่องที่จะสำคัญกับคุณมากขึ้นหลังอายุราว 30 | "life pulls you into" | wrong |
| plainView.ts:80 | (six sentences) … แตะช่องไหนก็ได้เพื่ออ่านรายละเอียด | สิบสองช่องคือสิบสองเรื่องในชีวิต กรอบสีทองคือตัวคุณ กดที่ช่องเพื่ออ่านต่อ (put the colour and arrow key under วิธีอ่าน) | too long to read before the chart | better |
| plainView.ts:84 | ช่วงสิบปีเดินตามเข็มนาฬิกา | under รายละเอียด: นับช่วงสิบปีตามเข็มนาฬิกา | | better |
| plainView.ts:87 | ช่วงหลังของชีวิตเอนไปทาง | ช่วงหลังของชีวิตเน้นเรื่อง | "leans toward" | wrong |
| plainView.ts:89; words.th.ts:109, :183, :188, :195 | อายุ 35 ปีแบบจีน | อายุ 35 ปี (นับแบบจีน) | "35 Chinese-style years" | weird |
| matchWords.th.ts:13, :41 | X เป็นคู่แบบที่ดวงของ Y มองหา | X เข้ากับดวงของ Y | "the type your chart looks for" | weird |
| matchWords.th.ts:34 | X ทำให้ Y มีแรงและมีเสียงมากขึ้นใน… | X ช่วยให้ Y มั่นใจและกล้าตัดสินใจมากขึ้นเรื่อง… | "have a louder voice"; ใน + เรื่อง is wrong | wrong |
| matchWords.th.ts:33, :35, :36 | …ให้ Y ใน${area} (ในเรื่องเงิน) | …ให้ Y ${area} (นำโชคมาให้เรื่องเงิน) | drop ใน | better |
| matchWords.th.ts:11, :38 | X อาจเป็นภาระทางใจของ Y โดยตรง | Y อาจเป็นห่วงหรือกังวลเรื่อง X บ่อย | calls a real person a burden | inappropriate |
| goodDaysWords.plain.th.ts:25, :31 | ซึ่งหนุนเรื่อง… | และช่วยเรื่อง… | | better |
| goodDaysWords.plain.th.ts:26, :35 | วันนี้นำโชคลาภมา / นำอำนาจมา | วันนี้มีโชค / ช่วยให้คนเชื่อฟัง (ชื่อเสียง: ช่วยเรื่องชื่อเสียง, อุปสรรค: มักติดขัด) | "brings power" | weird |
| goodDaysWords.plain.th.ts:27 | อุปสรรคตกตรงเรื่องนี้พอดี | เรื่องนี้มักติดขัดในวันนี้ | | weird |
| goodDaysWords.plain.th.ts:38 | ยามนี้ไม่มีอะไรแตะเรื่องนี้ | ช่วงเวลานี้ไม่ดีไม่ร้ายสำหรับเรื่องนี้ | "nothing touches" | wrong |
| goodDaysWords.plain.th.ts:42 | ให้คะแนนจากว่ายามนั้นนำโชคลาภ… | แบ่งวันเป็นช่วงละสองชั่วโมง ช่วงไหนช่วยเรื่องนี้ได้คะแนนมาก ช่วงไหนมักติดขัดได้คะแนนน้อย | "ให้คะแนนจากว่า" is ungrammatical | wrong |
| plainTexts.th.ts:13 | บารมีเงียบ ๆ ในตัว | คุณเป็นคนที่คนอื่นเกรงใจ แม้ไม่ค่อยพูด | "quiet authority" | weird |
| plainTexts.th.ts:16 | ฟังพวกเขาจริง ๆ | ตั้งใจฟังเขาด้วย | | better |
| plainTexts.th.ts:17 | คุณจะมีแรงดีที่สุดเมื่อกินข้าวตรงเวลา | กินข้าวให้ตรงเวลาและพักให้พอ จะมีแรงทำอะไรได้มาก | | better |
| plainTexts.th.ts:21 | สมองของคุณไม่เคยหยุด มองออกว่าอะไรเชื่อมกับอะไร | คุณคิดอยู่ตลอด เห็นว่าเรื่องไหนเกี่ยวกัน | | weird |
| plainTexts.th.ts:29 | คุณให้พลังกับคนรอบตัวเหมือนแสงแดด | คุณเป็นคนอบอุ่น ใครอยู่ใกล้ก็สดใส | | weird |
| plainTexts.th.ts:33 | คุณมักทำงานจนแบตหมด | คุณมักทำงานจนหมดแรง ควรพักก่อนจะเหนื่อยเกินไป | slang | wrong |
| plainTexts.th.ts:38 | แรงผลักดันและหัวการเงิน | ความมุ่งมั่นและเก่งเรื่องเงิน | "drive" | weird |
| plainTexts.th.ts:46 | การลุกขึ้นได้เร็ว | การทำใจได้เร็วเวลาเจอเรื่องแย่ | "getting up quickly" (sounds like getting out of bed) | wrong |
| plainTexts.th.ts:47; words.th.ts:133 | การปล่อยชีวิตลอยไปเรื่อย ๆ | การใช้ชีวิตไปวันๆ | "drift" | wrong |
| plainTexts.th.ts:49 | ระวังการกินเพื่อปลอบใจ | อย่ากินแก้เครียด | "comfort eating" | weird |
| plainTexts.th.ts:53 | คุณรู้สึกลึก ยืนหยัดเพื่อสิ่งที่เชื่อ | คุณเป็นคนจริงจังกับความรู้สึก ยึดมั่นในสิ่งที่เชื่อ | "feel deeply" | wrong |
| plainTexts.th.ts:69 | ชอบใช้อิทธิพลเงียบ ๆ มากกว่าใช้กำลัง | ชอบพูดให้คนเห็นด้วยแบบนุ่มนวล | อิทธิพลเงียบ sounds like the mafia | inappropriate |
| plainTexts.th.ts:77 | คุณกระหายชีวิต | คุณอยากลองทุกอย่าง | "hungry for life" | wrong |
| plainTexts.th.ts:79 | กระจายตัวบางเกินไป | ทำหลายอย่างพร้อมกันเกินไป | "spread too thin" | wrong |
| plainTexts.th.ts:80 | แล้วทำให้ลึก | แล้วทำให้ดีจริง | "go deep" | weird |
| plainTexts.th.ts:84 | นักตั้งคำถามหัวคม | คนช่างสงสัยที่คิดเก่ง | หัวคม isn't a word | wrong |
| plainTexts.th.ts:89 | ความกังวลออกมาที่ตัวคุณเร็ว | เวลากังวล ร่างกายคุณมักรู้สึกก่อน | "shows up in your body" | wrong |
| plainTexts.th.ts:94 | ความไว้ใจได้ | ความน่าไว้ใจ | not a word | wrong |
| plainTexts.th.ts:110 | สติที่นิ่งในยามวิกฤต | มีสติเวลาเจอเรื่องฉุกเฉิน | | better |
| plainTexts.th.ts:112 | เตรียมแผนสำรองไว้ก่อนกระโจน | เตรียมแผนสำรองไว้ก่อนลงมือ | "leap" | weird |
| plainTexts.th.ts:117 | รื้อของเก่าเพื่อเปิดทางให้ของใหม่ | กล้าเลิกของเดิมเพื่อเริ่มของใหม่ | | better |
| plainTexts.th.ts:146 | ความสงบในใจมาหาคุณเองโดยธรรมชาติ | ทำใจให้สบายได้ง่าย | | wrong |
| plainTexts.th.ts:147 | เรื่องเงินคือถิ่นของคุณ | คุณเก่งเรื่องเงิน | "your home ground" | wrong |
| plainTexts.th.ts:148 | บ้านเป็นเรื่องที่แข็งแรงของคุณ และน่าจะได้มีบ้านที่ดินดี ๆ | ดวงเรื่องบ้านของคุณดี น่าจะได้บ้านหรือที่ดินดีๆ | reads as "a sturdy house" | wrong |
| plainTexts.th.ts:160; words.th.ts:49, :51 | หล่อหลอมตัวตนของคุณ | มีผลกับนิสัยของคุณมาก | "shapes who you are" | weird |
| plainTexts.th.ts:161; words.th.ts:52 | งานยิ่งเป็นส่วนใหญ่ของตัวตนคุณ / งานคือตัวตนของคุณ | งานจะสำคัญกับคุณมากขึ้นเรื่อยๆ | | wrong |
| plainTexts.th.ts:189 | ชีวิตของคุณสร้างมาเพื่อความเปลี่ยนแปลง | ชีวิตของคุณเปลี่ยนแปลงบ่อย ต้องกล้าตัดสินใจ มีขึ้นมีลง แต่มีโอกาสใหญ่ถ้าไม่ถอย | "built for change" | wrong |
| plainTexts.th.ts:204 | ความสำเร็จมาจากความพยายามมากกว่าความง่าย | ต้องพยายามกว่าคนอื่นจึงจะสำเร็จ และมักได้ดีไกลบ้านเกิด | "more than ease" | wrong |
| plainTexts.th.ts:209 | ชีวิตคุณเริ่มต้นอย่างสว่างและมีพลัง เป็นคุณกับ…การไต่ขึ้นอย่างมั่นคง | ชีวิตช่วงต้นสดใส มักมีชื่อเสียงดีและก้าวหน้าไปเรื่อยๆ | "climb"; เป็นคุณกับ after คุณ confuses | wrong |
| plainTexts.th.ts:219 | มีฐานะอย่างเงียบ ๆ | มีฐานะแต่ไม่อวด | "quietly well off" | weird |
| plainTexts.th.ts:229 | ก่อนจะออกไปยืนกลางเวที | ก่อนจะทำให้คนรู้จัก | "centre stage" | weird |
| plainTexts.th.ts:234, :239 | ไต่ขึ้นได้ / ความกล้าของคุณมักได้รับรางวัล | ก้าวหน้าได้ / ความกล้าของคุณมักให้ผลดี | "rewarded" | weird |
| plainTexts.th.ts:269 | ความสำเร็จ … เครื่องหมายของความสำเร็จจริง | ดวงคุณมีทั้งลาภ อำนาจ และชื่อเสียง ตำราเก่าถือว่าเป็นดวงของคนประสบความสำเร็จ | circular | weird |
| plainTexts.th.ts:329 | คุณอาจรู้สึกถูกกดดันจากสองทาง | บางครั้งอาจกดดันจากหลายด้าน | | better |
| plainTexts.th.ts:337 | ว่างเปล่ากับปล้นขนาบ… | ดาวเงินเก็บยากขนาบตำหนักชีวิต (空劫夾命) | "robbery" about the reader | inappropriate |
| plainTexts.th.ts:344 | นี่เป็นหนึ่งในส่วนผสมที่ยากซึ่งตำราเก่าเอ่ยชื่อไว้ ให้ค่อย ๆ ไป | ตำราเก่าว่าดวงแบบนี้ต้องใช้ความอดทน อย่าเพิ่งรีบ | "one of the hard combinations" | wrong |
| words.th.ts:39 | ติดหล่ม ความอดทนคือสิ่งที่ทำให้ขยับต่อได้ | ลังเลหรือตัดสินใจไม่ได้ อดทนไว้แล้วจะผ่านไปได้ | "stuck in the mud" | weird |
| words.th.ts:87, :133 | ข้อดีจึงต้องใช้แรงมากขึ้นกว่าจะออกมา | ต้องพยายามมากกว่าคนอื่นจึงจะเห็นผล | | wrong |
| words.th.ts:88, :107, :112 | ส่วนผสมของ… / ส่วนผสมพิเศษในดวง | ทั้ง…และ… / จุดเด่นพิเศษในดวง | ส่วนผสม is a recipe word (9 uses in the art) | wrong |
| words.th.ts:112, :219 | ลึก ๆ แล้วคุณคือผู้นำโดยธรรมชาติ | คุณเป็นผู้นำโดยธรรมชาติ | "deep down you are"; เป็น, not คือ | wrong |
| words.th.ts:114, :137, :140 | ชีวิตยิ่งดึงคุณไปหา… / แรงดึงนี้จะแรงขึ้น | ยิ่งอายุมาก…ยิ่งสำคัญ / จะเห็นชัดตั้งแต่อายุสามสิบ | "pull" | wrong |
| words.th.ts:116, :176, :185, :187 | ชีวิตเดินเป็นบท บทละสิบปี / บทสิบปี / บทถัดไป | ชีวิตแบ่งเป็นช่วง ช่วงละสิบปี / ช่วงสิบปี / ช่วงถัดไป | "chapters" | wrong |
| words.th.ts:154, :155 | ชีวิตลื่นไหลตรงไหน และติดขัดตรงไหน | เรื่องที่ราบรื่นและเรื่องที่ติดขัด | "flows" | weird |
| words.th.ts:158, :161 | 化忌…บอกว่าคุณใส่ใจเรื่องไหนมากที่สุด และจึงติดขัดได้ตรงนั้น | …บอกว่าคุณห่วงเรื่องไหนที่สุด จึงกังวลกับเรื่องนั้นง่าย | "และจึง" | wrong |
| words.th.ts:161, :186, :211, :214 | ค่อย ๆ ไปกับ… | เรื่อง…อย่ารีบ | "go gently with" | wrong |
| words.th.ts:171 | มีแรงที่หนักกว่าอยู่ใกล้แก่นของดวง สิ่งดีที่ว่าไว้จึงมักมาด้วย… มากกว่ามาง่าย ๆ | มีดาวที่ทำให้ดวงเหนื่อยขึ้น เรื่องดีจึงต้องใช้ความพยายามและความอดทน | "heavier forces near the core" | wrong |
| words.th.ts:185 | ช่วงนี้ให้รางวัลกับ… / ขึ้นกับสถานการณ์มากกว่าแรงผลักดันทางเดียว | ช่วงนี้คนที่…จะได้ผลดี / แล้วแต่สถานการณ์ ควรปรับตัวไว้ | "rewards" | wrong |
| words.th.ts:186, :202, :210 | เรื่องดีไหลผ่าน… โน้มเข้าหามันได้เลย / รับแต่ละปีอย่างที่มันมา | เรื่องที่ดีคือ… ทำได้เต็มที่ / ค่อยๆ ดูไปทีละปี | "flows through… lean into it", "take each year as it comes" | wrong |
| words.th.ts:201 | เป็นปีที่ควรไปอย่างมั่นคงและรักษาสิ่งที่มีไว้ | ปีนี้ควรระวังและรักษาสิ่งที่มีไว้ | | better |
| words.th.ts:210, :214 | ลงเวลากับตรงนี้ | ให้เวลากับเรื่องนี้ | ลงเวลา means to clock in | wrong |
| words.th.ts:212, :215 | ดวงบอกได้แค่สภาพอากาศ ส่วนจะแล่นเรืออย่างไรขึ้นอยู่กับคุณ | ดวงเป็นแค่แนวทาง จะทำอย่างไรอยู่ที่คุณ | sailing metaphor | weird |
| words.th.ts:122, :131 | เปล่งประกายที่สุดเมื่ออยู่ไกลบ้าน | มักได้ดีเมื่ออยู่ไกลบ้าน | "shine" | weird |

## H. Feng shui (flyingstars). words.th.ts read to line 363, the rest in full
| file:line (src/arts/flyingstars/) | now | change to | why | severity |
|---|---|---|---|---|
| plainView.ts:148 | แต่ละมุมของบ้านดวงดีแค่ไหน … ดวงของบ้าน … แล้วขยับไปบ้างทุกปีทุกเดือน | แต่ละมุมของบ้านดีเรื่องอะไร … และเปลี่ยนเล็กน้อยทุกปีและทุกเดือน | ดวง is for people | weird |
| plainView.ts:158, :159; matchWords.th.ts:15, :34; words.th.ts:120 | แรงที่เสียเปล่า | เหนื่อยเปล่า | "wasted energy" | wrong |
| plainView.ts:160 | ไฟ ขโมย และการหักหลัง | ไฟไหม้ ขโมย และคนหักหลัง | ไฟ alone = light or electricity | wrong |
| plainView.ts:163 | แย่สุด | ควรเลี่ยง | as a cell label it frightens | inappropriate |
| plainView.ts:170-173 | ดวงสุขภาพมักชะงัก / พลิกกลับ | เรื่องสุขภาพไม่ค่อยคืบหน้า / เรื่องเงินขึ้นๆ ลงๆ | | weird |
| plainView.ts:174-178 | ทั้งบ้านเชื่อมกัน… / ดวงไหลลื่นทั้งบ้าน | ดีทั้งบ้านไปอีกนาน / โชคดีทั่วทั้งบ้าน | "the house connects" | weird |
| plainView.ts:180, :182; words.th.ts:185, :318 | ปี ${from} ถึง ${to}, แบบ 2004 ถึง 2023; words.th.ts:254, :310 ${year} ค.ศ. | พ.ศ. (+543) | settled year rule | wrong |
| viewWords.th.ts:16, :17 | ปีที่สร้างหรือย้ายเข้า / เช่น 2019 | ปีที่สร้างหรือย้ายเข้า (พ.ศ.) / เช่น 2562 (accept both, convert) | same; needs code | wrong |
| plainView.ts:191-195, :199-203 | ให้คึกคัก / ให้เงียบไว้ | ควรใช้บ่อยๆ / ควรใช้น้อยๆ อย่าเสียงดัง | "keep it lively / keep it quiet" | weird |
| plainView.ts:207, :206 | (ด) / (ป) | (เดือน) / (ปี) | | better |
| plainView.ts:223, :224 | เคราะห์หนักที่สุดของปีมาตกที่จุดที่อ่อนอยู่แล้ว ให้เงียบที่สุดและห้ามเจาะ | ปีนี้มุมนี้ต้องระวังที่สุด อย่าต่อเติม เจาะผนัง หรือทำเสียงดัง (五黃) | frightening | inappropriate |
| plainView.ts:225, :226 | ดวงเจ็บป่วยมาตกที่นี่ | มุมนี้ต้องระวังเรื่องสุขภาพ เปิดให้แสงเข้าและอากาศถ่ายเท (二黑) | | inappropriate |
| plainView.ts:230 | ไปกระตุ้นจุดอ่อน | ปีนี้มุมนี้ไม่ถูกกับสีแดงและของร้อน | no subject | wrong |
| matchWords.th.ts:17, :36 | แผนพัง | แผนไม่เป็นไปตามที่คิด | | better |
| matchWords.th.ts:40 | เป็นคู่ที่ไม่ดี อาจนำการหักหลังและอุบัติเหตุมาให้ | ทิศของทั้งคู่ไม่ค่อยเข้ากัน ให้ระวังเรื่อง… | tells a couple they bring betrayal and illness | inappropriate |
| viewWords.th.ts:7 | บันทึกที่ที่คุณใช้เวลาอยู่ … ข้อมูลเก็บไว้ในเบราว์เซอร์นี้ เฉพาะของคนนี้เท่านั้น | บันทึกบ้านหรือที่ทำงาน ข้อมูลเก็บไว้ในเครื่องนี้ แยกตามแต่ละคน | "of this person only" is unclear; the Android app isn't a browser | wrong |
| viewWords.th.ts:23 | เงินและความเคลื่อนไหว | เงินและงาน | "activity" | weird |
| goodDaysWords.th.ts:84, :85 | withTerm s9: ดาวที่ดีที่สุดของยุค 20 ปีนี้ … (2024–2043) | ดาวที่ดีที่สุดในช่วงนี้ … (พ.ศ. 2567–2586) | "ยุค 20 ปีนี้" is unclear | wrong |
| goodDaysWords.th.ts:89, :90 | นำการเสียเงินและของหาย / นำความเจ็บป่วย | วันนี้ระวังเงินและของหาย / วันนี้ดูแลสุขภาพ | "brings illness" | inappropriate |
| goodDaysWords.th.ts:94, :59, :47 | วันแตกของเดือน / ยามแตก / วันแตกของปี | วันที่ไม่ควรเริ่มเรื่องใหม่ (วันปะทะเดือน 月破) / ช่วงเวลาปะทะวัน / วันปะทะปี | "broken day"; the rest of the file says ปะทะ | wrong |
| goodDaysWords.th.ts:98, :47 | วันร้ายที่สุดในรอบปี | วันที่ควรเลี่ยงที่สุดในรอบปี | | better |
| goodDaysWords.th.ts:96, :97 | วันปิดในรอบสิบสองวันของปฏิทิน | ปฏิทินจีนว่าไม่เหมาะจะเริ่มเรื่องใหม่ | | better |
| FlyingStarsCalendar.tsx:93 | (110 words) | วันนี้ควรทำอะไร ดูจากป้าย: ย้าย = ย้ายบ้าน, สร้าง = รีโนเวตหรือขุดดิน, เริ่ม = เปิดกิจการหรือเริ่มงาน, เลี่ยง = วันที่ไม่ควรเริ่มเรื่องใหญ่ กดที่วันเพื่อดูรายละเอียด | too long, terms first | weird |
| FlyingStarsCalendar.tsx:138, :151; words.th.ts:248, :298 | สามสังหาร (三煞) | ทิศที่ห้ามหันหลังให้ (三煞) | "three killings" | inappropriate |
| FlyingStarsCalendar.tsx:145, :151 | ปีตั้งแต่ 4 ก.พ. ${solarYear} | พ.ศ. | year rule | wrong |
| FlyingStarsCalendar.tsx:237 | มีผลมากที่สุดเมื่อเพิ่มเลข 5 หรือ 2 ให้มุมที่มีเลขนั้นอยู่แล้ว | มีผลมากขึ้นถ้าตรงกับมุมที่เป็นเลข 5 หรือ 2 อยู่แล้ว | | weird |
| words.th.ts:31 | ไตกับหูทำงานหนัก (:39 ตากับหัวใจทำงานหนัก, :89 ศีรษะกับปอดทำงานหนัก) | ระวังเรื่องไตและหู (ตาและหัวใจ / ศีรษะและปอด) | "ears work hard" | wrong |
| words.th.ts:33 | ระบบประสาท | เส้นประสาท | body part list | better |
| words.th.ts:35, :242 | จักรพรรดิแห่งเคราะห์ | ดาวที่ต้องระวังที่สุด | frightening | inappropriate |
| words.th.ts:37 | ดาวทหารแตกทัพ | ดาวเจ็ดแดง (ดาวแตกหัก) | | better |
| words.th.ts:52, :56 | คู่ครองตึงใส่กัน / ผู้หญิงในบ้านตึงใส่กัน | คู่ครองไม่ค่อยลงรอยกัน / ผู้หญิงในบ้านไม่ค่อยลงรอยกัน | "tense at each other"; ตึง is slang now | wrong |
| words.th.ts:67, :92 | เสี่ยงไฟ | เสี่ยงไฟไหม้ | | wrong |
| words.th.ts:72 | ย่องเบา | ขโมยขึ้นบ้าน | old police word | better |
| words.th.ts:88 | คู่รวย | คู่ที่ดีเรื่องเงิน | reads "rich couple" | weird |
| words.th.ts:90 | ปากจัด | พูดจาแรง | crude | better |
| words.th.ts:102 | สุขภาพ…โชคเงินอ่อนลง (:101, :102, :184, :185 โชคเงิน) | โชคเรื่องเงิน | not a Thai compound | wrong |
| words.th.ts:141 | ปิดดีล | ตกลงธุรกิจ | slang | wrong |
| words.th.ts:140 | เคลียร์ของ | จัดของ ทิ้งของที่ไม่ใช้ | | better |
| words.th.ts:174 | คุณเป็นคนที่อยู่ตรงกลางของเรื่องราว | คุณเป็นหลักให้คนรอบตัว | "centre of the story" | wrong |
| words.th.ts:176 | ทะเลสาบที่ระยิบระยับ | คุณร่าเริงเหมือนทะเลสาบที่ต้องแสงแดด | | better |
| words.th.ts:186 | บ้านมีความเคลื่อนไหวและอากาศถ่ายเท | เปิดหน้าต่างให้อากาศถ่ายเท และใช้ทุกห้องบ้าง | | weird |
| words.th.ts:192-194 | บ้านเชื่อมเป็นหนึ่งเดียว | ดีทั่วทั้งบ้าน | | weird |
| words.th.ts:198, :199 | ส่วนนั่งเล่นที่คึกคัก | ห้องนั่งเล่นที่ใช้บ่อย | | weird |
| words.th.ts:234 | มีพลังทะเลาะ ให้ผ่อนด้วย… | มักมีเรื่องทะเลาะ แก้ด้วย… | "quarrel energy" | wrong |
| words.th.ts:239-246 | ดาวโรคจรมา / ดาวห้าเหลืองจรมา | ปีนี้มุมนี้ต้องระวัง… (first), term after | จรมา is astrologers' Thai | weird |
| words.th.ts:310, :318 | รับเคราะห์หนักที่สุดของปี / ปีนี้พลังตก | เป็นจุดที่ต้องระวังที่สุดของปี / ปีนี้ไม่ค่อยดีเรื่องสุขภาพ | | inappropriate |
| words.th.ts:315 | ได้แรงหนุนในปีนี้ | ดีเป็นพิเศษในปีนี้ | | better |
| words.th.ts:313 | ให้หันหน้าไป${ทิศ} อย่าให้อยู่ข้างหลัง | นั่งหันหลังให้ทิศ A และหันหน้าไปทิศ B ก็พอ | two rules said four ways | better |
| words.th.ts:339 | แต่แก้ง่าย ๆ ได้ | แต่แก้ได้ง่าย | word order | wrong |

## I. Western (western). plainView, plainCalendar, lucky, calendarWords, goodDaysWords.plain and words read in full
| file:line (src/arts/western/) | now | change to | why | severity |
|---|---|---|---|---|
| plainView.ts:57, :58 | …จึงไม่แสดงเรือน (เรื่องต่างๆ ในชีวิต) และลัคนา (บุคลิกที่คนอื่นเห็น) และดาวจันทร์อาจคลาดไปไม่กี่องศา | ถ้าใส่เวลาเกิด จะเห็นเพิ่มว่าคนอื่นมองคุณแบบไหน (ลัคนา) และดวงแต่ละเรื่องในชีวิต (เรือน) | term first, long | better |
| plainView.ts:59 | บุคลิกที่คนอื่นเห็น | ภาพที่คนอื่นเห็น | | better |
| plainView.ts:63 | สีแดงคือตึงกัน | สีแดงคือขัดกัน | ตึง is slang now | wrong |
| plainView.ts:70, :74 | แรงแค่ไหน / แรง อยู่บ้านตัวเอง / อึดอัด | ส่งผลแค่ไหน / ส่งผลมาก (อยู่ราศีของตัวเอง) / ส่งผลไม่เต็มที่ | | weird |
| plainView.ts:73 | เงินร่วมกับคนอื่นและความเปลี่ยนแปลงลึกๆ | เงินที่ใช้ร่วมกับคนอื่นและการเปลี่ยนแปลงครั้งใหญ่ | "deep changes" | weird |
| plainCalendar.ts:43 | โชว์ผลงาน งานปาร์ตี้ ออกเดต | อวดผลงาน งานเลี้ยง นัดกับคนที่ชอบ | plain for all ages; short label โชว์ สนุก > ให้คนเห็นผลงาน | better |
| plainCalendar.ts:46, :47 | เจาะลึก / ออกไปเปิดโลก | ค้นหาคำตอบ / เดินทาง เรียนรู้ | | better |
| calendarWords.th.ts:8 | ปฏิทินนี้ครอบคลุมปี 1700 ถึง 2200 | ปฏิทินนี้ดูได้ตั้งแต่ปี พ.ศ. 2243 ถึง 2743 | year rule; ครอบคลุม | wrong |
| calendarWords.th.ts:11 | เรื่องที่ดาวนั้นดูแลจะช้าลงและวนกลับมาให้ทบทวน | เรื่องที่เกี่ยวกับดาวนั้นมักช้าหรือต้องทำซ้ำ | | weird |
| calendarWords.th.ts:16 | วันนี้ไม่มีดาวเคลื่อนช้าดวงไหนทำมุมตรงกับดวงของคุณ | วันนี้ไม่มีเรื่องใหญ่เป็นพิเศษในดวงคุณ (ดาวเคลื่อนช้าไม่ทำมุม) | jargon alone | weird |
| goodDaysWords.plain.th.ts:15 | อารมณ์ลึก เรื่องอาจกลายเป็นร้าย | วันนี้อารมณ์แรงง่าย ใจเย็นไว้ | "deep mood, may turn nasty" | wrong |
| goodDaysWords.plain.th.ts:16 | ดวงจันทร์ไม่สบายตัวในราศีมังกร เย็นชาและทำอะไรก็ฝืด | วันนี้ทำอะไรอาจติดขัดหน่อย คนรอบตัวก็อาจดูเย็นชา | "the moon is uncomfortable" (sounds ill) | wrong |
| goodDaysWords.plain.th.ts:17, :18, :40, :41 | ดวงจันทร์ไม่ทำมุมกับดาวใดอีกก่อนย้ายราศี | ช่วงนี้ไม่เหมาะเริ่มเรื่องใหม่ มักไม่เห็นผล (term: ดวงจันทร์ว่าง) | reason unreadable; say the advice first | weird |
| goodDaysWords.plain.th.ts:22 | ยังไม่ใช่เวลาแต่งงานหรือผูกมัด | ยังไม่ควรแต่งงานหรือตกลงคบกันจริงจัง | ผูกมัด is negative | weird |
| goodDaysWords.plain.th.ts:23 | เปลี่ยนลุค | เปลี่ยนทรงผมหรือการแต่งตัว | | better |
| goodDaysWords.plain.th.ts:24 | ย้อนกลับมาเล่นงาน | มีปัญหาตามมาทีหลัง | | better |
| goodDaysWords.plain.th.ts:27 | วันนี้ดาวเสาร์เสียดสีความรู้สึกกำเนิดของคุณเล็กน้อย | วันนี้เรื่อง…อาจติดขัดเล็กน้อย | เสียดสี = sarcastic; "natal feeling" | wrong |
| goodDaysWords.plain.th.ts:32 | ให้คะแนนจากสิ่งที่ดาวนั้นเหมาะ และดูว่า…อยู่หรือไม่ | แต่ละช่วงมีดาวประจำ ช่วงไหนดาวเข้ากับเรื่องที่จะทำจะได้คะแนนมาก | ungrammatical | wrong |
| goodDaysWords.plain.th.ts:39 | ดาวอังคารให้ผลแรง | ช่วงนี้ต้องระวัง: … | | better |
| words.th.ts:32 | คุณเจอชีวิตแบบตรง ๆ ชอบเป็นคนเริ่ม … นำด้วยการทำให้ดู ยิ่งมีเรื่องท้าทายตรงหน้า | คุณเป็นคนตรงๆ ชอบเริ่มก่อน ทำเร็ว และทำให้คนอื่นดูเป็นตัวอย่าง ยิ่งงานยากยิ่งอยากทำ | "meet life head-on" | wrong |
| words.th.ts:39, :87 | ความไว้ใจได้ | ความน่าไว้ใจ | not a word | wrong |
| words.th.ts:44 | คุณสะสมไอเดีย คนรู้จัก และทักษะ | คุณชอบรู้อะไรใหม่ๆ รู้จักคนเยอะ และทำได้หลายอย่าง | "collect" | weird |
| words.th.ts:45 | ฝีมือการใช้คำ | การเลือกใช้คำเก่ง | | better |
| words.th.ts:50 | คุณใช้ความรู้สึกนำ | คุณตัดสินใจจากความรู้สึก | "lead with feeling" | wrong |
| words.th.ts:51 | ความภักดีเต็มหัวใจ (:57, :75) | รักจริง ไม่ทิ้งกัน | ภักดี is used of loyalty to a king | weird |
| words.th.ts:52 | หลบเข้ากระดอง | เก็บตัวเวลาเสียใจ | "retreat into its shell" | weird |
| words.th.ts:56 | คุณเป็นคนเปล่งประกาย | คุณเป็นคนที่ใครๆ ก็สังเกตเห็น | "you shine" | weird |
| words.th.ts:58 | เก็บคำติมาคิดเป็นเรื่องส่วนตัว | ใครติแล้วเก็บมาคิดมาก | "take personally" | wrong |
| words.th.ts:64 | ความเป๊ะเกินเหตุ | ความละเอียดเกินไป | slang | wrong |
| words.th.ts:67 | ให้ความสำคัญกับคนรอบข้าง | ใส่ใจคนรอบข้าง | | better |
| words.th.ts:68 | คุณมองหาความสมดุลและคู่คิด | คุณชอบความพอดี และอยากมีคนไว้ปรึกษา | "seek balance and partnership" | weird |
| words.th.ts:69 | ศิลปะการประนีประนอม | พูดให้คนตกลงกันได้ | | better |
| words.th.ts:73, :74 | เข้มข้น / คุณไปให้สุดทาง … มีแรงพอจะเริ่มต้นตัวเองใหม่หลังความสูญเสียทุกครั้ง | จริงจัง / คุณทำอะไรทำจริง … และเริ่มใหม่ได้เสมอหลังเจอเรื่องหนัก | เข้มข้น describes coffee; also vedic/plainTexts:15, :47 | wrong |
| words.th.ts:75 | การอ่านคนขาด | การมองคนออก | | better |
| words.th.ts:80 | การผจญภัย … ความคิดใหญ่ ๆ หล่อเลี้ยงคุณ | คุณมีความสุขเวลาได้เดินทาง ได้เรียนรู้ และได้คิดเรื่องใหม่ๆ | "big ideas feed you" | wrong |
| words.th.ts:86 | ได้ความนับถือมาจากการทำงาน | คนนับถือเพราะผลงาน | | weird |
| words.th.ts:92 | มองเห็นระบบที่อยู่เบื้องหลังเรื่องตรงหน้า | มองออกว่าเรื่องหนึ่งเกี่ยวกับอะไรอีกบ้าง | "see the system behind" | weird |
| words.th.ts:98 | คุณรับรู้ทุกอย่าง … ความเห็นใจคนอื่นของคุณแทบไม่มีขอบเขต | คุณไวต่อความรู้สึกคนอื่น … และเห็นใจคนง่ายมาก | "almost without boundary" | wrong |
| words.th.ts:100 | หลงไปกับคนอื่นจนลืมตัวเอง | ตามใจคนอื่นจนลืมตัวเอง | | weird |
| words.th.ts:106, :304, :317, :319 | ความต้องการข้างใน / ลึก ๆ แล้ว / ตัวตนลึก ๆ / ลึก ๆ ข้างใน | สิ่งที่ทำให้สบายใจ / (cut) / ตัวตนของคุณ / ข้างใน | "deep down" rule (guide) | weird |
| words.th.ts:109 | คุณไล่ตามสิ่งที่ต้องการและต่อสู้อย่างไร | เวลาอยากได้อะไร คุณทำอย่างไร | "pursue and fight" | wrong |
| words.th.ts:112, :114, :116 | คุณขบถและคิดใหม่ตรงไหน / เจอวิกฤตแล้วเกิดใหม่ / ด้านดิบที่ไม่ยอมใคร | เรื่องที่คุณไม่อยากทำตามใคร / เรื่องที่เปลี่ยนชีวิตคุณ / ด้านที่ไม่ยอมใคร | เกิดใหม่ = reincarnated to a Thai reader; ดิบ = crude | wrong |
| words.th.ts:125 | บ้าน ครอบครัว รากเหง้า | บ้าน ครอบครัว และปู่ย่าตายาย | same as bazi | better |
| words.th.ts:128 | คู่แข่งที่เปิดหน้า | คู่แข่งที่เห็นชัดๆ | "open enemies" | weird |
| words.th.ts:129 | เงินร่วม ความใกล้ชิด วิกฤต และการเกิดใหม่ | เงินที่ใช้ร่วมกับคนอื่น ความใกล้ชิด และการเปลี่ยนแปลงครั้งใหญ่ | same | wrong |
| words.th.ts:133 | การปิดฉาก และความช่วยเหลือที่มองไม่เห็น | การพักผ่อน อยู่คนเดียว และคนที่ช่วยโดยไม่บอก | "unseen help" sounds like spirits | weird |
| words.th.ts:140, :141 | แรงขับที่ทำให้โตได้ถ้ายอมออกแรง | ขัดกันจนเครียด แต่ถ้าพยายามจะเก่งขึ้น | แรงขับ | wrong |
| words.th.ts:149, :213 | อยากจุดไฟให้คนอื่น / ปล่อยให้คนอื่นเป็นคนจุดไฟ / ประกายไฟในตัวมีไม่มากนัก | ชอบชวนคนอื่นให้อยากทำ / ให้คนอื่นเริ่มก่อน / อาจไม่ค่อยมั่นใจ | "set others on fire", arson; the plain version keeps it too | wrong |
| words.th.ts:150, :214 | คุณเป็นคนติดดินมาก / ความรอบคอบแบบติดดิน | คุณเป็นคนอยู่กับความจริง / ความรอบคอบ | ติดดิน in Thai = humble, unpretentious; not "practical" | wrong |
| words.th.ts:152, :216 | คุณรู้สึกลึก มีญาณ | คุณไวต่อความรู้สึก และเดาใจคนอื่นเก่ง | มีญาณ = claims psychic power | wrong |
| words.th.ts:157, :221 | ยืนหยัดในจุดของตัวเอง | ไม่เปลี่ยนใจง่ายๆ | "stand your ground" | weird |
| words.th.ts:164, :165 | ทำงานแบบแปลก ๆ และต้องใช้สติคุม / ต้องออกแรงมากกว่าปกติ | ส่งผลไม่เต็มที่ / ต้องพยายามมากกว่าปกติ | | weird |
| words.th.ts:187 | ปิดวงจรเก่าและเตรียมพื้นให้สิ่งที่กำลังจะมา | จบเรื่องเก่าและเตรียมเริ่มเรื่องใหม่ | "close cycles, prepare the ground" | wrong |
| words.th.ts:184, :230 | ใช้ชีวิตผ่านความสัมพันธ์กับคนอื่น | ให้ความสำคัญกับคนรอบตัว | "live through relationships" | wrong |
| words.th.ts:198, :206, :207 | มีที่ให้ขยับตัว / มีอะไรให้รอคอย / พื้นที่มั่นคงใต้เท้า | คุณต้องได้ลงมือทำ / มีเรื่องให้ตั้งตารอ / แผนที่ชัดและชีวิตที่มั่นคง | "firm ground under your feet" | wrong |
| words.th.ts:216, :239, :240, :241 | ขัดกัน ทำให้มีแรงขับแต่ต้องออกแรง | ขัดกันบ้าง ต้องพยายามจึงจะไปด้วยกันได้ | | wrong |
| words.th.ts:249, :250, :252 | คลื่นความเปลี่ยนแปลงกะทันหัน / ช่วงเพ้อฝัน / แรงดึงไปหาทิศทางชีวิต | ช่วงที่มีเรื่องเปลี่ยนกะทันหัน / ช่วงที่ยังไม่ชัดเจน / ช่วงที่เริ่มรู้ว่าอยากไปทางไหน | | wrong |
| words.th.ts:257, :264 + :404 | ช่วงงานหนัก… มาตกตรงที่ความรู้สึกของคุณ / มาทดสอบ…มักผ่านคนรอบตัว | ช่วงงานหนักและความรับผิดชอบ ส่งผลกับความรู้สึกของคุณโดยตรง / …มีเรื่องให้คิดเกี่ยวกับ…มักมาจากคนรอบตัว | glued sentence isn't Thai | wrong |
| words.th.ts:305 | ลึก ๆ แล้วคุณเป็นคน… เวลาจะสบายใจ คุณต้องได้ลงมือทำและมีที่ให้ขยับตัว และในตัวคุณมี…อยู่มาก | คุณเป็นคน… (ราศี…) สิ่งที่ทำให้สบายใจคือ… และคุณมี…มาก | the first line a reader sees; needs PLAIN_MOON_NEED as noun phrases | wrong |
| words.th.ts:312, :319 | เวลาเครียดอาจเผลอไปทางความใจร้อน | เวลาเครียดอาจ + verb (ใจร้อน) | glue: shadow is a noun list | wrong |
| words.th.ts:314 | ตำแหน่งของดาวดวงนี้จึงแต่งสีให้เส้นทางชีวิตทั้งหมด | ดาวดวงนี้จึงมีผลกับทั้งชีวิต | "colours the whole path" | wrong |
| words.th.ts:319 | จะแม่นน้อยลงนิดหน่อย | อาจคลาดเคลื่อนเล็กน้อย | | better |
| words.th.ts:328, :336, :330 | แสดงออกผ่านเรื่อง… / ทำงานเข้าข้างในมากกว่า / พลังจึงหันเข้าข้างใน | เห็นชัดในเรื่อง… / คุณมักเก็บไว้คิดก่อน | | wrong |
| words.th.ts:333-335 | ทำงานได้ลื่นเป็นพิเศษ / ทุกด้านจึงถ่วงกันพอดี | เป็นจุดเด่นของคุณ / ทุกด้านจึงพอๆ กัน | | weird |
| words.th.ts:344, :348 | หันออกสู่โลก และถูกหล่อหลอมด้วยคนรอบตัว / โลกข้างในของคุณต้องมาก่อน | ชอบอยู่กับคนและได้เรียนรู้จากคนรอบตัว / คุณให้ความสำคัญกับเรื่องส่วนตัวและครอบครัวก่อน | | wrong |
| words.th.ts:348 | คุณเติบโตที่สุดผ่านคนอื่น | คนรอบตัวช่วยให้คุณเก่งขึ้น | "grow through others" | wrong |
| words.th.ts:345 | ส่วนผสมในตัวคุณ | นิสัยที่เด่นที่สุด | recipe word | weird |
| words.th.ts:352 | ดาวคุยกันอย่างไร | ดาวแต่ละดวงเกี่ยวกันอย่างไร | | better |
| words.th.ts:353, :357 | แบบแผนที่แรงที่สุดในตัวคุณเชื่อม…เข้าด้วยกัน ทั้งสองอย่าง… | นิสัยสองด้านที่เด่นที่สุดของคุณคือ…กับ… สองอย่างนี้… | "the strongest pattern links" | wrong |
| words.th.ts:359 | ใจเย็นกับเรื่องนี้ เพราะตรงนี้แหละที่คุณจะเติบโต | ค่อยๆ ปรับไป แล้วจะดีขึ้นเอง | | weird |
| words.th.ts:365, :369 | เวลาอยากได้อะไรหรืออยากได้ใคร คุณไล่ตามแบบคนที่… | เวลาชอบใครหรืออยากได้อะไร คุณจะเป็นคน… | อยากได้ใคร is sexual | inappropriate |
| words.th.ts:364, :368 | มักชอบคนที่มีความกล้า พลัง และความซื่อตรง | มักชอบคนที่กล้าและตรงไปตรงมา (needs adjective list) | glue | better |
| words.th.ts:375 | เส้นทางการงานต้องการให้คุณเป็นคน… | งานที่เหมาะคืองานที่ได้… | | wrong |
| words.th.ts:376, :111 | ฝีมือจะค่อย ๆ สุกงอมผ่าน… | จะเก่งขึ้นเรื่อยๆ ถ้าใช้… | "ripen" | wrong |
| words.th.ts:381 | ความสำเร็จจะค่อย ๆ มาผ่าน… เพราะผลจะพอกพูนขึ้นทุกปี | ความสำเร็จของคุณมาจาก… ทำต่อไปเรื่อยๆ ผลจะดีขึ้นทุกปี | พอกพูน is used of fat and debt | wrong |
| words.th.ts:387, :389 | ก้าวออกจากพื้นที่สบาย / ความไม่คุ้นนั่นเองคือสัญญาณว่ามาถูกทาง | กล้าทำสิ่งที่ไม่ถนัด / ตอนแรกอาจไม่คุ้น แต่ทำไปเรื่อยๆ จะดีเอง | "comfort zone" | wrong |
| words.th.ts:390 | ขยับไปอีกทางสักก้าวเล็ก ๆ | ลองทำต่างจากเดิมทีละนิด | | weird |
| words.th.ts:397, :403 | ใจคุณจดจ่อกับการเป็นคน… | ช่วงนี้คุณอยากเป็นคน… | | wrong |
| words.th.ts:399, :406 | จุดเปลี่ยนที่ชีวิตเรียกร้องให้คุณโตขึ้น | ช่วงที่ต้องรับผิดชอบเรื่องใหญ่ขึ้น | "life demands" | wrong |
| words.th.ts:399 | getUTCFullYear() | +543 พ.ศ. | year rule | wrong |
| words.th.ts:405 | เป็นช่วงที่นิ่งพอจะค่อย ๆ สร้างอะไรสักอย่าง | เป็นช่วงที่เหมาะจะค่อยๆ ทำสิ่งที่ตั้งใจไว้ | | weird |
| words.th.ts:412 | ตั้งใจให้ชัดแล้วเริ่มจากเรื่องเล็ก ๆ | คิดให้ชัดว่าอยากได้อะไร แล้วเริ่มจากเรื่องเล็กๆ | "set intentions" | weird |
| words.th.ts:414 | ช่วงสุดทาง เรื่องต่าง ๆ ปรากฏชัด อารมณ์พุ่งสูง | ช่วงที่เรื่องต่างๆ เห็นผล อารมณ์อาจแรงกว่าปกติ | "peak" | wrong |

## K. Vedic (Indian chart). plainView, matchWords, lucky, yearAheadWords, goodDaysWords.plain, plainTexts, calendar and view words in full; words.th.ts to line 483; texts.th.ts sampled (every sixth line)
| file:line (src/arts/vedic/) | now | change to | why | severity |
|---|---|---|---|---|
| article.th.ts:5, :7, :10-14; plainView.ts:116, :132; lucky.ts:67, :80, :112; matchWords.th.ts:51, :76, :77; goodDaysWords.plain.th.ts:21, :22, :51; calendarWords.th.ts:5; plainCalendar.ts:33 | โหราศาสตร์ฮินดู / แบบฮินดู / ปฏิทินฮินดู | ดวงอินเดีย / แบบอินเดีย / ปฏิทินอินเดีย | one name (guide); ฮินดู is a religion. 66 uses in 32 files. Keep "ศาสนาฮินดู" and "เทพฮินดู" | weird |
| words.th.ts:156, :190; article.th.ts:7 | ชโยติษ / โชฺยติษ | โชยติษ, once, in the article; elsewhere ดวงอินเดีย | two spellings; ฺ can't be read by most people | wrong |
| yearAheadWords.th.ts:22, :25 | วิมโศตรี | วิมโศตตรี | the rest of the art has ตต | wrong |
| plainView.ts:118, :140, :164; words.th.ts:73, :181 and goodDaysWords.plain.th.ts:28, :186 | ฤกษ์ของดาวจันทร์ / นักษัตรอัศวินี | กลุ่มดาวที่ดวงจันทร์อยู่ตอนเกิด (นักษัตร) everywhere | one thing, two names; ฤกษ์ to a Thai reader = a lucky time, and ปีนักษัตร = the animal year, so the plain words must come first | wrong |
| words.th.ts:139, :144 vs :76 and lucky.ts:55-60 | เจ้าเรือน…ภพที่ 7 / เจ้าเรือนที่ 7 | เจ้าของภพที่ 7 | เรือน and ภพ for one thing; ภพ in the Indian and Thai charts, เรือน only in the Western | wrong |
| plainView.ts:117, :142 | บุคลิกที่คนอื่นเห็น / ตัวคุณในสายตาคนอื่น | คนอื่นมองคุณแบบไหน | one label | better |
| plainView.ts:131 | (one 70-word key) | ดาวแต่ละดวงใช้ตัวย่อ: อา จ อ พ พฤ ศ ส รา เก สีเขียวคือดวงดีในเรื่องนั้น สีแดงคือต้องระวัง (rest under วิธีอ่าน) | long | better |
| plainView.ts:135, :149-155 | แรง อยู่บ้านตัวเอง / สบายๆ / อึดอัด / ลำบาก / อ่อนที่สุด | ดีมาก / ดี / ไม่ค่อยดี / ไม่ดี / ต้องระวังที่สุด | moods for planets don't tell strength | weird |
| plainView.ts:167 | ตอนเกิดคุณเหลือช่วงของดาวศุกร์อีก 5 ปี | ช่วงแรกของชีวิตคุณเป็นช่วงของดาวศุกร์ ยาว 5 ปี | "at birth you had 5 years left" | wrong |
| plainView.ts:174 | ตอนนี้ไม่ใช่ | ตอนนี้ไม่ได้อยู่ในช่วงนี้ | no object | wrong |
| matchWords.th.ts:27, :65 | วรรณะศูทรกับพราหมณ์ | in รายละเอียด only, with "(ชื่อกลุ่มในตำรา ไม่เกี่ยวกับฐานะจริง)" | tells a real person their caste | inappropriate |
| matchWords.th.ts:30, :56 | ความเข้ากันทางกาย(และสัญชาตญาณ) | ความใกล้ชิดของคู่รัก | "physical compatibility" is blunt, shown to families too | inappropriate |
| matchWords.th.ts:38, :79 | นาฑีโทษ…ถือเป็นเรื่องใหญ่ / โยงกับสุขภาพและลูก แต่โหรอาจเห็นว่าหักล้างไปแล้ว | ตำราให้ดูเรื่องสุขภาพและลูกเพิ่ม แต่หลายกรณีไม่ถือว่าเป็นปัญหา | frightens a couple about children | inappropriate |
| matchWords.th.ts:46, :82; words.th.ts:381-384, :417 | มีโทษดาวอังคาร / คุณมีความร้อนแรงเรื่องคู่ / จับคนที่ร้อนแรงเรื่องรักคู่กับ… | คุณอาจใจร้อนกับคนรัก (ตำราเรียกโทษดาวอังคาร มังคลิก) | ร้อนแรงเรื่องรัก in Thai = highly sexual | inappropriate |
| plainTexts.th.ts:92-94 | ความร้อนแรงในเรื่องรัก / ดวงจันทร์ที่โดดเดี่ยว | ความใจร้อนกับคนรัก / ช่วงที่อาจรู้สึกเหงา | same | inappropriate |
| yearAheadWords.th.ts:17, :21 | จะได้…/ เรื่องเด่นคือ… / มีเรื่อง…แทรกเข้ามา | ช่วงนี้ดีเรื่อง… / เรื่องสำคัญคือ… / และมีเรื่อง…ด้วย | glue: "จะได้ความมั่นใจ ภาวะผู้นำ และชื่อเสียงดี" | weird |
| goodDaysWords.plain.th.ts:10, :28 | กลุ่มดาวแบบดุ / แบบผสม / แบบเคลื่อนไหว | วันนี้เหมาะกับเรื่องที่ต้องเด็ดขาด / เรื่องทั่วไป / การเดินทาง | "fierce type constellation" | weird |
| goodDaysWords.plain.th.ts:16, :19 | วันจันทร์ดับ | วันเดือนดับ | reads "Monday dies out"; a Thai reader takes วันจันทร์ as Monday | wrong |
| goodDaysWords.plain.th.ts:23 | ปลายข้างแรม กำลังอ่อนสำหรับงานแต่ง | ปลายข้างแรม ไม่ค่อยเหมาะกับงานแต่งและขึ้นบ้านใหม่ | | weird |
| goodDaysWords.plain.th.ts:30 | ตำราเลี่ยงสำหรับงานอ่อนโยนและงานมงคล | ตำราว่าไม่เหมาะกับงานมงคล | "gentle work" | wrong |
| goodDaysWords.plain.th.ts:34 | เป็นวันแรง | ไม่เหมาะเริ่มงานมงคล | in Thai วันแรง is used of spirits | better |
| goodDaysWords.plain.th.ts:38-40 | ดวงอาทิตย์กับดวงจันทร์จับคู่กันแบบร้ายที่สุดแบบหนึ่ง | วันนี้ตำราว่าไม่ดีกับทุกเรื่องสำคัญ | reason unreadable | weird |
| goodDaysWords.plain.th.ts:44 | อ่อนไหว ให้วันนี้เรียบ ๆ ไว้ | วันนี้อารมณ์อ่อนไหวง่าย ทำเรื่องธรรมดาก็พอ | "keep today plain" | wrong |
| goodDaysWords.plain.th.ts:45-48 | ดวงจันทร์อยู่ตำแหน่งที่ยากที่สุดสำหรับคุณ | วันนี้คุณอาจเหนื่อยหรือหงุดหงิดง่าย เลื่อนเรื่องใหญ่ไปก่อน | | weird |
| goodDaysWords.plain.th.ts:52, :53 | ดาวศุกร์จมอยู่ในแสงดวงอาทิตย์ | ช่วงนี้ตำราให้เว้นงานแต่งและขึ้นบ้านใหม่ | "sunk in sunlight" | weird |
| goodDaysWords.plain.th.ts:54 | ถ้าเผาศพตอนนี้ต้องทำพิธีแก้ด้วยหุ่นห้าตัว | วันนี้ตำราอินเดียให้ทำพิธีแก้ก่อนพิธีฌาปนกิจ ปรึกษาผู้รู้ (ปัญจกะ) | blunt to a family in mourning; เผาศพ > พิธีฌาปนกิจ | inappropriate |
| goodDaysWords.plain.th.ts:71-79 | ผลได้ / เคลื่อนไหว กลาง ๆ / สูญเสีย / เจ็บป่วย เลี่ยงการเริ่มงานใหม่ | ได้ผลดี… / เหมาะกับการเดินทาง / ไม่ควรเริ่มเรื่องใหม่ (both) | one-word nouns; "sickness" on a clock | weird |
| plainCalendar.ts:34, :40-42 | วันอ่อนไหว / อารมณ์และพลังของคุณตก | วันที่ควรใจเย็น / วันนี้คุณอาจเหนื่อยง่าย (ดี: วันนี้คุณน่าจะสดชื่น) | | weird |
| calendarWords.th.ts:6, :10 | ปี (ค.ศ.) / ปี 1800 ถึง 2200 | ปี (พ.ศ.) / พ.ศ. 2343 ถึง 2743 | year rule (code too) | wrong |
| calendarWords.th.ts:13 | ดิถีว่าง วันดับ ภัทรา หรือโยคร้าย | ไม่ควรเริ่มเรื่องใหม่ | terms to the note | weird |
| plainTexts.th.ts:8 | ล้มแล้วลุกเร็ว และเกลียดการรอ … ความรู้สึกของคุณมาแรง พูดออกมาแล้วก็จบ | เจอเรื่องแย่ก็ไม่จมอยู่นาน และไม่ชอบรอ … รู้สึกอะไรก็พูดเลย พูดแล้วก็จบ | มาแรง = trending | wrong |
| plainTexts.th.ts:11 | คุณรู้สึกลึกและจำได้นาน … ทำได้เอง | คุณจริงจังกับความรู้สึกและจำได้นาน … ทำได้โดยไม่ต้องมีใครบอก | | wrong |
| plainTexts.th.ts:14 | มากกว่าการลุยคนเดียว | มากกว่าการทำคนเดียว | slang | wrong |
| plainTexts.th.ts:15 | เข้มข้น … อึดมาก มองทะลุผิวหน้าของเรื่องต่างๆ | จริงจัง … อดทนมาก ไม่เชื่ออะไรง่ายๆ | "see past the surface" (ผิวหน้า = facial skin) | wrong |
| plainTexts.th.ts:16 | คุณเหมือนลูกธนูที่พุ่งไป | คุณเหมือนลูกธนู มีเป้าหมายแล้วไปเลย | | better |
| plainTexts.th.ts:17 | คุณได้ที่ยืนมาด้วยการทำงานหนัก | คุณประสบความสำเร็จเพราะขยันและมีวินัย | "earn your place" | wrong |
| plainTexts.th.ts:18 | คุณเหมือนอากาศโล่งๆ … เดินทางของตัวเอง | คุณเหมือนสายลม เป็นตัวของตัวเอง … เลือกทางของตัวเอง | "open air" = empty; เดินทางของตัวเอง reads "travel" | wrong |
| plainTexts.th.ts:23 | มีมือของผู้รักษา | ดูแลคนป่วยเก่ง | "healer's hands" | wrong |
| plainTexts.th.ts:25 | ความคิดตัดตรงไปที่ความจริง ใส่ความอบอุ่นลงไปด้วย | พูดความจริงตรงๆ ลองพูดให้นุ่มลงหน่อย | | wrong |
| plainTexts.th.ts:28 | เรียนรู้ผ่านช่วงปั่นป่วน | เก่งขึ้นทุกครั้งที่ผ่านเรื่องหนัก | | weird |
| plainTexts.th.ts:30 | หล่อเลี้ยงคน | ดูแลคนอื่นเก่ง | "nourish people" | wrong |
| plainTexts.th.ts:32, :68 | ภูมิใจในรากเหง้า / รากเหง้าของครอบครัว | ภูมิใจในครอบครัว / ครอบครัวและบรรพบุรุษ | | better |
| plainTexts.th.ts:46 | เพื่อชาร์จพลัง | เพื่อพักให้หายเหนื่อย | slang; also texts.th.ts:47 | wrong |
| plainTexts.th.ts:49 | ควรขีดเส้นให้ชัด | รู้จักปฏิเสธบ้าง | "draw lines" | wrong |
| plainTexts.th.ts:55 | ก่อนจะปรี๊ดหรือเร่งความเร็ว | ก่อนจะโมโหหรือรีบเกินไป | slang | wrong |
| plainTexts.th.ts:60 | ไล่ตามเรื่องใหม่ได้ … คนชายขอบ | ลองเรื่องใหม่ได้ … คนที่ขาดโอกาส | คนชายขอบ labels people | inappropriate |
| plainTexts.th.ts:61 | รู้สึกหลงทางหรือถูกตัดขาด | รู้สึกเคว้งหรือโดดเดี่ยว | | better |
| words.th.ts:170, :235, :109, :334, :387 | ถูกกดดันอยู่บ้าง / มีกำลังปานกลาง (of a star) | ส่งผลไม่เต็มที่ / พอใช้ | "a bit pressured" | wrong |
| words.th.ts:172 | มีเสียงดังที่สุด | มีผลมากที่สุด | "speak loudest" | wrong |
| words.th.ts:185, :338, :455 | ดวงจันทร์กำลังโต / กำลังหด | ข้างขึ้น / ข้างแรม | growing / shrinking | wrong |
| words.th.ts:216, :272 | หล่อหลอมบทบาท / มีสีของดาว…ปนอยู่ | มีผลกับบทบาท / มีเรื่องของดาว…ด้วย | metaphors | weird |
| words.th.ts:287, :446 | ดาวเสาร์ให้รางวัลกับการทำงานสุจริต | คนที่ขยัน ซื่อสัตย์ และอดทนจะได้ผลดีในช่วงนี้ | | weird |
| words.th.ts:315 | …และตอนนี้ชีวิตวนอยู่กับ…/ ลึกๆ แล้วคุณ… | …ช่วงนี้เรื่องสำคัญคือ… / คุณเป็นคน… | วนอยู่กับ = stuck | wrong |
| words.th.ts:322, :426-431, :400, :370 | แบ่งชีวิตเป็นบทยาวๆ / บทของคุณว่าด้วย… | แบ่งชีวิตเป็นช่วงยาวๆ / ช่วงนี้เป็นเรื่อง… | "chapters" (rule) | wrong |
| words.th.ts:329, :330 | เวลาล้ม ชีวิตมักมีอะไรมารับไว้ | เวลาลำบากมักมีคนช่วย | "life catches you when you fall" | wrong |
| words.th.ts:347 | ดูดวงตามคอลัมน์ทั่วไปจะบอกว่าคุณเป็นคนราศี… | ถ้าดูดวงแบบทั่วไป คุณคือราศี… | "column" | better |
| words.th.ts:355, :391 | นับเป็นสัญญาณดีเงียบๆ / สัญญาณที่สงบ | ถือว่าดี | "quietly good sign" | wrong |
| words.th.ts:363 | แรงที่ใส่ไปจะทำให้แข็งแรงจริง | ต้องพยายามมากกว่าเรื่องอื่น แต่จะเก่งขึ้น | | wrong |
| words.th.ts:369 | มาจากความไม่ยอมแพ้ เลือกทางแล้วเดินให้สุด | ต้องไม่ท้อ เลือกแล้วทำให้เต็มที่ | | better |
| words.th.ts:372 | รักษาเครือข่ายไว้ให้อุ่น | ติดต่อคนรู้จักไว้เสมอ | "keep your network warm" | wrong |
| words.th.ts:392, :240 | มีไว้ให้ใคร่ครวญเท่านั้น | อ่านไว้เป็นแนวทางเท่านั้น | stiff | better |
| words.th.ts:397 | ออกผลแบบเบาๆ ไม่หวือหวา | มีผลไม่มาก | | better |
| words.th.ts:399 | จึงเป็นทุนที่ดีจริง | เป็นข้อดีที่ใช้ได้จริง | | better |
| words.th.ts:419, :421 | ไม่มีอย่างไหนทำงานในดวงคุณ | ดวงคุณไม่มีทั้งสามอย่าง | "none is active" | wrong |
| words.th.ts:436 | ช่วงก่อตัว / กำลังคลายตัว | ช่วงเริ่มต้น / ช่วงใกล้จบ | | better |
| words.th.ts:438 | นำช่วงกดดันยาวเจ็ดปีครึ่งมาให้ | มีช่วงเจ็ดปีครึ่งที่ต้องอดทนมากกว่าปกติ (สาเฑสาตี stays in the details) | frightening | inappropriate |
| words.th.ts:466, :474 | ภพแห่งความลำบาก | ภพที่ต้องระวัง (ทุสถาน) | | better |
| texts.th.ts:9 | เจออะไรก็ชนตรงๆ | เจอปัญหาก็แก้ทันที | | better |
| texts.th.ts:48, :49 | ด้านหน้าของแคร่หามศพ / ด้านหลังของแคร่หามศพ | ขาเตียงคู่หน้า / ขาเตียงคู่หลัง | a birth star linked to a corpse; the full meaning can stay in the article. The classics name a cot, so the fact holds | inappropriate |
| texts.th.ts:95 | ภพแห่งการสูญเสีย | ภพแห่งรายจ่ายและการปล่อยวาง | matches the agreed ความสูญเสีย > รายจ่าย | better |
| texts.th.ts:89 | เรื่องเหล่านี้มาทางการรับใช้ การแข่งขัน และการฝ่าอุปสรรค | เรื่องเหล่านี้ต้องเจอคู่แข่งและต้องใช้ความพยายาม | รับใช้ = serve as a servant | wrong |

## L. Other small word files and the nine learning articles
Articles: opening paragraphs and word list of each read (about a tenth). They read better than the readings; the problems below repeat.
| file:line (src/arts/) | now | change to | why | severity |
|---|---|---|---|---|
| all nine article.th.ts | วิชา / ศาสตร์ / ธรรมเนียม / สำนัก mixed | ศาสตร์ for the art, ตำรา for a tradition, สำนัก for a school inside one | agreed terms | weird |
| numerology/article.th.ts:14 | Holy Moo มีสามสาย ระบบพีทาโกรัส… ระบบแคลเดียนเป็นคู่แข่งที่ฟังดูเก่าแก่กว่า | Holy Moo มีสามตำรา คือพีทาโกรัส… แคลเดียนใช้ตารางตัวอักษรต่างกัน… | "a rival that sounds older" | weird |
| numerology/article.th.ts:13 | วันที่ 15 ตุลาคม 1998 | 15 ตุลาคม 2541 (ค.ศ. 1998) | the sum uses ค.ศ., so say why: "คิดจากปี ค.ศ." | wrong |
| numerology/article.th.ts:117 | บทเรียนกรรม | เลขที่ขาด (เลขบทเรียนกรรม) | plain first | better |
| ninestar/article.th.ts:117 | แท็บอื่น / ดวงสมพงษ์ | หน้าอื่น / ดวงคู่ | agreed labels | weird |
| ninestar/article.th.ts:12 | วิชานี้จัดทุกปี ทุกเดือน และทุกวันให้อยู่ใต้ดาวหนึ่งในเก้าดวง | แต่ละปี เดือน และวันมีดาวประจำหนึ่งดวง จากทั้งหมดเก้าดวง | "one of" word order | weird |
| bazi/article.th.ts:7 | จากวินาทีที่เกิด | จากวันและเวลาเกิด | "from the moment of birth"; the art uses two-hour blocks | wrong |
| bazi/article.th.ts:14 | แนวคิดข้อนี้ข้อเดียวร้อยทั้งวิชาไว้ด้วยกัน | (cut) | | weird |
| thai/article.th.ts:13; saju/article.th.ts:14 | งอกกฎของตัวเองขึ้นมา / ธรรมเนียมที่งอกขึ้นมา | มีกฎของตัวเองเพิ่มขึ้น | rules don't sprout | wrong |
| vedic/article.th.ts:13 | แวบแรก…แต่ความต่างลึกกว่านั้น | ดูเผินๆ คล้ายดวงตะวันตก … แต่ที่จริงต่างกันมาก | | better |
| flyingstars/article.th.ts:13 | รวบรวมชี่ไว้และให้มันตกตะกอน | ให้ชี่ไหลช้าและอยู่ในบ้าน | "settle like sediment" | wrong |
| flyingstars/article.th.ts:14 | แต่ละปีแต่ละเดือนทำให้มันเปลี่ยนไปอย่างไร | เปลี่ยนไปอย่างไรในแต่ละปีและเดือน | มัน | better |
| western/article.th.ts:12 | ดวงกำเนิด หรือที่เรียกว่าแผนภูมิดวงชะตา | ดวงกำเนิด | | better |
| ziwei/article.th.ts:13 | มิตรสหาย บุตร บิดามารดา | เพื่อน ลูก พ่อแม่ | same words as the chart | better |
| ziwei/calendarWords.th.ts:10 | ใส่เวลาเกิดของคนนั้นในแท็บแรกก่อน | ใส่เวลาเกิดในหน้าข้อมูลวันเกิดก่อน | agreed label | wrong |
| ziwei/calendarWords.th.ts:13 | เรื่องในชีวิตที่วันนั้นแตะ | เรื่องสำคัญของวันนั้น | "touches" | wrong |
| ziwei/calendarWords.th.ts:9; flyingstars/calendarWords.th.ts:8 | ครอบคลุมปี 1901 ถึง 2099 | ดูได้ตั้งแต่ปี พ.ศ. 2444 ถึง 2642 | year rule | wrong |
| ziwei/yearAheadWords.th.ts:11 | ด้านนี้ของชีวิตคือ… | เรื่องสำคัญคือ… | | weird |
| ziwei/togetherWords.th.ts:21 | (ใช้กฎวัยเด็ก) | (ช่วงวัยเด็ก) | | better |
| flyingstars/togetherWords.th.ts:12 | เลขกั้ว | เลขกัว | spelled เลขกัว everywhere else | wrong |
| flyingstars/calendarWords.th.ts:15 | ถึงจะเป็นวันที่เหมาะ ก็ควรปล่อยให้คนอื่นใช้ | ตามปฏิทินเป็นวันดี แต่ชงกับปีเกิดของคุณ เลือกวันอื่นดีกว่า | "let others use it" | wrong |
| flyingstars/calendarWords.th.ts:13 | ปฏิทินไม่ได้ระบุว่าดีหรือห้าม | วันธรรมดา | agreed grade | better |

## M. Repeated patterns: one rule each (counts from src, tests left out)
| pattern | count | rule | severity |
|---|---|---|---|
| ลึกๆ แล้ว / ข้างในลึกๆ | 49 in 14 files | cut; if a contrast is meant, "ในใจ" | weird |
| แรงเสียดทาน, เสียดสี | 20 in 9 | ขัดกัน / ติดขัด (keep only เสียดสี = sarcasm) | wrong |
| แรงขับ | 17 in 10 | ความมุ่งมั่น / อยากทำ | wrong |
| ออกแรง, ลงแรง (not physical) | 32 in 20 | พยายาม / ตั้งใจ / เหนื่อย | weird |
| พลัง, พลังงาน about people | 189 in 34 | แรง / กำลังใจ / สุขภาพ / cut. Keep it for the arts' own terms (ชี่) | weird |
| บท = a period of life | 14 in 5 | ช่วง | wrong |
| ไหลผ่าน, ลื่นไหล | 16 in 9 | ราบรื่น / มาจาก | wrong |
| เรียกร้องจากคุณ | 12 in 7 | ต้อง… | wrong |
| ส่วนผสม (of a person or chart) | 8 in 4 | จุดเด่น / ทั้ง…และ… | wrong |
| หล่อหลอม, แต่งสี, แต่งเติม | 18 in about 10 | มีผลกับ | wrong |
| ไล่ตาม (money, dreams, people) | 12 in 6 | ตั้งใจหา / อยากได้ | weird |
| ให้รางวัล (a period or star rewards) | 9 in 5 | ได้ผลดี | weird |
| เปล่งประกาย | 7 in 5 | เด่น / มีคนเห็น | weird |
| เข้มข้น (of a person) | 17 in 6 | จริงจัง | wrong |
| ติดดิน for "practical" | 12 in 6 | อยู่กับความจริง; ติดดิน only for humble | wrong |
| ความไว้ใจได้ | the noun form only; ไว้ใจได้ as a verb is fine | ความน่าไว้ใจ | wrong |
| " ๆ" with a space | 423 in 65 | join, as in the rest of the app | better |
| ข้อมูลเกิด | 26 in 16 | ข้อมูลวันเกิด | wrong |
| ดาวเก้าดวง | 18 in 14 | เก้าดาว as the art's name; keep "ดาวเก้าดวง" when it counts stars | weird |
| ดวงสมพงษ์ as a label | 16 in 15 | ดวงคู่, with ดวงสมพงษ์ as the note | weird |
| แตะ | 44 in 32 | กด on buttons; เกี่ยวกับ when a star "touches" | weird |
| ให้คะแนนจากว่า… | the slots notes of ziwei, western, flyingstars and others | ช่วงไหน…ได้คะแนนมาก | wrong |
| Years 1901, 2024 and getFullYear() in Thai text | every calendar and chart I read | พ.ศ. through one helper, never typed by hand | wrong |

## N. Slang now in the app (Po: none at all)
Source titles in sections/*/sources.ts are quotes, so they stay. สายมู in our own text goes; quoted names of sources stay.
| file:line (src/) | now | change to | severity |
|---|---|---|---|
| sections/pray/thailandRegions.ts:29, :255 | สายมูนิยมมาขอพร | คนนิยมมาขอพร | wrong |
| sections/pray/thailandEast.ts:68 | ปิดดีลได้ | เจรจาสำเร็จ | wrong |
| sections/signs/animals.ts:223; home.ts:100 | จะซวย | จะโชคไม่ดี | wrong |
| planner/words.th.ts:10; calendar/purposes.ts:106 | ปิดดีล | ตกลงธุรกิจ | wrong |
| calendar/purposes.ts:169 | ไต่แรงก์ / แข่งทัวร์ | แข่งเกม | wrong |
| arts/saju/words.th.ts:131, :165, :587 | ลุยคนเดียว | ทำคนเดียว | wrong |
| arts/saju/words.th.ts:229 | บุกตะลุย | ทำอะไรเร็วๆ แรงๆ | wrong |
| arts/saju/words.th.ts:748; yearAheadWords.th.ts:14 | ดีลเสี่ยง | การลงทุนที่เสี่ยง | wrong |
| arts/saju/words.th.ts:769, :774 | บรรยากาศช่วยชาร์จพลัง | บรรยากาศที่ทำให้สดชื่น | wrong |
| arts/saju/words.th.ts:76, :118; bazi/words.th.ts:199; ninestar/words.th.ts:100; ziwei/plainTexts.th.ts:213, :214 | หมดไฟ | หมดแรงใจ | wrong |
| arts/numerology/texts.th.ts:19, :103, :138, :269 | ลุยคนเดียว / ตาถึง / บ้างาน / ปิดดีล | ทำคนเดียว / ดูของดีเป็น / ทำงานหนักเกินไป / รีบตกลง | wrong |
| arts/numerology/texts.th.ts:281, :297, :480; plainTexts.th.ts:211, :281; flyingstars/words.th.ts:140 | เคลียร์ | สะสาง (things) / คุยกันให้เข้าใจ (people) | better |
| arts/western/goodDaysWords.th.ts:49 | เปลี่ยนลุค | เปลี่ยนทรงผมหรือการแต่งตัว | better |
| arts/bazi/words.th.ts:467; numerology/texts.th.ts:245, :246 | โชว์ | แสดง / ให้คนเห็น | better |
Also in the tables above: ziwei/plainTexts.th.ts:33 (แบตหมด), vedic/plainTexts.th.ts:14, :46, :55, western/words.th.ts:64, bazi/words.th.ts:237, :362, :591, flyingstars/words.th.ts:141.

## O. Where I word it differently from findings-culture.md
I agree with the rest of that file. Its author has already taken these in; if the two files ever disagree, use this list.
| item | use |
|---|---|
| sections or calendar burial (purposes.ts:186) | พิธีฝังศพ (theirs) |
| signs/undo.ts:233 "ทัชวูด" | ฝรั่งเคาะไม้กันเรื่องไม่ดี |
| signs/body.ts:133 "เบลสยู" | ฝรั่งจะอวยพรคนจาม |
| pray/thailandCentral.ts:302 | คนเชื่อว่าขอแล้วจะสมหวัง |
| thai/matchWords.th.ts:55 | คู่ที่ต้องใจเย็นต่อกันเป็นพิเศษ |
| signs/home.ts:122 | ส่งท่านในวาระสุดท้าย |
| bracelet guide source line | site names may stay in English |
| pages/charms/words.th.ts:6 | keep the name เครื่องราง: real charms arrive with J34 |
| 仏滅, Benzaiten, ศัตรู / เคราะห์ / ความสูญเสีย | the cultural expert's wording, already in section D and the guide |

## P. Spelling
Searched for the common mistakes (อนุญาต, สังเกต, ปรากฏ, กะทันหัน, ลายเซ็น, นะคะ, ศีรษะ, ผลลัพธ์, อัปเดต and others): none in our own text. No Thai word has an English, Chinese or Indian letter stuck inside it. Year god: ไท่ส่วย > ไท้ส่วย everywhere (places in check-j28.md, first row; from the cultural expert). Inconsistent spellings found: เลขกั้ว, วิมโศตรี, ชโยติษ / โชฺยติษ, ดาวพฤหัส / ดาวพฤหัสบดี (use ดาวพฤหัสบดี).
