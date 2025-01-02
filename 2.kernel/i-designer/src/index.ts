import type { Plugin } from 'vue'
import './styles/index.scss'

import DesignForm from './design/DesignForm.vue'
import generateForm from './design/GenerateForm.vue'
import displayForm from './components/displayForm.vue'
// export * as DesignForm  from './design/DesignForm.vue'
// export * as generateForm  from './design/GenerateForm.vue'
// export * as displayForm from './components/displayForm.vue'
export { default as DesignForm } from './design/DesignForm.vue'
export { default as generateForm } from './design/GenerateForm.vue'
export { default as displayForm } from './components/displayForm.vue'
// export default { designForm, generateForm, displayForm }
// export default [
//   // designForm,
//   // generateForm,
//   // displayForm,
// ] as Plugin[]
