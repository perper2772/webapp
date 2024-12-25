import { withInstall } from '../../../utils/src/vue/install'

import v_icon from './src/v-icon.vue'
import v_icon_option from './src/v-icon-option.vue'

export const VIcon = withInstall(v_icon)
export const VIconOption = withInstall(v_icon_option)

export default VIcon

export * from './src/v-icon.vue'
export * from './src/v-icon-option.vue'
