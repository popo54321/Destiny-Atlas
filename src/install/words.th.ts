// The Thai words of the install button. The English is in words.ts.
import type { InstallWords } from './words.types.ts'
import { thaiYear } from '../i18n/thai.ts'

export const TH: InstallWords = {
  installedAsAnApp: 'ติดตั้งเป็นแอปในเครื่องนี้แล้ว ไม่มีเน็ตก็ใช้ได้',
  installTheApp: 'ติดตั้งแอป',
  itOpensFullScreen: 'เปิดจากหน้าจอหลักได้แบบเต็มจอ และไม่มีเน็ตก็ใช้ได้',
  downloadForAndroid: 'ดาวน์โหลดแอป Android',
  testVersionForNow: 'ตอนนี้ยังเป็นเวอร์ชันทดลอง ก่อนลงเวอร์ชันจริงให้ลบตัวนี้ออกก่อน',
  appAndUpdates: 'แอปและการอัปเดต',
  youHave: (date, kind) => `ตอนนี้ใช้ Holy Moo เวอร์ชันวันที่ ${date} (${kind})`,
  kindAndroid: 'แอป Android',
  kindHomeScreen: 'แอปบนหน้าจอหลัก',
  kindWebsite: 'เว็บไซต์',
  updatesArriveByThemselves:
    'แอปอัปเดตให้เอง เว็บและแอปบนหน้าจอหลักเปิดเวอร์ชันล่าสุดทุกครั้งที่ต่อเน็ต ส่วนแอป Android จะดาวน์โหลดอัปเดตไว้ให้เอง เปิดแอปครั้งหน้าก็เป็นเวอร์ชันใหม่ รายชื่อคนที่บันทึกไว้ยังอยู่ในเครื่องนี้เหมือนเดิม',
  checkForNewVersion: 'เช็กอัปเดต',
  checking: 'กำลังเช็ก…',
  newVersionReady: 'มีอัปเดตใหม่',
  updateNow: 'อัปเดตเลย',
  youHaveTheNewest: 'ใช้เวอร์ชันล่าสุดอยู่แล้ว',
  couldNotCheck: 'เช็กไม่ได้ ลองดูว่าต่อเน็ตอยู่ไหม',
  updateHistory: 'ประวัติการอัปเดต',
  hideUpdateHistory: 'ซ่อนประวัติการอัปเดต',
  getTheApp: 'ลง Holy Moo ในมือถือ',
  androidPage: 'หน้าดาวน์โหลด Android',
  iphoneWebApp: 'เว็บแอปสำหรับ iPhone',
  androidSteps:
    'Android: กด “ดาวน์โหลดแอป Android” แล้วเปิดไฟล์ มือถือจะถามว่าให้เบราว์เซอร์ “ติดตั้งแอปที่ไม่รู้จัก” ได้ไหม กดอนุญาตสำหรับไฟล์นี้ ในหน้าดาวน์โหลดมีทุกเวอร์ชันให้เลือก',
  iphoneSteps: 'iPhone หรือ iPad: เปิดเว็บแอปใน Safari กดแชร์ (รูปสี่เหลี่ยมมีลูกศรชี้ขึ้น) แล้วกดเพิ่มไปยังหน้าจอโฮม',
  justUpdated: 'Holy Moo อัปเดตเป็นเวอร์ชันล่าสุดให้แล้ว',
  downloadingUpdate: (percent) => `กำลังดาวน์โหลดอัปเดต ${percent}% เปิดแอปครั้งหน้าหรือพักแอปไว้ แอปจะอัปเดตให้เอง`,
  newAndroidAppNeeded: 'อัปเดตนี้ต้องใช้แอป Android ตัวใหม่ กด “ดาวน์โหลดแอป Android” ด้านล่าง แล้วติดตั้งทับตัวนี้ได้เลย รายชื่อคนที่บันทึกไว้ยังอยู่ครบ',
  get movingFromOldApp() {
    return `เคยลงแอป Android ก่อนวันที่ 17 ธันวาคม ${thaiYear(2026)}? รายชื่อคนที่บันทึกไว้อยู่ใน Chrome ไม่ได้ย้ายไปแอปใหม่เอง ต้องย้ายครั้งเดียว: ในแอปตัวเก่า ไปที่ข้อมูลวันเกิดแล้วกดดาวน์โหลดทั้งหมด จากนั้นติดตั้งแอปใหม่ แล้วกดโหลดจากไฟล์ในแอปใหม่`
  },
  jumpToGetTheApp: 'ลงแอปใน Android หรือ iPhone',
}
