import type { ReactNode } from 'react'
import { tr } from '../i18n/lang.ts'
import type { Swatch } from './lucky.ts'

/** Colours in a row, each a spot and its name; `children` come after them in the same row. */
export const Swatches = ({ colours, className = 'luck-swatches', children }: { colours: readonly Swatch[]; className?: string; children?: ReactNode }) => (
  <span className={className}>
    {colours.map((c) => (
      <span key={c.hex + c.name.en} className="luck-swatch">
        <span className="luck-dot" style={{ background: c.hex }} aria-hidden="true" />
        {tr(c.name)}
      </span>
    ))}
    {children}
  </span>
)
