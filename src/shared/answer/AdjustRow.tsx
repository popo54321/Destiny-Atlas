// Answer first (ROADMAP J18, J20): a page's choices sit behind one "Adjust" button, which opens
// the shared bottom panel (src/shared/sheet/Sheet.tsx). The row shows, in a line, what the page
// is showing now, so the answer below makes sense without opening the panel.
import { useState, type ReactNode } from 'react'
import { useWords } from '../../core/text/t.ts'
import { Sheet } from '../sheet/Sheet.tsx'
import { ANSWER_WORDS } from './words.ts'
import './answer.css'

export interface AdjustRowProps {
  /** One line on what the page shows now ("Showing 12 of 51 · Thai"). */
  summary: ReactNode
  /** The heading of the panel. */
  title: string
  /** The choices, shown in the panel. */
  children: ReactNode
  /** A class for the row, for a page's own styling. */
  className?: string
}

export function AdjustRow({ summary, title, children, className }: AdjustRowProps) {
  const w = useWords(ANSWER_WORDS)
  const [open, setOpen] = useState(false)
  return (
    <div className={`adjust-row${className ? ` ${className}` : ''}`}>
      <span className="small adjust-summary">{summary}</span>
      <button type="button" className="btn secondary adjust-btn" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
        {w.adjust}
      </button>
      <Sheet open={open} onClose={() => setOpen(false)} title={title} done={w.done} className="adjust-sheet">
        {children}
      </Sheet>
    </div>
  )
}

/** One labelled group of choices inside the panel: a list of buttons, one of them chosen. */
export function ChoiceList<T extends string>({ label, options, value, onChange }: { label: string; options: readonly { id: T; label: ReactNode }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="adjust-choices" role="group" aria-label={label}>
      <span className="small muted">{label}</span>
      <div className="adjust-options">
        {options.map((o) => (
          <button key={o.id} type="button" className={`person-chip${value === o.id ? ' active' : ''}`} aria-pressed={value === o.id} onClick={() => onChange(o.id)}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}
