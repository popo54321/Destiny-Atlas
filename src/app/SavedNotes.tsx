// Two lines above the page about what is saved: some of it couldn't be read when the app opened, or
// the browser isn't keeping what is typed in now (core/store/saved.ts). Neither shows on a healthy device.
import { download } from '../core/text/index.ts'
import { KEYS, dropUnread, isUnkept, unkept, unread, useStore } from '../core/store/index.ts'
import { todayIso } from '../core/time/index.ts'
import { pick, useLang } from '../i18n/lang.ts'
import { downloadPeople, isUntouched, usePeople } from '../people/people.ts'
import { PROFILE_WORDS } from '../people/profileWords.ts'

const WORDS = {
  en: {
    unread: 'Some of what was saved on this device could not be read, so it may be missing from the app. A copy of it is kept as it was. Save the copy to a file before you delete it: whoever looks after the app may be able to get your details back.',
    save: 'Save the copy to a file',
    drop: 'Delete the copy',
    dropAsk: 'Delete the copy? What could not be read is then gone for good.',
    unkept: 'This device can’t keep what you enter, because its storage is full or blocked. Your changes last until you close the app. To keep them, save them to a file.',
  },
  th: {
    unread: 'ข้อมูลบางส่วนที่บันทึกไว้ในเครื่องนี้อ่านไม่ได้ อาจมีบางอย่างหายไปจากแอป แอปเก็บสำเนาของเดิมไว้ให้แล้ว ก่อนลบสำเนา ให้บันทึกเป็นไฟล์ไว้ เผื่อคนที่ดูแลแอปช่วยกู้ข้อมูลให้ได้',
    save: 'บันทึกสำเนาเป็นไฟล์',
    drop: 'ลบสำเนา',
    dropAsk: 'ลบสำเนานี้ใช่ไหม ข้อมูลที่อ่านไม่ได้จะหายไปถาวร',
    unkept: 'เครื่องนี้เก็บข้อมูลที่ใส่ไว้ไม่ได้ เพราะที่เก็บข้อมูลเต็มหรือถูกบล็อก สิ่งที่แก้ไว้จะอยู่จนกว่าจะปิดแอป ถ้าอยากเก็บไว้ ให้บันทึกเป็นไฟล์',
  },
}

/** The pages where people and promises are entered. The diary has a line of its own. */
const ENTRY_TABS = ['home', 'people', 'vows']

export default function SavedNotes({ tab }: { tab: string }) {
  const [lang] = useLang()
  const w = pick(WORDS, lang)
  const copies = useStore(unread)
  const { people } = usePeople()
  useStore(unkept)
  // A form nobody has filled in is no loss.
  const losing = (isUnkept(KEYS.people) && !people.every(isUntouched)) || isUnkept(KEYS.vows)
  return (
    <>
      {copies.length > 0 && (
        <div className="card small" role="status">
          <p>{w.unread}</p>
          <div className="btn-row">
            <button type="button" className="btn secondary" onClick={() => download(`holy-moo-unread-${todayIso()}.json`, JSON.stringify(copies, null, 2), 'application/json')}>{w.save}</button>
            <button type="button" className="btn secondary" onClick={() => confirm(w.dropAsk) && dropUnread()}>{w.drop}</button>
          </div>
        </div>
      )}
      {losing && ENTRY_TABS.includes(tab) && (
        <div className="card small" role="status">
          <p>{w.unkept}</p>
          <button type="button" className="btn secondary" onClick={downloadPeople}>{pick(PROFILE_WORDS, lang).downloadAll}</button>
        </div>
      )}
    </>
  )
}
