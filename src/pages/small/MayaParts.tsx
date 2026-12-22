// The fold the three Maya cards share (ROADMAP J63): whose count it is, and what a page like this can't do.
import { Fold } from '../../shared/answer/Fold.tsx'
import { useMayaWords } from './mayaWords.ts'

export function WhoseCount() {
  const w = useMayaWords()
  return (
    <Fold title={w.respectTitle}>
      {w.respect.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </Fold>
  )
}
