import { computed, inject, getCurrentInstance } from 'vue'

export const getBaseComponent = (module, model) => {
  // model[module.model] = model[module.model] || null
  const { proxy } = getCurrentInstance()

  const formModel = inject('formModel', {})

  const styles = computed(() => {
    const customStyle =
      proxy.module.options.style &&
      proxy.module.options.style.split(';').reduce((acc, style) => {
        const [key, value] = style.split(':').map((s) => s.trim())
        if (key && value) {
          acc[key] = value
        }
        return acc
      }, {})
    return customStyle
  })

  return {
    formModel,
    styles,
  }
}
