// "Copy for Claude" button. Thin React wrapper around the framework-free
// helpers in src/export/.
import { useState } from 'react'
import { copyChartForClaude, type BaziChartInput, type ExportOptions } from './claude/index.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { BAZI_VIEW_WORDS } from './viewWords.ts'

type Status = 'idle' | 'copied' | 'error'

export function CopyForClaudeButton({ chart, options }: { chart: BaziChartInput | null; options?: ExportOptions }) {
  const [lang] = useLang()
  const w = pick(BAZI_VIEW_WORDS, lang)
  const [status, setStatus] = useState<Status>('idle')

  async function onClick() {
    if (!chart) return
    try {
      await copyChartForClaude(chart, options)
      setStatus('copied')
    } catch {
      setStatus('error')
    }
    setTimeout(() => setStatus('idle'), 2500)
  }

  return (
    <button type="button" onClick={onClick} disabled={!chart} aria-live="polite">
      {status === 'copied' ? w.copiedForClaude : status === 'error' ? w.copyFailed : w.copyForClaude}
    </button>
  )
}
