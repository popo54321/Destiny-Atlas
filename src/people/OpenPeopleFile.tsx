// "Open people from a file", with what came of it: on Birth details, and on the welcome screen for
// someone who changed phones (J123).
import { useRef } from 'react'
import { useWords } from '../core/text/t.ts'
import { isNative } from '../install/native.ts'
import { getReminders } from '../reminders/settings.ts'
import { importPeople, type Opened } from './people.ts'
import { PROFILE_WORDS } from './profileWords.ts'

/** What came of a file: whom it brought, or in words why nothing could be taken from it. */
export type FileAnswer = string | { opened: Opened; file: string }

export function OpenPeopleFile({ onAnswer }: { onAnswer: (a: FileAnswer) => void }) {
  const w = useWords(PROFILE_WORDS)
  const box = useRef<HTMLInputElement>(null)
  const open = async (file: File | undefined) => {
    if (!file) return
    // A file that can't even be opened reads as an empty one, and gets the same words.
    const text = await file.text().catch(() => '')
    try {
      onAnswer({ opened: importPeople(text), file: file.name })
    } catch (e) {
      onAnswer((e as Error).message)
    }
  }
  return (
    <>
      <button type="button" className="btn secondary" onClick={() => box.current?.click()}>
        {w.loadFromFile}
      </button>
      <input ref={box} type="file" accept="application/json,.json" hidden onChange={(e) => { void open(e.target.files?.[0]); e.target.value = '' }} />
    </>
  )
}

export function FileNote({ answer }: { answer: FileAnswer }) {
  const w = useWords(PROFILE_WORDS)
  return <p className="small time-note" role="status">{typeof answer === 'string' ? answer : w.opened(answer.opened, answer.file, isNative() && getReminders().on.length > 0)}</p>
}
