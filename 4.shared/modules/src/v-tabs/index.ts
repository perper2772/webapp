import { withInstall } from '@e-hci/shared--utils'

import vtabs from './src/v-tabs.vue'
import vtabspane from './src/v-tabs-pane.vue'

export const VTabs = withInstall(vtabs)
export const VTabsPane = withInstall(vtabspane)

export default VTabs

export * from './src/v-tabs.vue'
export * from './src/v-tabs-pane.vue'

// export * from './src/table'
