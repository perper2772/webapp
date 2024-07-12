import { withInstall } from '@e-hci/shared--utils'

import v_split_pane from './src/v-split-pane.vue'
import v_pane from './src/v-pane.vue'
import _VScrollPane from './src/v-scroll-pane.vue'

export const VSplitPane = withInstall(v_split_pane)
export const VPane = withInstall(v_pane)
export const VScrollPane = withInstall(_VScrollPane)

export default VSplitPane

export * from './src/v-split-pane.vue'
export * from './src/v-pane.vue'
export * from './src/v-scroll-pane.vue'
