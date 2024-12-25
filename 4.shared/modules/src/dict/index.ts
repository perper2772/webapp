import { withInstall } from '@e-hit/shared--utils'

import vDict from './src/dictionary.vue'
import vDictR from './src/dictRadio.vue'
import vDictS from './src/dictSelect.vue'

export const VDictionary = withInstall(vDict)
export const vDictSelect = withInstall(vDictS)
export const VDictRadio = withInstall(vDictR)

export default VDictionary

export * from './src/dictionary.vue'
export * from './src/dictSelect.vue'
export * from './src/dictRadio.vue'
