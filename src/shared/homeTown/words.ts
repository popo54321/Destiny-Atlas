// The words of "Where I live now", in both languages.
export const HOME_TOWN_WORDS = {
  en: {
    here: (town: string) => `${town} (where I live now)`,
    choose: 'Where I live now…',
    change: 'Another town…',
    find: 'Which town do you live in?',
    placeholder: 'Type a town’s name',
    list: 'Or pick one here. This works without internet:',
    pick: 'Pick a town',
    help: 'Used for the hours on Today, the Indian calendar and Good days. Your birth place stays as it is.',
    keep: 'I live here: use this town on Today and the calendar too',
    cancel: 'Cancel',
  },
  th: {
    here: (town: string) => `${town} (ที่อยู่ตอนนี้)`,
    choose: 'ที่อยู่ตอนนี้…',
    change: 'เมืองอื่น…',
    find: 'ตอนนี้อยู่เมืองไหน',
    placeholder: 'พิมพ์ชื่อเมืองเป็นภาษาอังกฤษ',
    list: 'หรือเลือกจากตรงนี้ ไม่ต้องใช้เน็ต:',
    pick: 'เลือกเมือง',
    help: 'ใช้บอกเวลาในหน้าวันนี้ ปฏิทินอินเดีย และหาฤกษ์ ส่วนสถานที่เกิดยังเหมือนเดิม',
    keep: 'อยู่เมืองนี้ ใช้กับหน้าวันนี้และปฏิทินด้วย',
    cancel: 'ยกเลิก',
  },
}
