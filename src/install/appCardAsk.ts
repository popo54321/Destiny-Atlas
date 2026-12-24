// Home's line about the app and its updates opens Settings at the "App and updates" card.
import { makeAsk } from '../shared/makeAsk.ts'

const card = makeAsk<true>()
export const askAppCard = (): void => card.ask(true)
export const peekAppCard = card.peek
export const clearAppCard = card.clear
