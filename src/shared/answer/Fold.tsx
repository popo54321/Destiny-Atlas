// Answer first (ROADMAP J20): the rest of a page sits behind a tap. A fold is a closed <details>
// whose inside is drawn only once it is opened, so a long reading costs nothing until it is wanted.
// `main` styles the summary as the page's one main button, like Today's "Why?" (J18).
import { useState, type ReactNode } from 'react'
import './answer.css'

export interface FoldProps {
  /** What the fold holds, in a few words. */
  title: ReactNode
  /** A short line beside the title (how many, or what is inside). */
  note?: ReactNode
  /** The summary shown while open, in place of the title (main folds: "Hide the detail"). */
  openTitle?: ReactNode
  children: ReactNode
  /** Styled as the page's one main button. */
  main?: boolean
  startOpen?: boolean
  /** Draw the inside even while closed (cheap content that tests and search should find). */
  eager?: boolean
  className?: string
  id?: string
}

export function Fold({ title, note, openTitle, children, main, startOpen, eager, className, id }: FoldProps) {
  const [open, setOpen] = useState(!!startOpen)
  return (
    <details id={id} className={`fold${main ? ' fold-main' : ''}${className ? ` ${className}` : ''}`} open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary className={main ? 'btn fold-main-btn' : 'fold-summary'} data-no-ask={main || undefined}>
        {open && openTitle ? (
          <span className="fold-title">{openTitle}</span>
        ) : (
          <>
            <span className="fold-title">{title}</span>
            {note && <span className="fold-note">{note}</span>}
          </>
        )}
      </summary>
      {(open || eager) && <div className="fold-body">{children}</div>}
    </details>
  )
}
