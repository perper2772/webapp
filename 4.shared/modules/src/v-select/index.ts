import { withInstall } from '@e-hit/shared--utils'

import vselect from './src/vselect.vue'
import vDict from './src/vdictionary.vue'
import vDictR from './src/vdictRadio.vue'

export const VSelect = withInstall(vselect)
export const VDictionary = withInstall(vDict)
export const VDictRadio = withInstall(vDictR)

export default VSelect

export * from './src/vselect.vue'
export * from './src/vdictionary.vue'
export * from './src/vdictRadio.vue'
