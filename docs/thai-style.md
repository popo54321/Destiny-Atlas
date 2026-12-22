# Holy Moo: Thai style guide

How every Thai line in the app is written. Version 3, 22 December 2026, from job J48: a Thai culture review, a modern Thai language review, and a Gen Z and a late Gen Y reading of the words. New Thai follows it, and so does any English that will be put into Thai.

**Test for every line:** read it aloud as if telling a friend on the phone. If you can hear the English behind it, tell it again in Thai; don't swap single words.

## Voice
- Friendly and plain, like a relative who knows about ดวง. Semi-spoken: ก็ เลย แค่ ลอง ไหม are fine; no official-letter Thai.
- No ครับ/ค่ะ. Only the cow's greeting may say "สวัสดีจ้า". Drop คุณ when it is clear; keep "ของคุณ" only to tell yours from someone else's. The app calls itself แอป, never เรา; the reader is never ท่าน; other people are คน, not บุคคล.
- One idea a sentence. More than about 2 lines on a phone: split it. Verb first in advice: "เลื่อนเซ็นสัญญาไปวันอื่น".

## No slang at all (Po's rule)
No slang of any kind, neither trendy (ปัง, ปังปุริเย่, ฉ่ำ, ตึง, จึ้ง, แซ่บ, ตัวแม่, ของแทร่, เกินต้าน, อิหยังวะ, แกง, นก, เท, 555) nor old and well known (เจ๋ง, เวิร์ก, ชิล, เฟี้ยว, อิน, มโน, เม้าท์, ฟันธง, เงินรั่ว, ลุย, เป๊ะ, โดน, สายเปย์, ปิดดีล). Everyday spoken Thai is not slang and is welcome: ก็, เลย, นิดหน่อย, ใจเย็นๆ, สบายใจ, เหนื่อย, รีบ. So are ordinary loan words (อัปเดต, แคมเปญ). Exceptions: the app's name, and มู as in มูเตลู. If you're not sure whether a word is slang, use the plain word.

## English words: in Thai letters (Po's rule)
Use the English words Thais really say, **spelled in Thai**: แอป อัปเดต เวอร์ชัน เช็ก ดาวน์โหลด เน็ต ไฟล์ ลิงก์ โพสต์ คอนเทนต์ โปรเจกต์ เดต เซ็น แชร์ คลิก เมนู ออนไลน์ โฟกัส คอนโด รีโนเวต ทีม ไอเดีย. **No English alphabet inside a Thai sentence.** Only these stay in English letters: names always written so (Holy Moo, Android, iPhone, Safari, Chrome, Google Calendar, Claude, PDF, AI) and the exact text of a button the reader must find on an English screen, in quotes. Don't force it the other way: if the Thai word is the everyday one, use it (ประชุม, หัวหน้า, เงินเดือน, วางแผน).

## Spacing, numbers, dates
- ๆ joined to the word, space after: "เล็กๆ น้อยๆ", "อื่นๆ". Lists: spaces, และ before the last; no space before และ in a pair: "รายจ่ายและรายได้". No Thai full stop, no dash (—), no commas.
- A name from the user is set off by spaces on both sides: "ดวงของ Tester วันนี้".
- Thai digits ๐-๙ only in quoted texts. Number, then classifier: "3 ศาสตร์", "2 คน", "วันที่ดีที่สุด 10 วัน" (not "10 วันที่ดีที่สุด").
- Time "09:00 น.", range "09:00–10:30 น.". Date "22 ธ.ค. 2569", never 2026-12-22.
- Year: write **พ.ศ.** for anything about the reader and any date in the app, no label needed (the app turns it into ค.ศ. for a reader who picked that in Settings). ค.ศ. for history outside Thailand, always labelled "ค.ศ. 1901". Never a bare 2027 in Thai text. Every art follows this. In code, print a year with `yearIn` (`src/i18n/dates.ts`), never by typing the converted number.

## Buttons and labels
A button says the action: ดู… เลือก… บันทึก ลบ ดาวน์โหลด แชร์ เปลี่ยนคน. The verb is กด everywhere (not แตะ or คลิก); never ชี้ค้าง. Pair: "ดูเหตุผล / ซ่อนเหตุผล".
**One word for one thing:** ศาสตร์ = an art. ตำรา = a tradition ("ตำราจีน", "3 ใน 5 ตำราเห็นตรงกัน"), not สาย / ชาติ / กลุ่มศาสตร์. ดูดวง = the act, not อ่านดวง. ข้อมูลวันเกิด, not ข้อมูลเกิด. น้องวัว, not เจ้าวัว or วัว. หาฤกษ์ = the good days page. ดวงคู่ = compatibility, "ดวงสมพงษ์" as the term note. Day grades: วันดี, วันธรรมดา, วันที่ต้องระวัง. เก้าดาว = Nine Star Ki, not ดาวเก้าดวง. ดวงอินเดีย (not ดวงฮินดู: ฮินดู is a religion), ดวงจีน, ดวงเกาหลี, ดวงไทย, ดวงตะวันตก.

## Bad news
Say what to be careful of, then what to do. No threat, no promise. "ช่วงนี้เงินออกง่าย อย่าเพิ่งให้ใครยืม", not "จะสูญเสียทรัพย์สิน". Use อาจ, มัก, ระวัง; never แน่ๆ, หายนะ, ความตาย.

**Disclaimers:** once a page, in the phrase Thais know: "เป็นความเชื่อส่วนบุคคล โปรดใช้วิจารณญาณ". Not after every item; it sounds like scolding people who believe.
**No outsider's voice:** not "คนไทยนิยม…", "คนไทยเชื่อว่า…" about Thailand; say "คนนิยม…", "เชื่อกันว่า…". Fine for places abroad.

## Gods, monks, kings, spirits
- Monks: count in รูป (never องค์/คน/ท่าน): "เจ้าอาวาสรูปก่อน", "นิมนต์พระ 9 รูป". They ฉัน, จำพรรษา, มรณภาพ, รับบาตร; people นิมนต์, ถวาย, กราบ, ใส่บาตร. "สรีรสังขาร" kept, "บรรจุอยู่ใน" a coffin. Chanting at a happy event = เจริญพระพุทธมนต์, at a funeral = สวดพระอภิธรรม.
- Buddha images, relics, gods: องค์. The Buddha takes ทรง and royal words: ทรงแสดงปฐมเทศนา, พระเศียร, พระอังสา, ประสูติ, ปรินิพพาน. An image is พระพุทธรูปยืน / พระพุทธรูปองค์ใหญ่, not พระยืน / พระนั่ง.
- Hindu and Chinese gods: พระ… / เทพเจ้า… / เจ้าแม่…; พักตร์ (not หน้า) of พระพรหม, พระบาท (not เท้า) of พระพิฆเนศ, โปรด (not ชอบ), ชายา or ฮูหยิน (not ภรรยา), วันประสูติ. Never "ขอหวยกับ…" as a label; say เสี่ยงโชค.
- Names as Thais know them: เจ้าแม่กวนอิม, ไฉ่ซิงเอี๊ย, ไท้ส่วยเอี๊ย, เทพเจ้ากวนอู, เจ้าแม่ทับทิม, ทีกง, หมอฮูโต๋, พระพิฆเนศ, พระแม่ลักษมี, พระแม่อุมา, ท้าวเวสสุวรรณ, พระราหู.
- Kings and royals: full title first time, then "พระองค์". ถวายบังคม / ถวายสักการะ, ทรงผนวช, พระราชทาน; never ท่านให้. Royal persons aren't เทพ in our labels.
- Spirits people respect (แม่นาค, ไอ้ไข่, พญานาค, เจ้าที่): สถิต (not สิง), ตน or องค์ (not ตัว) for naga, "ศาลสิ่งศักดิ์สิทธิ์" (not ศาลผี), "เสียชีวิตพร้อมลูกในครรภ์" (not ตายทั้งกลม).
- The dead: ผู้ล่วงลับ, เสียชีวิต, จากไป; "คนตาย" only in quoted sayings. Suicide: "สละชีวิต", "จบชีวิต".
- Merit words: ทำบุญ (temple), ทำทาน/บริจาค (people), แก้บน only after a vow, แก้ชง only for ปีชง, สะเดาะเคราะห์ for bad luck in general. ยาคุโดชิ is ปีเคราะห์, not ปีชง. Amulets at Thai temples are เช่า or บูชา, not ซื้อ/ขาย. ทำบุญตามศรัทธา, never ค่าไหว้.
- The charms page keeps the name เครื่องราง.
- มู / มูเตลู: fine for charms, shrines, numbers, colours (สายมู is slang: say คน or คนที่ชอบมู); never beside the Buddha, monks or royals.

## Don't say / say
| Don't | Say |
|---|---|
| รุ่น (of an app) | เวอร์ชัน |
| อินเทอร์เน็ต, เช็ค, รีโนเวท | เน็ต, เช็ก, รีโนเวต |
| ต้องออกแรง (of love, a month) | a period: ต้องเหนื่อยกว่าปกติ; a couple, in a sentence: ต้องปรับเข้าหากัน (the badge says ต้องระวัง, like every other badge) |
| พลังงานของวันนี้, พลังชีวิต | วันนี้…, ธาตุ, แรง; or cut it |
| เผื่อที่ให้ปรับ, ให้พื้นที่ | เผื่อเปลี่ยนแผน, ให้เวลาส่วนตัว |
| แรงขับ | สิ่งที่อยากทำ, ความกระตือรือร้น |
| ด้าน…ของชีวิต, มิติ | เรื่อง… |
| ทำงานข้างกัน | ทำงานด้วยกัน |
| การ + verb or ความ + adjective as subject ("การพูดคุยช่วยได้") | the verb: "คุยกันแล้วจะดีขึ้น" |
| มีความ…, ทำการ…, ถูก + a good thing, ในการ… | cut |
| ไม่ใช่ X แต่เป็น Y | say Y |
| เป็นเวลาที่ดีสำหรับการ… | เหมาะจะ… |
| คุณอาจพบว่า, คุณจะรู้สึกถึง | cut; say the thing |
| ความสัมพันธ์ (every time) | แฟน, คู่, เพื่อน, คนรอบตัว |
| โอกาสใหม่ๆ เข้ามา | มีคนชวน, มีงานใหม่ |
| ปิดดีล | ตกลงธุรกิจ |
| คู่ครอง, บุตร, บิดา/มารดา, สตรี (plain text; details may keep the term) | แฟนหรือคู่ชีวิต, ลูก, พ่อ/แม่, ผู้หญิง |
| อุปถัมภ์ | คอยช่วย |
| อัปมงคล, ดาวอับ | ไม่ถูกโฉลก (กาลกิณี) |
| ทิศอ่อน, วันอ่อน, หนักกับคุณ | ไม่ค่อยดี, ต้องระวังหน่อย |
| ระบบประสาท (of a sensitive person) | คิดมาก, ใจไว |
| การรับใช้ (service) | การช่วยเหลือคนอื่น |
| ด้านมืด | ข้อที่ต้องระวัง |
| ปีแห่งการ… | ปี + what happens: ปีเริ่มใหม่, ปีเปลี่ยนแปลง |

## Agreed labels and phrases (now > use)
- **Menus:** หาวันดีสำหรับ…, แท็บวันดี > หาฤกษ์. ปีข้างหน้า > ดวง 12 เดือน (title: ดวง 12 เดือนข้างหน้า). ส่งออก > เอาดวงไปถาม AI (AI is a name). เกี่ยวกับศาสตร์ > ที่มาของแต่ละศาสตร์. Chooser: ดูดวงแบบไหน.
- **Buttons:** ปรับ > เปลี่ยนตัวเลือก. ไม่เลือกเลย > ล้างทั้งหมด. สร้างเอกสาร > สร้างไฟล์. กำหนดเอง > เลือกวันเอง. ดาวน์โหลดทั้งหมด / โหลดจากไฟล์ > บันทึกรายชื่อเป็นไฟล์ / เปิดรายชื่อจากไฟล์. ภาษาง่าย / ละเอียดเต็ม > แบบอ่านง่าย / แบบละเอียด.
- **Form:** ไม่ทราบเวลาเกิด > ไม่รู้เวลาเกิด. สถานที่เกิด > เกิดที่ไหน (จังหวัดหรือเมือง).
- **Verdicts:** ไม่ใช่วันของ X > วันนี้ไม่เหมาะกับเรื่อง X. ยังไม่ชัดเรื่อง X > เรื่อง X แต่ละตำราเห็นไม่ตรงกัน. X มีความเคลื่อนไหว > ให้ใส่ใจเรื่อง X. หนัก > ต้องระวัง. ช่วย / ถ่วง > ข้อดี / ข้อควรระวัง. A แล้วต่อด้วย B > 5 ปีแรกเรื่อง A 5 ปีหลังเรื่อง B.
- **ศาสตร์ or ตำรา:** ศาสตร์ = one of the nine arts; ตำรา = a tradition (จีน holds three ศาสตร์). Lines that compare arts say ศาสตร์อื่น.
- **People:** ผู้อุปถัมภ์ > คนคอยช่วย. ฝรั่ง (tradition) > ตะวันตก. หลักฐานมั่นคง > ฐานะมั่นคง.
- **Colour card:** สีอับ > สีที่ควรเลี่ยงวันนี้ (กาลกิณี).
- **Areas of life in the Thai chart:** ศัตรู > คู่แข่งและอุปสรรค. เคราะห์ > เรื่องไม่คาดคิด. ความสูญเสีย > รายจ่าย.
