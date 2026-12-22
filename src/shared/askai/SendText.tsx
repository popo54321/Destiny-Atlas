// The buttons that take a text to an AI chat: copy, send to another app, save as a file.
import { useState } from 'react'
import { useWords, copyText, download } from '../../core/text/index.ts'
import { isNative, shareText } from '../../install/native.ts'
import { todayIso } from '../../core/time/index.ts'
import { ASK_AI_WORDS } from './words.ts'
import './askai.css'

const canShare = () => isNative() || typeof navigator.share === 'function'

export function SendText({ text }: { text: string }) {
  const w = useWords(ASK_AI_WORDS)
  // Kept with the text it was said of: a changed text has not been copied yet.
  const [said, setSaid] = useState<{ text: string; ok: boolean } | null>(null)
  const copy = () =>
    copyText(text).then(
      () => setSaid({ text, ok: true }),
      () => setSaid({ text, ok: false }),
    )
  const share = async () => {
    if (isNative()) return shareText(text)
    // Closing the share sheet is no fault; anything else, and copying still works.
    await navigator.share({ text }).catch((e: Error) => (e.name === 'AbortError' ? undefined : copy()))
  }
  return (
    <>
      <div className="ask-ai-buttons">
        <button type="button" className="btn" onClick={() => void copy()}>
          {w.copy}
        </button>
        {canShare() && (
          <button type="button" className="btn secondary" onClick={() => void share()}>
            {w.share}
          </button>
        )}
        <button type="button" className="btn secondary" onClick={() => download(`holy-moo-${todayIso()}.txt`, text, 'text/plain;charset=utf-8')}>
          {w.save}
        </button>
      </div>
      <p className="ask-ai-said" role="status">
        {said?.text !== text ? '' : said.ok ? w.copied : w.copyFailed}
      </p>
    </>
  )
}
