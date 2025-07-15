import { withInstall } from '@e-hit/shared--utils'
import { Print } from './utils/print'

import designForms from './design/designForm.vue'
import generateForms from './design/generateForm.vue'
import displayForms from './components/displayForm.vue'
export const designForm = withInstall(designForms)
export const generateForm = withInstall(generateForms)
export const displayForm = withInstall(displayForms)
// import designForm1 from './design/designForm.vue'
// import generateForm1 from './design/generateForm.vue'
// import displayForm1 from './components/displayForm.vue'
// export const designForm = withInstall(designForm1)
// export const generateForm = withInstall(generateForm1)
// export const displayForm = withInstall(displayForm1)

// export * from  './design/designForm.vue'
// export * from './design/generateForm.vue'
// export * from './components/displayForm.vue'
export { Print }
// export default [
//   designForm,
//   generateForm,
//   displayForm,
// ] as Plugin[]
