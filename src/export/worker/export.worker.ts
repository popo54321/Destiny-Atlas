// The Export page's worker (HANDOVER "Faster long exports (J10)"): builds steps of the
// export away from the page, so the page never stops while a long export is made.
// The protocol is in protocol.ts and the logic in runner.ts.
import type { FromWorker, ToWorker } from './protocol.ts'
import { createRunner } from './runner.ts'

const scope = self as unknown as { postMessage: (m: FromWorker) => void; onmessage: ((e: MessageEvent<ToWorker>) => void) | null }
const onMessage = createRunner((m) => scope.postMessage(m))
scope.onmessage = (e) => onMessage(e.data)
