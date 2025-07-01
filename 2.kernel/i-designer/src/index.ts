import { withInstall } from '@e-hit/shared--utils'
import type { Plugin } from 'vue'
import { Print } from './utils/print'

import designForm from './design/designForm.vue'
import generateForm from './design/generateForm.vue'
import displayForm from './components/displayForm.vue'

// import designForm1 from './design/designForm.vue'
// import generateForm1 from './design/generateForm.vue'
// import displayForm1 from './components/displayForm.vue'
// export const designForm = withInstall(designForm1)
// export const generateForm = withInstall(generateForm1)
// export const displayForm = withInstall(displayForm1)

// export * from  './design/designForm.vue'
// export * from './design/generateForm.vue'
// export * from './components/displayForm.vue'
export { designForm, generateForm, displayForm, Print }
// export default [
//   designForm,
//   generateForm,
//   displayForm,
// ] as Plugin[]
