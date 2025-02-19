import { defineComponent, getCurrentInstance, resolveComponent, openBlock, createBlock, normalizeStyle } from 'vue'
import { _ as _export_sfc } from './index-EEmAF30X.js'
const _sfc_main = defineComponent({
  name: 'v_datePicker',
  props: {
    module: {
      type: Object,
      default: null,
    },
  },
  components: {},
  setup(props, context) {
    const { proxy } = getCurrentInstance(),
      _this = proxy,
      focus = () => {
        eval(_this.module.options.event.focus)
      },
      change = () => {
        eval(_this.module.options.event.change)
      },
      blur = () => {
        eval(_this.module.options.event.blur)
      }
    return {
      focus,
      change,
      blur,
      // ...toRefs(state),
    }
  },
})
function _sfc_render(e, o, t, a, r, s) {
  const l = resolveComponent('el-date-picker')
  return (
    openBlock(),
    createBlock(
      l,
      {
        modelValue: e.module.options.defaultValue,
        'onUpdate:modelValue': o[0] || (o[0] = (n) => (e.module.options.defaultValue = n)),
        placeholder: e.module.options.placeholder,
        type: e.module.type,
        readonly: e.module.options.readonly,
        editable: e.module.options.editable,
        clearable: e.module.options.clearable,
        format: e.module.options.format,
        'value-format': e.module.options.valueFormat,
        disabled: e.module.options.disabled,
        style: normalizeStyle({ width: e.module.options.width }),
        onFocus: e.focus,
        onChange: e.change,
        onBlur: e.blur,
      },
      null,
      8,
      [
        'modelValue',
        'placeholder',
        'type',
        'readonly',
        'editable',
        'clearable',
        'format',
        'value-format',
        'disabled',
        'style',
        'onFocus',
        'onChange',
        'onBlur',
      ]
    )
  )
}
const v_datePicker = /* @__PURE__ */ _export_sfc(_sfc_main, [['render', _sfc_render]])
export { v_datePicker as default }
