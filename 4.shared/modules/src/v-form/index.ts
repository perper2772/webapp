import { withInstall } from '@e-hit/shared--utils'

import form from './src/v-form.vue'
import FormItem from './src/v-form-item.vue'

export const VForm = withInstall(form)
export const VFormItem = withInstall(FormItem)

export default VForm

export * from './src/v-form.vue'
export * from './src/v-form-item.vue'
