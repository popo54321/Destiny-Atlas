import { useState } from 'react'
import { pick } from '../i18n/lang.ts'
import { copyText } from '../core/text/copy.ts'
import { COPY_WORDS as W } from './copyWords.ts'

/** Copies a chart as plain text, ready to paste into any AI chat or notes. */
export default function CopyText({ text, label }: { text: string; label?: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  return (
    <div className="card copy-for-claude" data-no-ask>
      <button
        className="btn"
        aria-live="polite"
        onClick={async () => {
          try {
            await copyText(text)
            setStatus('copied')
          } catch {
            setStatus('error')
          }
          setTimeout(() => setStatus('idle'), 2000)
        }}
      >
        {status === 'copied' ? pick(W).copied : status === 'error' ? pick(W).copyFailed : (label ?? pick(W).copyChartData)}
      </button>
      <div className="small muted copy-hint">{pick(W).pasteHint}</div>
    </div>
  )
}
