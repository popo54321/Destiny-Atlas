// The Lucky home tips: Thai first, then Chinese feng shui, then Indian Vastu and Japanese home lore (J42), then Korean moving day (J103). The rest of the world is in ./world/.
import type { HouseTip } from './types.ts'
import { THAI_TIPS } from './thai.ts'
import { CHINESE_TIPS } from './chinese.ts'
import { INDIAN_TIPS } from './indian.ts'
import { JAPANESE_TIPS } from './japanese.ts'
import { KOREAN_TIPS } from './korean.ts'

export const TIPS: readonly HouseTip[] = [...THAI_TIPS, ...CHINESE_TIPS, ...INDIAN_TIPS, ...JAPANESE_TIPS, ...KOREAN_TIPS]
