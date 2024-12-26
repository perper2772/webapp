import { withInstall } from '@e-hit/shared--utils'

import univForm from './src/vunivForm.vue'
import vunivformItem from './src/vunivFormItem.vue'

export const VunivForm = withInstall(univForm)
export const VunivFormItem = withInstall(vunivformItem)

export default VunivForm
export * from './src/vunivForm.vue'
export * from './src/vunivFormItem.vue'
