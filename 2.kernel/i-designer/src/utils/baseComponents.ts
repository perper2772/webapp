import { inject } from 'vue'

export const getBaseComponent = (module, model) => {
  // model[module.model] = model[module.model] || null

  const formModel = inject('formModel', {})

  return {
    formModel,
  }
}
