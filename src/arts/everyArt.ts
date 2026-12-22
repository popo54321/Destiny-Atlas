// For tests only: importing this file first loads every art that loads on its own (lateArts.ts), code and
// page parts, so a test can read all of the registry. The app itself waits in shared/arts/ArtsReady.tsx.
import { LATE_IDS } from './load.ts'
import { artsToWaitFor } from './loadParts.ts'

await artsToWaitFor(LATE_IDS)
