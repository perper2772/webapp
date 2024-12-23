import './styles/index.scss'

// export { basicFields, advanceFields, layoutFields } from './config'
export { default as DesignForm } from './design/DesignForm.vue'
export { default as generateForm } from './design/GenerateForm.vue'
import displayForm from './components/displayForm.vue'
// import DesignForm from './design/DesignForm.vue'
// import GenerateForm from './design/GenerateForm.vue'

// export const { DesignForm, GenerateForm}
export default {
  displayForm,
  // DesignForm,
  // GenerateForm
}
