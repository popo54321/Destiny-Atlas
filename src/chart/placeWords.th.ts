// The Thai words of the town search. The English is in placeWords.ts.
import type { PlaceWords } from './placeWords.types.ts'

export const TH: PlaceWords = {
  searching: 'กำลังค้นหา…',
  offline: 'ตอนนี้ต่อเน็ตไม่ได้ เลยค้นจากรายชื่อเมืองในแอปแทน เลือกเมืองใหญ่ใกล้ๆ ก็ได้',
  notFound: 'ไม่เจอเมืองนี้ ลองพิมพ์ชื่อจังหวัด หรือเมืองใหญ่ที่อยู่ใกล้ๆ',
  stillUsing: (town) => `ตอนนี้แอปยังใช้${town}อยู่`,
}
